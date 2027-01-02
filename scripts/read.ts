// Scoped Markdown section reader for agents and humans. Lists ATX outline when
// fragment is omitted and returns bounded section excerpts with parent and
// neighbor context when a fragment is supplied.

import { readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { lines, sections, type Heading } from './sections.ts';

export { headings } from './sections.ts';

const PAGE_SIZE = 2400;
const OUTLINE_SIZE = 50;

/**
 * Render either an ATX heading outline (when `fragment` is omitted) or a paginated
 * section slice for `fragment` starting at character `offset`.
 * Throws when `offset` is invalid/out of range or when `fragment` does not resolve uniquely.
 */
export function readSection(source: string, path: string, fragment?: string, offset = 0): string {
  if (!Number.isSafeInteger(offset) || offset < 0) throw new Error('起点偏移须为非负整数');
  const rows = lines(source);
  const all = sections(rows);
  const address = (h: Heading) => `${path}#${h.key}`;

  if (fragment === undefined) {
    if (!all.length) return `${path} · 无 ATX 标题，请直接打开全文。`;
    if (offset >= all.length) throw new Error('目录起点越界');
    const entries = all
      .slice(offset, offset + OUTLINE_SIZE)
      .map(h => `${'  '.repeat(h.level - 1)}${h.title} · ${address(h)}`);
    const end = offset + entries.length;
    if (offset) entries.unshift(`前面省略 ${offset} 项。`);
    if (end < all.length) entries.push(`后面省略 ${all.length - end} 项。续读目录 · --offset ${end}`);
    return [`${path} · 只列目录，正文已省略。按 文件#片段 展开。`, ...entries].join('\n');
  }

  const matches = all.filter(h => h.key === fragment);
  if (matches.length !== 1) {
    throw new Error(`${matches.length ? '片段有歧义' : '未找到片段'} ${fragment}，请先运行 node scripts/read.ts "${path}" 核对目录。`);
  }

  const current = matches[0]!;
  const index = all.indexOf(current);
  const nearby = [all[index - 1], all[index + 1]].filter((v): v is Heading => v !== undefined);
  const body = rows.slice(current.start, current.end).join('\n');
  if (offset >= body.length) throw new Error('节内起点越界');

  let end = Math.min(body.length, offset + PAGE_SIZE);
  if (end < body.length) {
    const cut = body.lastIndexOf('\n', end - 1);
    if (cut > offset + PAGE_SIZE / 2) end = cut + 1;
    // Avoid splitting a UTF-16 surrogate pair across pages.
    if (/^[\uDC00-\uDFFF]$/.test(body[end]!)) end--;
  }

  const output = [
    `${address(current)} · 第 ${current.start + 1}–${current.end} 行（工作树）`,
    `上级 · ${current.parents.join(' / ') || '无'}`,
    `相邻 · ${nearby.map(n => `${n.title} (${address(n)})`).join(' / ') || '无'}`,
  ];
  if (offset) output.push(`前文已省略，从节内偏移 ${offset} 继续。`);
  output.push('', body.slice(offset, end));
  if (end < body.length) output.push(`本节已截断。续读 · node scripts/read.ts "${address(current)}" --offset ${end}`);
  const outside = rows.length - (current.end - current.start);
  if (outside) output.push(`节外省略 ${outside} 行。目录 · node scripts/read.ts "${path}"`);
  return output.join('\n');
}

if (import.meta.main) {
  try {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { offset: { type: 'string' } } });
    const input = positionals[0];
    if (!input || positionals.length !== 1) throw new Error('用法：node scripts/read.ts 文件.md[#片段] [--offset N]');
    const hash = input.indexOf('#');
    const path = hash < 0 ? input : input.slice(0, hash);
    const fragment = hash < 0 ? undefined : decodeURIComponent(input.slice(hash + 1));
    if (!path.toLowerCase().endsWith('.md') || fragment === '') throw new Error('需要 .md 文件路径和非空片段');
    const display = relative(process.cwd(), resolve(path)).replaceAll('\\', '/');
    console.log(readSection(readFileSync(path, 'utf8'), display, fragment, Number(values.offset ?? 0)));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
