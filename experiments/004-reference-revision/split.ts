import { locate, readSnapshot } from './locate.ts';

// 重放固定快照中的引用。各步只向读者返回当时提供的材料。
const citation = /\[有限确定性\]\(premises\.md#L(\d+)\)/;
const oldPremises = 'first-convergence.zip / docs/premises.md';
const oldTensions = 'first-convergence.zip / docs/tensions.md';
const newPremises = 'before-revision.zip / docs/premises.md';
const newTensions = 'before-revision.zip / docs/tensions.md';

function numbered(lines: string[], numbers: number[]) {
  return numbers.map(n => {
    const text = lines[n - 1];
    if (!text?.trim()) throw new Error(`无正文 L${n}`);
    return `L${n} ${text}`;
  }).join('\n');
}

export function findCitation(text: string) {
  const hits = [...text.matchAll(new RegExp(citation, 'g'))];
  if (hits.length !== 1) throw new Error(`初稿中找到 ${hits.length} 个目标链接`);
  const hit = hits[0]!;
  return { use: text.slice(0, hit.index).split('\n').length, target: Number(hit[1]) };
}

export function replay(stage: string): string {
  if (stage === 'masked') {
    // 保留旧链接本身，隐去材料各段之前的行号。
    return ['use', 'target', 'follow'].map(replay).join('\n').replace(/^L\d+ /gm, '');
  }
  const draft = readSnapshot('draft');
  const { use, target } = findCitation(draft);
  const caller = draft.split('\n');
  // 两篇初稿每个正文段或标题之间都有一个空行。
  if (stage === 'use') {
    return [oldTensions, numbered(caller, [use - 4, use - 2, use, use + 2])].join('\n') + '\n';
  }
  const old = readSnapshot('draft', 'docs/premises.md');
  const before = old.split('\n');
  if (stage === 'follow') {
    // 这一步重放主会话实际补给的段落。index 可独立核对两个旧段各自的候选。
    return [
      newTensions, numbered(readSnapshot('previous').split('\n'), [31]),
      oldPremises, numbered(before, [target + 2, target + 4]),
    ].join('\n') + '\n';
  }
  if (stage !== 'target' && stage !== 'index') throw new Error('请选择 target、use、follow、masked 或 index');
  const updated = readSnapshot('previous', 'docs/premises.md');
  const source = before[target - 1];
  if (!source?.trim()) throw new Error('旧链接没有指到正文');
  const result = locate(old, updated, source, 4, true);
  if (stage === 'target') {
    const heading = result.source.heading;
    const lines = result.candidates.filter(c => c.sameHeading).map(c => c.line);
    if (!heading || !lines.length) throw new Error('找不到同名小节');
    return [
      oldPremises, '## ' + heading, numbered(before, [target]),
      newPremises, '## ' + heading, numbered(updated.split('\n'), lines),
    ].join('\n') + '\n';
  }
  // 另查引用所在段及下一段各自在后稿留下的字串，不把候选交集当作作者意图。
  const later = readSnapshot('previous');
  const fromUse = [use, use + 2].map(n => ({
    line: n, candidates: locate(draft, later, caller[n - 1]!, 4).candidates,
  }));
  return JSON.stringify({ target: result.candidates, fromUse }, null, 2) + '\n';
}

if (import.meta.main) process.stdout.write(replay(process.argv[2] ?? 'target'));
