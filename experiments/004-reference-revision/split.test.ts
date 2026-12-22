import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { readSnapshot } from './locate.ts';
import { findCitation, replay } from './split.ts';

test('初稿有真实的跨文档链接，后稿没有保留这条链接', () => {
  const draft = readSnapshot('draft');
  assert.deepEqual(findCitation(draft), { use: 19, target: 31 });
  assert.throws(() => findCitation(draft + draft), /2 个目标链接/);
  assert.throws(() => findCitation(readSnapshot('previous')), /0 个目标链接/);
});

test('重放与两位读者收到的四份材料逐字节一致', () => {
  const received = {
    target: '9640c44b8589aaa670ad3ff0df3c2393743d02a6b053e5d212c2df1435bbe072',
    use: '47feac59211b84f674591e29db8fdf6acaaf77c44fbbbf4e3004f8f35459e08b',
    follow: '26056f321ffb271d73bea1461287472b0b9458f360c2b9469ce95f5f916a5747',
    masked: 'a254b6e4c59f6464ce82638585a655ecbd30a516949a5a4d340b3a1520c3011c',
  };
  for (const [stage, digest] of Object.entries(received)) {
    assert.equal(createHash('sha256').update(replay(stage)).digest('hex'), digest, stage);
  }
});

test('第一批不泄露提问，第二批不提前显示后稿如何处理该提问', () => {
  const target = replay('target');
  assert.doesNotMatch(target, /tensions\.md|量器名称|边注/);
  assert.match(target, /L29 在一份形式证明中/);
  const use = replay('use');
  assert.match(use, /\[有限确定性\]\(premises\.md#L31\)/);
  assert.doesNotMatch(use, /before-revision/);
  assert.doesNotMatch(replay('masked'), /^L\d+ /m);
});

test('分别核对旧目标和两个引用方段落，不把相同的行号当成对应依据', () => {
  const { target, fromUse } = JSON.parse(replay('index'));
  assert.deepEqual(target.map((row: { line: number; sameHeading: boolean; shared: string[] }) =>
    [row.line, row.sameHeading, row.shared.length]),
  [[19, false, 1], [27, true, 2], [29, true, 0], [31, true, 3], [33, true, 0]]);
  assert.deepEqual(fromUse[0].candidates.map((r: { line: number }) => r.line), [31, 51]);
  assert.deepEqual(fromUse[1].candidates.map((r: { line: number }) => r.line), [23, 31]);
  assert.ok(replay('follow').includes('即使还没辨清分歧所在'));
});
