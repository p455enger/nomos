import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const repo = new URL('../../', import.meta.url);
const records = new URL('records/2026-12-22/', repo);
const archive = fileURLToPath(new URL('workspace.zip', records));
const expected = '07f40ae5e7b5d08015b6ff916cae72848866a5df2af64e8565ae0c3dc7c66f7d';
const expectedRefs = 'af3a61307c63424e167768d857400948a22299f336047f5a0efecf39fe9c2095';
const notes = 'records/2026-12-21/README.md';
const original = ['questions.md', 'research/minimal-sufficient-structure.md'];
const paths = [...original, notes, 'records/2026-12-21/work-surface.md'];

export type Ref = {
  id: string; label: string; path: string; frag: string; line: number; quote: string; moved: string;
};
type Files = ReadonlyMap<string, string>;
type Section = { title: string; key: string; start: number; end: number; parents: string[] };
const normalize = (s: string) => s.replaceAll('\r\n', '\n');
const lines = (s: string) => s === '' ? [] : normalize(s).replace(/\n$/, '').split('\n');

// Only simple ATX headings in this corpus. Equal keys are ambiguous, never silently numbered.
function sections(rows: string[]) {
  const all: Section[] = [];
  const stack: Array<Section & { level: number }> = [];
  let fence = '';
  for (const [i, row] of rows.entries()) {
    if (fence) {
      if (row.trim().length >= fence.length && [...row.trim()].every(c => c === fence[0])) fence = '';
      continue;
    }
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(row);
    if (marker) { fence = marker[1]!; continue; }
    const match = /^(#{1,6}) +(.+?)\s*$/.exec(row);
    if (!match) continue;
    const level = match[1]!.length;
    while (stack.length && stack.at(-1)!.level >= level) stack.pop()!.end = i;
    const title = match[2]!;
    const key = title.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_ -]/gu, '').replaceAll(' ', '-');
    const section = { level, title, key, start: i, end: rows.length, parents: stack.map(s => s.title) };
    stack.push(section);
    all.push(section);
  }
  return all;
}

function at(rows: string[], index: number) {
  const s = sections(rows).findLast(h => h.start <= index && index < h.end);
  if (!s) return { context: [], body: rows.join('\n') };
  return { context: [...s.parents, s.title], body: rows.slice(s.start, s.end).join('\n') };
}

function firstDifference(before: string, after: string) {
  const a = before.split('\n');
  const b = after.split('\n');
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i] !== b[i]) return { offset: i, before: a[i] ?? null, after: b[i] ?? null };
  }
}

export function compare(ref: Ref, before: Files, after: Files, sourcePath = ref.path) {
  const old = before.get(ref.path);
  const oldRows = old === undefined ? undefined : lines(old);
  const numeric = /^L[1-9]\d*$/.test(ref.frag);
  if (!ref.quote || !Number.isSafeInteger(ref.line) || ref.line < 1 ||
      (numeric && ref.frag !== 'L' + ref.line) ||
      (oldRows && oldRows[ref.line - 1] !== ref.quote)) throw Error('基准行不符 ' + ref.id);
  if (!numeric && oldRows) {
    const headings = sections(oldRows).filter(h => h.key === ref.frag);
    if (headings.length !== 1 || headings[0]!.start !== ref.line - 1) throw Error('基准标题不唯一或位置不符 ' + ref.id);
  }
  const baseline = ref.id === 'pair' ? '指定文件' : oldRows ? '快照' : '仅有回推行';
  const prior = oldRows ? at(oldRows, ref.line - 1) : undefined;
  const current = after.get(ref.path);
  const rows = lines(current ?? '');
  const heads = numeric ? [] : sections(rows).filter(h => h.key === ref.frag);
  const index = numeric ? ref.line - 1 : heads.length === 1 ? heads[0]!.start : -1;
  const status = current === undefined ? '文件缺失'
    : numeric ? (index >= rows.length ? '行号越界' : rows[index] === ref.quote ? '原行相同' : '原行已变')
    : heads.length > 1 ? '标题重复' : heads.length === 0 ? '标题缺失' : '标题可达';
  const landed = rows[index] === undefined ? undefined : at(rows, index);
  const scope = !landed || !prior ? '无法比较'
    : landed.body === prior.body && JSON.stringify(landed.context) === JSON.stringify(prior.context)
      ? '节文与标题路径相同' : '节文或标题路径已变';
  const candidates = [...new Set([ref.path, ref.moved])].flatMap(path =>
    lines(after.get(path) ?? '').flatMap((row, n) => row === ref.quote ? [{ path, line: n + 1 }] : []));
  return {
    id: ref.id, label: ref.label, address: sourcePath + '#' + ref.frag,
    compared: ref.path + '#' + ref.frag, baseline, status, scope,
    oldLine: ref.line, newLine: landed ? index + 1 : null, candidates,
    difference: prior && landed ? firstDifference(prior.body, landed.body) : undefined,
    prior: prior?.context, current: landed?.context, quote: ref.quote, now: rows[index],
  };
}

export function loadCase(worktree = false) {
  if (createHash('sha256').update(readFileSync(archive)).digest('hex') !== expected) {
    throw Error('重组快照与记录不符');
  }
  const inputs = normalize(readFileSync(new URL('references.json', records), 'utf8'));
  if (createHash('sha256').update(inputs).digest('hex') !== expectedRefs) throw Error('历史引用清单与记录不符');
  const refs: Ref[] = JSON.parse(inputs);
  const member = (path: string) => normalize(process.platform === 'win32'
    ? execFileSync('tar', ['-xOf', archive, path], { encoding: 'utf8' })
    : execFileSync('unzip', ['-p', archive, path], { encoding: 'utf8' }));
  const before = new Map(original.map(p => [p, member('before/' + p)]));
  const after = new Map<string, string>();
  for (const p of paths) {
    if (!worktree) after.set(p, member('after/' + p));
    else {
      try { after.set(p, readFileSync(new URL(p, repo), 'utf8')); }
      catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e; }
    }
  }
  return { refs, before, after };
}

// Compare a selector under an explicitly proposed file correspondence. The command
// does not assert that the new path redirects an existing published link.
export function comparePair(source: string, target: string | undefined, fragment: string, path = 'target', from = 'source') {
  const frag = fragment.replace(/^#/, '');
  const rows = lines(source);
  const matches = sections(rows).filter(h => h.key === frag);
  const n = /^L[1-9]\d*$/.test(frag) ? Number(frag.slice(1))
    : matches.length === 1 ? matches[0]!.start + 1 : 0;
  const quote = rows[n - 1];
  if (!frag || !quote?.trim()) throw Error('旧选择器须唯一指向一个标题或非空行');
  return compare({ id: 'pair', path, label: frag, frag, line: n, quote, moved: path },
    new Map([[path, source]]), target === undefined ? new Map() : new Map([[path, target]]), from);
}

if (import.meta.main) {
  const { values } = parseArgs({ options: {
    worktree: { type: 'boolean' }, id: { type: 'string' }, json: { type: 'boolean' },
    since: { type: 'boolean' },
    from: { type: 'string' }, to: { type: 'string' }, fragment: { type: 'string' },
  } });
  const pair = [values.from, values.to, values.fragment].some(v => v !== undefined);
  let results: ReturnType<typeof compare>[];
  if (pair) {
    if (!values.from || !values.to || !values.fragment || values.worktree || values.since || values.id !== undefined) {
      throw Error('比较两份文件须同时提供 --from、--to、--fragment，不与样本选项混用');
    }
    results = [comparePair(readFileSync(values.from, 'utf8'), readFileSync(values.to, 'utf8'),
      values.fragment, values.to, values.from)];
  } else if (values.since) {
    if (values.worktree || values.id !== undefined) throw Error('--since 仅与 --json 合用');
    const frozen = loadCase().after;
    const live = loadCase(true).after;
    const selectors = [
      ['questions.md', '下次从一项未完的判断接续'],
      ['research/minimal-sufficient-structure.md', '回到-nomos-的工程取舍'],
    ] as const;
    results = selectors.map(([path, fragment]) =>
      comparePair(frozen.get(path)!, live.get(path), fragment, path, 'after/' + path));
  } else {
    const { refs, before, after } = loadCase(values.worktree);
    results = refs.filter(r => values.id === undefined || r.id === values.id)
      .map(r => compare(r, before, after));
  }
  if (!results.length) throw Error('没有匹配的消息，请用六位编号');
  if (values.json) console.log(JSON.stringify(results, null, 2));
  else {
    console.log(pair ? '指定对照：' + values.from + ' → ' + values.to
      : values.since ? '重组后快照 → 当前工作树（两个指定入口）'
      : '重组前 → ' + (values.worktree ? '当前工作树' : '重组后快照'));
    for (const r of results) {
      const targets = r.candidates.map(c => c.path + '#L' + c.line).join('、') || '未找到';
      console.log(r.id, r.address, r.status, r.scope, '〔' + r.baseline + '〕');
      if (values.id || pair || values.since) console.log('  同文候选：' + targets);
      if ((values.id || pair || values.since) && r.difference) {
        console.log('  节内首处差异（最多各 100 字符）');
        console.log('  -', r.difference.before?.slice(0, 100) ?? '〔无〕');
        console.log('  +', r.difference.after?.slice(0, 100) ?? '〔无〕');
      }
    }
    for (const [state, cases] of Object.entries(Object.groupBy(results, r => r.status))) {
      console.log(state, cases!.length);
    }
    console.log('只核对地址、标题路径、节文和同文候选。未判定用途，未改写引用。');
  }
}
