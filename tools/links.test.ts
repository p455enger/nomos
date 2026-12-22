import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { readSection } from './read.ts';
import { lines, sections } from './sections.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const glossary = join(root, 'docs/glossary.md');

test('术语条目有唯一的显式锚点，可以分别读取', () => {
  const source = readFileSync(glossary, 'utf8');
  const rows = lines(source);
  const terms = sections(rows).filter(h => h.level === 3);
  assert.ok(terms.length);
  for (const term of terms) {
    const row = rows[term.start]!;
    assert.match(row, /<a id="[a-z][a-z0-9-]*"><\/a>\s*$/);
    assert.ok(readSection(source, 'docs/glossary.md', term.key).includes(row), term.title);
  }
});

// These are ordinary inline links in the maintained Markdown. Literal examples
// and the verbatim handoffs in fenced code blocks are historical material.
test('现行文稿中的本地链接可达，片段可唯一定位，所引行存在', () => {
  const files = ['README.md', 'AGENTS.md', 'questions.md'].map(name => join(root, name));
  for (const name of ['cases', 'docs', 'experiments', 'records', 'research', 'tools', 'workspace']) {
    const dir = join(root, name);
    for (const entry of readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
      if (entry.endsWith('.md')) files.push(join(dir, entry));
    }
  }
  const texts = new Map(files.map(file => [file, readFileSync(file, 'utf8')]));
  const keys = new Map([...texts].map(([path, text]) => [path, sections(lines(text)).map(h => h.key)]));
  const errors: string[] = [];
  for (const [file, text] of texts) {
    const prose = text.replace(/^```.*?^```[^\n]*/gms, '').replace(/`[^\n`]*`/g, '');
    for (const [link, path = '', fragment] of prose.matchAll(/\]\(([^)#\s]*)(?:#([^\s)]+))?\)/g)) {
      if (/^(?:[a-z]+:|\/\/)/i.test(path) || path.includes('<slug>')) continue;
      const target = path ? resolve(dirname(file), decodeURIComponent(path)) : file;
      const label = `${relative(root, file)} → ${link.slice(2, -1)}`;
      if (!existsSync(target)) { errors.push(label); continue; }
      if (!fragment) continue;
      const key = decodeURIComponent(fragment);
      const range = /^L(\d+)(?:-L?(\d+))?$/.exec(key);
      if (range) {
        const rows = lines(texts.get(target) ?? readFileSync(target, 'utf8'));
        const start = Number(range[1]), end = Number(range[2] ?? range[1]);
        if (end < start || !rows[start - 1]?.trim() || !rows[end - 1]?.trim()) errors.push(label);
      } else if (keys.has(target) && keys.get(target)!.filter(k => k === key).length !== 1) {
        errors.push(label);
      }
    }
  }
  assert.deepEqual(errors, []);
});
