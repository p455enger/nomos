import assert from 'node:assert/strict';
import test from 'node:test';
import { readSection } from './read.ts';
import { headings } from './sections.ts';

test('标题解析跳过 YAML Frontmatter 与代码块，且显式英文锚点优先', () => {
  const sample = [
    '---',
    'kind: doc',
    'lang: zh',
    '# not-a-heading',
    'description: "test"',
    '---',
    '# 文档标题',
    '',
    '## 一、背景 <a id="background"></a>',
    '',
    '```md',
    '## 代码块内假标题',
    '```',
    '',
    '## 二、细节 <a id="details"></a>',
    '',
    '正文段落。',
  ].join('\n');

  const parsed = headings(sample);
  assert.deepEqual(
    parsed.map(h => ({ title: h.title, key: h.key, level: h.level })),
    [
      { title: '文档标题', key: '文档标题', level: 1 },
      { title: '一、背景', key: 'background', level: 2 },
      { title: '二、细节', key: 'details', level: 2 },
    ],
  );
});

test('readSection 可按显式英文锚点展开单节并输出相邻导航', () => {
  const sample = [
    '# 主标题',
    '',
    '## 第一节 <a id="first"></a>',
    '',
    '甲段落。',
    '',
    '## 第二节 <a id="second"></a>',
    '',
    '乙段落。',
  ].join('\n');

  const outline = readSection(sample, 'docs/sample.md');
  assert.ok(outline.includes('docs/sample.md#first'));
  assert.ok(outline.includes('docs/sample.md#second'));

  const slice = readSection(sample, 'docs/sample.md', 'second');
  assert.ok(slice.includes('乙段落。'));
  assert.ok(slice.includes('第一节 (docs/sample.md#first)'));
  assert.ok(!slice.includes('甲段落。'));
});
