import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = new URL('../../', import.meta.url);
const member = 'docs/tensions.md';
const snapshots = {
  draft: {
    path: 'records/2026-12-19/first-convergence.zip',
    hashes: {
      'docs/tensions.md': '9d552dffc9032076911439f2023a6dcc4b715ec9cee7ffdd103dce48e0790ef1',
      'docs/premises.md': '2f1b0737190a4aefe3c3b48ac379a3d119553da98ab7096da6752df960fb1307',
    },
  },
  previous: {
    path: 'records/2026-12-20/before-revision.zip',
    hashes: {
      'docs/tensions.md': 'bd7fe1a8fc05ccf822c34df9f97cc56f68bcb4cfd958e528c471f2fa44246124',
      'docs/premises.md': 'e526286629eee3f18bac8d483324d626cd328a232d3b89c6c6b89d2599e1d347',
    },
  },
};
const digest = (text: string) => createHash('sha256').update(text).digest('hex');
const normalize = (text: string) => text.replaceAll('\r\n', '\n');

export function readSnapshot(version: keyof typeof snapshots, file: keyof typeof snapshots.draft.hashes = member) {
  const { path, hashes } = snapshots[version];
  const archive = fileURLToPath(new URL(path, root));
  const text = normalize(process.platform === 'win32'
    ? execFileSync('tar', ['-xOf', archive, file], { encoding: 'utf8' })
    : execFileSync('unzip', ['-p', archive, file], { encoding: 'utf8' }));
  if (digest(text) !== hashes[file]) throw new Error(`${path} 中的 ${file} 与核对版本不符`);
  return text;
}

// 本组 Markdown 每个正文段落占一行，标题只参与定位。
function passages(text: string) {
  let heading = '';
  return text.split(/\r?\n/).flatMap((line, i) => {
    if (/^#{1,6} /.test(line)) {
      heading = line.replace(/^#+ /, '').trim();
      return [];
    }
    if (!line.trim()) return [];
    const labels = Array.from(line.matchAll(/\[([^\]]+)\]\([^)]+\)/g), m => m[1]!);
    return [{ line: i + 1, text: line, heading, labels }];
  });
}

// 保留所有逐字出现的位置，包括相互重叠的选文。偏移沿用 JS 字符串的 UTF-16 单位。
function offsets(text: string, quote: string) {
  if (!quote.trim()) throw new Error('选文不能为空');
  const starts: number[] = [];
  for (let i = text.indexOf(quote); i >= 0; i = text.indexOf(quote, i + 1)) starts.push(i);
  return starts;
}

function fragments(text: string, width: number) {
  if (!Number.isSafeInteger(width) || width < 1) throw new Error('片段长度须为正整数');
  const pieces = new Set<string>();
  for (const run of text.match(/\p{Script=Han}+/gu) ?? []) {
    const chars = Array.from(run);
    for (let i = 0; i + width <= chars.length; i++) pieces.add(chars.slice(i, i + width).join(''));
  }
  return [...pieces];
}

export function locate(source: string, target: string, quote: string, width = 3, context = false) {
  const selections = passages(source).flatMap(row =>
    offsets(row.text, quote).map(start => ({ ...row, start })));
  if (selections.length !== 1) throw new Error(`选文在旧稿正文出现 ${selections.length} 次，请提供可唯一定位的原句`);
  const origin = selections[0]!;
  const pieces = fragments(quote, width);
  const rows = passages(target);
  const candidates = rows.flatMap(row => {
    const exact = offsets(row.text, quote);
    const shared = pieces.filter(piece => row.text.includes(piece));
    const sameHeading = context && !!origin.heading && origin.heading === row.heading;
    const labels = context ? origin.labels.filter(label => row.labels.includes(label)) : [];
    if (!exact.length && !shared.length && !sameHeading && !labels.length) return [];
    return [{ line: row.line, exact, shared, sameHeading, labels }];
  });
  return {
    source: { line: origin.line, start: origin.start, quote, ...(context ? { heading: origin.heading, labels: origin.labels } : {}) },
    width, paragraphs: rows.length, candidates,
  };
}

function main() {
  const { values } = parseArgs({ options: {
    quote: { type: 'string', default: '少量可组合的操作' },
    width: { type: 'string', default: '3' },
    target: { type: 'string' },
    previous: { type: 'boolean' },
    context: { type: 'boolean' },
    show: { type: 'string' },
    json: { type: 'boolean' },
  } });
  if (values.previous && values.target !== undefined) throw new Error('--previous 和 --target 只能选一个');
  const source = readSnapshot('draft');
  const path = values.target ?? member;
  const targetName = values.previous ? `${snapshots.previous.path} / ${member}` : path;
  const target = values.previous ? readSnapshot('previous') : normalize(readFileSync(path, 'utf8'));
  const result = locate(source, target, values.quote, Number(values.width), values.context);
  const selected = values.show === undefined ? undefined : Number(values.show);
  if (selected !== undefined && !result.candidates.some(row => row.line === selected)) {
    throw new Error('只能展开本次查到的候选行');
  }
  const detail = selected === undefined ? undefined : {
    before: source.split('\n')[result.source.line - 1],
    after: target.split('\n')[selected - 1], line: selected,
  };
  if (values.json) {
    console.log(JSON.stringify({ snapshot: snapshots.draft.path, member, sourceDigest: snapshots.draft.hashes[member],
      target: targetName, targetDigest: digest(target), ...result, detail }, null, 2));
    return;
  }
  if (detail) {
    console.log(`初稿 L${result.source.line}　${detail.before}\n${targetName} L${detail.line}　${detail.after}`);
    return;
  }
  console.log(`初稿 L${result.source.line}「${values.quote}」 → ${targetName}，${result.paragraphs} 段中有 ${result.candidates.length} 处候选`);
  for (const row of result.candidates) {
    const hints = [
      row.exact.length && `逐字 ${row.exact.length} 次`,
      row.shared.length && `共享 ${row.shared.length} 组，${row.shared.slice(0, 4).join('、')}`,
      row.sameHeading && '同标题',
      ...row.labels.map(label => `同链接文字「${label}」`),
    ];
    console.log(`L${row.line} ${hints.filter(Boolean).join(' / ')}`);
  }
}

if (import.meta.main) main();
