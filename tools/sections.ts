// ATX headings used by both local reading and reference checks. A stable id
// at the end of a heading takes precedence over a slug inferred from its title.
export type Heading = { title: string; key: string; level: number; start: number; end: number; parents: string[] };

export function sections(rows: string[]): Heading[] {
  const all: Heading[] = [];
  const stack: Heading[] = [];
  let fence = '';
  for (const [i, row] of rows.entries()) {
    if (fence) {
      const close = /^ {0,3}(`+|~+)\s*$/.exec(row)?.[1];
      if (close && close[0] === fence[0] && close.length >= fence.length) fence = '';
      continue;
    }
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(row)?.[1];
    if (marker) { fence = marker; continue; }
    const match = /^ {0,3}(#{1,6})[ \t]+(.+?)\s*$/.exec(row);
    if (!match) continue;
    const level = match[1]!.length;
    while (stack.length && stack.at(-1)!.level >= level) stack.pop()!.end = i;
    const raw = match[2]!.replace(/[ \t]+#+\s*$/, '');
    const anchor = /<a\s+id=["']([^"']+)["']\s*><\/a>\s*$/.exec(raw);
    const title = raw.replace(/\s*<a\s+id=["'][^"']+["']\s*><\/a>\s*$/, '').trim();
    const key = anchor?.[1] ?? title.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_ -]/gu, '').replaceAll(' ', '-');
    const h = { title, key, level, start: i, end: rows.length, parents: stack.map(p => p.title) };
    all.push(h);
    stack.push(h);
  }
  return all;
}

export function lines(source: string): string[] {
  return source === '' ? [] : source.replaceAll('\r\n', '\n').replace(/\n$/, '').split('\n');
}

export function headings(source: string) {
  return sections(lines(source));
}
