import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readSource, reconstruct, report } from './reconstruct.ts';

test('校验原件字节', () => {
  assert.throws(() => readSource(Buffer.from('{}')), /原件校验失败/);
});

test('逐轮核对两个来源与原消息标识', () => {
  const doc = readSource();
  const turns = reconstruct(doc);
  assert.equal(turns.length, 10);
  for (const [i, turn] of turns.entries()) {
    const user = doc.dialogue[2 * i]!;
    const assistant = doc.dialogue[2 * i + 1]!;
    assert.equal(turn.user_id, user.id);
    assert.equal(turn.assistant_id, assistant.id);
    assert.equal(turn.round, i + 1);
    assert.equal(turn.canvas_index, turn.round);
    assert.equal(turn.assistant, doc.canvas[i]!.content);
    assert.ok(user.content.endsWith(turn.user));
    assert.ok(!turn.user.includes('You said '));
    const preview = assistant.content.slice(('Gemini said ' + turn.assistant).length);
    assert.equal(user.content, turn.attachment_label + 'You said ' + preview + turn.user);
    if (turn.round !== 7) assert.equal(preview, turn.user);
  }
});

test('第七轮保留完整问题，第二轮单列附件提示', () => {
  const turns = reconstruct(readSource());
  assert.deepEqual(turns.filter(t => t.preview === 'partial').map(t => t.round), [7]);
  assert.equal(turns[6]!.user.match(/我想要实现类似/g)?.length, 1);
  assert.ok(turns[6]!.user.endsWith('这里的核心指导理论应当是什么'));
  assert.equal(turns[1]!.attachment_label, 'premisesreferencestensions');
});

test('提问预览与回答本身分别统计', () => {
  const doc = readSource();
  const result = report(doc, reconstruct(doc));
  assert.deepEqual(result.matches['又或是没有'], {user: [2], raw_assistant: [2], assistant: []});
  assert.deepEqual(result.matches['研究方法'], {user: [], raw_assistant: [10], assistant: [10]});
  assert.equal(result.image_names_only.length, 2);
});

test('范围限制同样作用于模型原条目、发言轮次及附件', () => {
  const doc = readSource();
  const turns = reconstruct(doc);
  assert.deepEqual(report(doc, turns.slice(0, 6)).matches['如何评估']?.raw_assistant, []);
  const ninth = report(doc, turns.slice(8, 9));
  assert.deepEqual(ninth.matches['如何评估']?.user, [9]);
  assert.deepEqual(ninth.image_names_only, []);
});

test('缺少消息时拒绝重建', () => {
  const doc = readSource();
  doc.dialogue.pop();
  assert.throws(() => reconstruct(doc), /条数/);
});

test('轮次错位时拒绝重建', () => {
  const doc = readSource();
  doc.canvas.reverse();
  assert.throws(() => reconstruct(doc), /次序/);
});

test('回答正文不一致时拒绝重建', () => {
  const doc = readSource();
  doc.canvas[3]!.content = '不同的回答';
  assert.throws(() => reconstruct(doc), /第 4 轮/);
});

test('预览错配时拒绝重建', () => {
  const doc = readSource();
  doc.dialogue[1]!.content += 'extra';
  assert.throws(() => reconstruct(doc), /预览/);
});
