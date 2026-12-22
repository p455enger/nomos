import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { readSnapshot } from './locate.ts';
import { renderPage } from './reading.ts';
import { findCitation } from './split.ts';
import { loadReadings, unfold } from './unfold.ts';

test('单句和前后句可以恢复初稿的引用段，邻段不会带出该段', () => {
  const draft = readSnapshot('draft');
  const { use } = findCitation(draft);
  const [before, after] = unfold('local').split('\n');
  const restored = before!.split('　')[1]! + unfold('sentence') + after!.split('　')[1]!;
  assert.equal(restored, draft.split('\n')[use - 1]);
  assert.doesNotMatch(unfold('sentence'), /量器|分别|并存/);
  assert.doesNotMatch(unfold('neighbors'), /分岔|读不准|有限确定性|才会导致不同的结论/);
  assert.match(unfold('neighbors'), /交给智能体/);
  assert.doesNotMatch(readSnapshot('previous'), /在这里提出一个建设问题|premises\.md#L31/);
});

test('保留两个补读次序及六批实际输出，换例短引可回查到原话', () => {
  const { history, readers } = loadReadings();
  assert.deepEqual(readers.map(r => r.order.slice(2, 4)), [['local', 'neighbors'], ['neighbors', 'local']]);
  const hashes = {
    source: '8193ed81d61b86fd', sentence: 'f6936386810621d0', local: 'aed229859aaa9b2f',
    neighbors: '3454b4448275caca', reasons: 'a0eb08e66d975be7', later: '6a42c0ae78435362',
  };
  for (const r of readers) {
    assert.deepEqual([...r.order].sort(), Object.keys(hashes).sort());
    for (const step of r.order) assert.ok(r[step].trim());
  }
  for (const [step, hash] of Object.entries(hashes)) {
    assert.equal(createHash('sha256').update(unfold(step) + '\n').digest('hex').slice(0, 16), hash);
  }
  const quotes = Array.from(history.supplement.matchAll(/“([^”]+)”/g), m => m[1]!);
  assert.equal(quotes.length, 2);
  assert.ok(history.original.includes(quotes[0]!));
  assert.equal(history.revision, quotes[1]);
});

test('对读页可从记录离线重建，三组对读和六次补读都能展开', () => {
  const page = readFileSync(new URL('../../records/2026-12-21/reading.html', import.meta.url), 'utf8');
  const rendered = renderPage().replaceAll('\r\n', '\n');
  assert.equal(page.replaceAll('\r\n', '\n'), rendered + '\n');
  assert.equal(rendered.match(/<details class="pair /g)?.length, 3);
  assert.equal(rendered.match(/<input type="radio"/g)?.length, 6);
  assert.equal(rendered.match(/<article>/g)?.length, 12);
  assert.doesNotMatch(rendered, /<script|<iframe|<link |<img |undefined/);
});
