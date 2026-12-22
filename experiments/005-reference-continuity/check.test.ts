import assert from 'node:assert/strict';
import test from 'node:test';
import { compare, comparePair, loadCase } from './check.ts';

test('固定重放 19 次引用，分开报告地址与节文', () => {
  const { refs, before, after } = loadCase();
  const all = refs.map(r => compare(r, before, after));
  assert.equal(all.length, 19);
  assert.equal(all.filter(r => r.baseline === '仅有回推行').length, 4);
  assert.equal(all.filter(r => r.status === '标题缺失').length, 3);
  assert.equal(all.filter(r => r.status === '原行已变').length, 4);
  assert.equal(all.filter(r => r.status === '行号越界').length, 3);
  const arrived = all.filter(r => r.status === '标题可达');
  assert.equal(arrived.length, 9);
  const changed = arrived.filter(r => r.scope === '节文或标题路径已变');
  assert.equal(changed.length, 4);
  assert.equal(new Set(changed.map(r => r.address)).size, 1);
  assert.equal(arrived.filter(r => r.scope === '节文与标题路径相同').length, 3);
  assert.equal(arrived.filter(r => r.scope === '无法比较').length, 2);
  assert.ok(all.every(r => r.candidates.length === 1));
  assert.equal(all.find(r => r.id === '002583' && r.oldLine === 82)?.candidates[0]?.line, 84);
});

test('原文件消失和另处找到同文是两项结果，不能相互抵消', () => {
  const { refs, before, after } = loadCase();
  const r = refs.find(r => r.id === '002210' && r.path.startsWith('research/'))!;
  after.delete(r.path);
  const v = compare(r, before, after);
  assert.equal(v.status, '文件缺失');
  assert.deepEqual(v.candidates, [{ path: r.moved, line: 7 }]);
  assert.throws(() => compare({ ...r, quote: '改过的原话' }, before, after), /基准行/);
});

test('行号漂移、同题改写和父级改变均能单独发现', () => {
  const source = '# 议程\r\n## 接续\r\n试改\r\n## 另节\r\n说明\r\n';
  const target = '# 议程\n\n## 接续\n试改\n## 另节\n改写';
  const line = comparePair(source, target, 'L3');
  assert.equal(line.status, '原行已变');
  assert.equal(line.candidates[0]?.line, 4);
  assert.equal(comparePair(source, target, '#接续').scope, '节文与标题路径相同');
  assert.equal(comparePair(source, target, '另节').scope, '节文或标题路径已变');
  const moved = comparePair(source, target.replace('议程', '历史'), '接续');
  assert.equal(moved.status, '标题可达');
  assert.deepEqual(moved.current, ['历史', '接续']);
  assert.equal(moved.scope, '节文或标题路径已变');
});

test('重复标题没有唯一落点，代码块中的同一行只能作为文本候选', () => {
  const s = '# 本文\n## 取材？\n甲';
  const fence = '\n~~~md\n## 取材？\n~~~';
  const a = comparePair(s, s + fence, '取材');
  assert.equal(a.status, '标题可达');
  assert.equal(a.candidates.length, 2);
  const b = comparePair(s, s + '\n## 取材？\n乙', '取材');
  assert.equal(b.status, '标题重复');
  assert.equal(b.newLine, null);
  assert.equal(b.scope, '无法比较');
  assert.throws(() => comparePair(s + '\n## 取材？', s, '取材'), /唯一/);
  assert.throws(() => comparePair(s, s, 'L99'), /唯一/);
});

test('同文移到另一个文件，保留比较的两端，不能推定旧链接已重定向', () => {
  const old = '# 研究\n## 取材\n文字';
  const result = comparePair(old, old, '取材', 'new.md', 'old.md');
  assert.equal(result.address, 'old.md#取材');
  assert.equal(result.compared, 'new.md#取材');
  assert.equal(result.baseline, '指定文件');
  assert.deepEqual(result.candidates, [{ path: 'new.md', line: 2 }]);
});

test('显式术语锚点仍可达时，改题与改义均需报告节文差异', () => {
  const source = '### 轨迹 <a id="trajectory"></a>\n旧说明';
  const next = '### 研究轨迹 <a id="trajectory"></a>\n新说明';
  const r = comparePair(source, next, '#trajectory');
  assert.equal(r.status, '标题可达');
  assert.equal(r.scope, '节文或标题路径已变');
  assert.equal(r.candidates.length, 0);
  assert.equal(comparePair(source, next + '\n' + source, 'trajectory').status, '标题重复');
});

test('列出节内首处差异，未知旧文时不补写解释', () => {
  const result = comparePair('# 入口\n拟先做甲', '# 入口\n拟先做乙', '入口');
  assert.deepEqual(result.difference, { offset: 1, before: '拟先做甲', after: '拟先做乙' });
  const r = { id: '001', label: '入口', path: 'a', moved: 'a', frag: '入口', quote: '# 入口', line: 1 };
  const missing = compare(r, new Map(), new Map([['a', '# 入口\n拟先做乙']]));
  assert.equal(missing.status, '标题可达');
  assert.equal(missing.scope, '无法比较');
  assert.equal(missing.difference, undefined);
  assert.equal(comparePair('# 入口', undefined, '入口').status, '文件缺失');
});
