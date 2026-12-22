import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { locate, readSnapshot } from './locate.ts';

const draft = readSnapshot('draft');
const previous = readSnapshot('previous');
const cli = fileURLToPath(new URL('locate.ts', import.meta.url));
const phrase = '少量可组合的操作';
const clause = phrase + '可以减少设计者对未来用途的预断';

test('核实旧选文，改写后无逐字命中，仍可分别查复现的片段和上下文', () => {
  const result = locate(draft, previous, phrase, 3, true);
  assert.equal(result.source.line, 45);
  assert.equal(result.source.heading, '一次修订能给下一次研究留下什么？');
  assert.equal(result.paragraphs, 20);
  assert.deepEqual(result.candidates.map(c => c.line), [39, 41, 43]);
  assert.deepEqual(result.candidates.filter(c => c.shared.length), [
    { line: 43, exact: [], shared: ['少量可', '组合的'], sameHeading: true, labels: ['Plinth / Beyond Retrieval'] },
  ]);
});

test('只查旧句前半与后半，扩大字串长度的后果不同', () => {
  assert.deepEqual(locate(draft, previous, clause, 4).candidates, []);
  const second = locate(draft, previous, '研究者和智能体在使用中仍可能发展出复杂的知识形式', 4);
  const row = second.candidates.find(c => c.line === 43)!;
  assert.deepEqual(row.exact, []);
  assert.ok(row.shared.includes('研究者和'));
  assert.equal(locate(draft, previous, '一项值得检验的工程假设').candidates[0]!.exact.length, 1);
});

test('旧选文空缺、重复或片段长度无效均停止', () => {
  assert.throws(() => locate(draft, previous, ' '), /不能为空/);
  assert.throws(() => locate(draft, previous, '缺失的旧选文'), /0 次/);
  assert.throws(() => locate('同文\n同文', previous, '同文'), /2 次/);
  assert.throws(() => locate(draft, previous, phrase, 0), /正整数/);
});

test('重复的逐字命中保留全部行及行内位置，不挑选一个替代原段', () => {
  const hits = locate('甲甲', '# 甲甲\r\n甲甲甲\r\n\r\n甲甲', '甲甲');
  assert.deepEqual(hits.candidates.map(c => [c.line, c.exact]), [[2, [0, 1]], [4, [0]]]);
});

test('分段、标题变化、跨段移动时不强行拼接', () => {
  const hits = locate('# 旧章\n甲乙丙丁戊己', '# 新章\n丁戊己\n\n甲乙丙', '甲乙丙丁戊己', 3, true);
  assert.deepEqual(hits.candidates.map(c => [c.line, c.shared, c.sameHeading, c.exact]),
    [[2, ['丁戊己'], false, []], [4, ['甲乙丙'], false, []]]);
});

test('同标题或同链接文字只是上下文，不能提升为选文命中', () => {
  const old = '## 来源\n[文章](a.md)甲乙丙';
  const current = '## 来源\n无关\n## 别处\n[文章](b.md)也无关';
  assert.deepEqual(locate(old, current, '甲乙丙').candidates, []);
  const result = locate(old, current, '甲乙丙', 3, true);
  assert.deepEqual(result.candidates.map(c => [c.line, c.sameHeading, c.labels, c.shared]),
    [[2, true, [], []], [4, false, ['文章'], []]]);
});

test('命令默认不输出候选正文，明确展开时附上比对双方和来源版本', () => {
  const run = (...args: string[]) => JSON.parse(execFileSync(process.execPath,
    [cli, '--previous', '--json', ...args],
    { encoding: 'utf8' }));
  const summary = run();
  assert.equal(summary.detail, undefined);
  assert.ok(!JSON.stringify(summary).includes('若每次重读'));
  const opened = run('--show', '43');
  assert.equal(opened.detail.before, draft.split('\n')[44]);
  assert.equal(opened.detail.after, previous.split('\n')[42]);
  assert.equal(opened.targetDigest, summary.targetDigest);
  assert.notEqual(opened.sourceDigest, summary.targetDigest);
});

test('展开只给两段，不重复候选清单或默许跳到清单之外', () => {
  const open = (line: string) => spawnSync(process.execPath,
    [cli, '--previous', '--context', '--show', line], { encoding: 'utf8' });
  const result = open('43');
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim().split(/\r?\n/).length, 2);
  assert.ok(result.stdout.includes(clause));
  assert.ok(result.stdout.includes('设计者能否'));
  assert.doesNotMatch(result.stdout, /同链接文字/);
  const missing = open('45');
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /候选行/);
});
