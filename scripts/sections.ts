// ATX heading and anchor extraction shared by repository doc checks, local
// section reading, and experiments. Explicit `<a id="..."></a>` anchors at the
// end of a heading take precedence over slugs derived from heading text.

export type Heading = {
  title: string;
  key: string;
  level: number;
  start: number;
  end: number;
  parents: string[];
};

/** Split text into LF-normalized lines without a trailing empty element. */
export function lines(source: string): string[] {
  return source === '' ? [] : source.replaceAll('\r\n', '\n').replace(/\n$/, '').split('\n');
}

/** Return the 0-based line index immediately after leading YAML frontmatter, or 0 if absent. */
export function frontmatterEnd(rows: readonly string[]): number {
  if (rows[0] !== '---') return 0;
  for (let i = 1; i < rows.length; i++) {
    if (rows[i] === '---') return i + 1;
  }
  return 0;
}

/** Parse ATX headings and their section line spans, skipping YAML frontmatter and fenced code blocks. */
export function sections(rows: readonly string[]): Heading[] {
  const all: Heading[] = [];
  const stack: Heading[] = [];
  let fence = '';
  const startLine = frontmatterEnd(rows);

  for (let i = startLine; i < rows.length; i++) {
    const row = rows[i]!;
    if (fence) {
      const close = /^ {0,3}(`+|~+)\s*$/.exec(row)?.[1];
      if (close && close[0] === fence[0] && close.length >= fence.length) fence = '';
      continue;
    }
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(row)?.[1];
    if (marker) {
      fence = marker;
      continue;
    }
    const match = /^ {0,3}(#{1,6})[ \t]+(.+?)\s*$/.exec(row);
    if (!match) continue;

    const level = match[1]!.length;
    while (stack.length && stack.at(-1)!.level >= level) stack.pop()!.end = i;

    const raw = match[2]!.replace(/[ \t]+#+\s*$/, '');
    const anchor = /<a\s+id=["']([^"']+)["']\s*><\/a>\s*$/.exec(raw);
    const title = raw.replace(/\s*<a\s+id=["'][^"']+["']\s*><\/a>\s*$/, '').trim();
    const key = anchor?.[1] ?? title.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_ -]/gu, '').replaceAll(' ', '-');

    const heading: Heading = {
      title,
      key,
      level,
      start: i,
      end: rows.length,
      parents: stack.map(parent => parent.title),
    };
    all.push(heading);
    stack.push(heading);
  }
  return all;
}

/** Parse ATX headings from raw Markdown source. */
export function headings(source: string): Heading[] {
  return sections(lines(source));
}
