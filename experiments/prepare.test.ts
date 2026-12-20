import assert from 'node:assert/strict';
import { test } from 'node:test';
import { prepare } from './prepare.ts';
import { readSource, reconstruct, render } from './003-dialogue-reconstruction/reconstruct.ts';

const transcript = render(reconstruct(readSource()).slice(0, 6));

test('两种写作条件只改变问题，均止于第六轮', () => {
  const [firstA, ...restA] = prepare('write', 'A').split('\n');
  const [firstB, ...restB] = prepare('write', 'B').split('\n');
  assert.notEqual(firstA, firstB);
  assert.deepEqual(restA, restB);
  assert.ok(prepare('write', 'A').endsWith(transcript));
  assert.ok(!transcript.includes('第 7 轮'));
});

test('每份稿件和每个读题都能配对，第二份输入只多出六轮记录', () => {
  for (const note of ['样稿甲', '样稿乙']) {
    for (const question of ['A', 'B']) {
      const baseline = prepare('001', question, note);
      assert.ok(baseline.endsWith(note));
      assert.equal(prepare('002', question, note), baseline + '\n\n讨论记录\n' + transcript);
      assert.doesNotMatch(baseline, /未决事项|Bottom-Up|第 [0-9]+ 轮|预设|混同|案例 001|实验 00/);
    }
  }
});

test('移除外侧空白，按 Unicode 码点检查长度，不擅自截断', () => {
  const note = '𠀀'.repeat(400);
  assert.ok(prepare('001', 'A', ' ' + note + '\n').endsWith(note));
  assert.throws(() => prepare('001', 'A', note + '字'), /400/);
  assert.throws(() => prepare('002', 'B', '  '), /交接稿/);
});

test('拒绝未知条件和错误阶段的输入', () => {
  assert.throws(() => prepare('003', 'A', '样稿'), /write/);
  assert.throws(() => prepare('001', 'C', '样稿'), /问题/);
  assert.throws(() => prepare('write', 'B', '样稿'), /交接稿/);
  assert.throws(() => prepare('001', 'A'), /交接稿/);
});
