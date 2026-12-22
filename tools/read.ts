import { readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { lines, sections, type Heading } from './sections.ts';

export { headings } from './sections.ts';

const pageSize = 2400;
const outlineSize = 50;

export function readSection(source: string, path: string, fragment?: string, offset = 0): string {
  if (!Number.isSafeInteger(offset) || offset < 0) throw Error('起点须为非负整数');
  const rows = lines(source);
  const all = sections(rows);
  const address = (h: Heading) => path + '#' + h.key;
  if (fragment === undefined) {
    if (!all.length) return path + ' · 无 ATX 标题。请直接打开全文。';
    if (offset >= all.length) throw Error('目录起点越界');
    const entries = all.slice(offset, offset + outlineSize)
      .map(h => '  '.repeat(h.level - 1) + h.title + ' · ' + address(h));
    const end = offset + entries.length;
    if (offset) entries.unshift('前面省略 ' + offset + ' 项。');
    if (end < all.length) entries.push('后面省略 ' + (all.length - end) + ' 项。续读目录 · --offset ' + end);
    return [path + ' · 只列目录，正文已省略。按 文件#片段 展开。', ...entries].join('\n');
  }
  const matches = all.filter(h => h.key === fragment);
  if (matches.length !== 1) throw Error((matches.length ? '片段有歧义 ' : '未找到片段 ') + fragment + '，请核对 ' + path + ' 的目录。');
  const h = matches[0]!;
  const index = all.indexOf(h);
  const nearby = [all[index - 1], all[index + 1]].filter((v): v is Heading => v !== undefined);
  const body = rows.slice(h.start, h.end).join('\n');
  if (offset >= body.length) throw Error('节内起点越界');
  let end = Math.min(body.length, offset + pageSize);
  if (end < body.length) {
    const cut = body.lastIndexOf('\n', end - 1);
    if (cut > offset + pageSize / 2) end = cut + 1;
    if (/^[\uDC00-\uDFFF]$/.test(body[end]!)) end--;
  }
  const output = [
    address(h) + ' · 第 ' + (h.start + 1) + '–' + h.end + ' 行（工作树）',
    '上级 · ' + (h.parents.join(' / ') || '无'),
    '相邻 · ' + (nearby.map(n => n.title + ' (' + address(n) + ')').join(' / ') || '无'),
  ];
  if (offset) output.push('前文已省略，从节内偏移 ' + offset + ' 继续。');
  output.push('', body.slice(offset, end));
  if (end < body.length) output.push('本节已截断。续读 · node tools/read.ts "' + address(h) + '" --offset ' + end);
  const outside = rows.length - (h.end - h.start);
  if (outside) output.push('节外省略 ' + outside + ' 行。目录 · node tools/read.ts "' + path + '"');
  return output.join('\n');
}

if (import.meta.main) {
  try {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { offset: { type: 'string' } } });
    const input = positionals[0];
    if (!input || positionals.length !== 1) throw Error('用法 node tools/read.ts 文件.md[#片段] [--offset N]');
    const hash = input.indexOf('#');
    const path = hash < 0 ? input : input.slice(0, hash);
    const fragment = hash < 0 ? undefined : decodeURIComponent(input.slice(hash + 1));
    if (!path.toLowerCase().endsWith('.md') || fragment === '') throw Error('需要 Markdown 路径和非空片段');
    const display = relative(process.cwd(), resolve(path)).replaceAll('\\', '/');
    console.log(readSection(readFileSync(path, 'utf8'), display, fragment, Number(values.offset ?? 0)));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
