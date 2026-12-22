import test from 'node:test';
import assert from 'node:assert/strict';
import { headings, readSection } from './read.ts';

test('显式锚点、标题路径和相邻条目', () => {
  const source = '# 登记簿\n## 概念\n### 研究轨迹 <a id="trajectory"></a>\n正文\n### 引用\n其他';
  const output = readSection(source, 'docs/glossary.md', 'trajectory');
  assert.match(output, /第 3–4 行/);
  assert.match(output, /登记簿 \/ 概念/);
  assert.match(output, /引用 \(docs\/glossary.md#引用\)/);
  assert.match(output, /正文/);
  assert.doesNotMatch(output, /其他/);
});

test('中英文标题与围栏', () => {
  const source = '# One Two\n~~~md\n# Fake\n~~~\n## 一、前人的劳动怎样进入当下的研究\n```\n# Also fake\n```';
  assert.deepEqual(headings(source).map(h => h.key), ['one-two', '一前人的劳动怎样进入当下的研究']);
  assert.match(readSection(source, 'a.md'), /a.md#one-two/);
});

test('缺失和重复片段报错', () => {
  assert.throws(() => readSection('# A\n# A', 'a.md', 'a'), /歧义/);
  assert.throws(() => readSection('# A', 'a.md', 'b'), /未找到/);
});

test('长节按偏移继续，能取到上次截断以后的内容', () => {
  const result = readSection('# A\n' + '字'.repeat(7000), 'a.md', 'a');
  assert.match(result, /已截断/);
  assert.match(result, /a.md#a" --offset 2400/);
  const source = '# A\n' + '字'.repeat(2395) + '🌾后文\n## 子节\n结束';
  const first = readSection(source, 'a.md', 'a');
  assert.match(first, /--offset 2399/);
  const last = readSection(source, 'a.md', 'a', 2399);
  assert.match(last, /🌾后文/);
  assert.doesNotMatch(last, /已截断/);
  assert.throws(() => readSection(source, 'a.md', 'a', 99999), /越界/);
});

test('目录省略有明确续读位置，显式锚点跨改题保留', () => {
  const many = Array.from({ length: 53 }, (_, i) => '## T' + i).join('\n');
  assert.match(readSection(many, 'a.md'), /--offset 50/);
  assert.match(readSection(many, 'a.md', undefined, 50), /a.md#t52/);
  for (const name of ['原名', '新名']) {
    assert.match(readSection('# ' + name + ' <a id="same"></a>\n对象', 'a.md', 'same'), /对象/);
  }
});
