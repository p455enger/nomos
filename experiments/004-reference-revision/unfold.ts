import { readFileSync } from 'node:fs';
import { findCitation } from './split.ts';
import { readSnapshot } from './locate.ts';

export type Step = 'source' | 'sentence' | 'local' | 'neighbors' | 'reasons' | 'later';

export function loadReadings() {
  return JSON.parse(readFileSync(
    new URL('../../records/2026-12-21/unfold-readings.json', import.meta.url), 'utf8'
  )) as {
    history: { original: string; revision: string; supplement: string; uuid: string };
    readers: Array<{ order: Step[] } & Record<Step, string>>;
  };
}

// 一次只返回新补给的文字。两篇初稿和后稿都由 readSnapshot 校验。
export function unfold(step: string): string {
  if (step === 'source') {
    const old = readSnapshot('draft', 'docs/premises.md').split('\n');
    const later = readSnapshot('previous', 'docs/premises.md').split('\n');
    const { target } = findCitation(readSnapshot('draft'));
    return ['初稿《理论前提》所引段落', old[target - 1], '后稿《理论前提》同节', ...later.slice(24, 33)]
      .filter(Boolean).join('\n\n');
  }
  if (step === 'later') {
    return readSnapshot('previous').split('\n')[30]!;
  }
  if (step === 'reasons') {
    const record = readFileSync(new URL('../../records/2026-12-19/convergence.md', import.meta.url), 'utf8');
    return record.split(/\r?\n/).slice(58, 63).join('\n') + '\n\n' + loadReadings().history.supplement;
  }
  const draft = readSnapshot('draft');
  const lines = draft.split('\n');
  const at = findCitation(draft).use - 1;
  const sentences = lines[at]!.match(/[^。？！]+[。？！]/gu);
  if (sentences?.length !== 3 || !sentences[1]!.includes('[有限确定性]')) {
    throw new Error('引用所在段与核对版本不符');
  }
  switch (step) {
    case 'sentence': return sentences[1]!;
    case 'local': return '同段前一句　' + sentences[0] + '\n同段后一句　' + sentences[2];
    case 'neighbors': return [lines[at - 2], lines[at + 2], lines[at + 4]].join('\n\n');
    default: throw new Error('请选择 source、sentence、local、neighbors、reasons 或 later');
  }
}

if (import.meta.main) console.log(unfold(process.argv[2] ?? 'source'));
