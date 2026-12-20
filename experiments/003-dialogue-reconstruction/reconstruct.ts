import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

const source = new URL('../../cases/001-top-down-bottom-up/materials/dialogue.json', import.meta.url);
const digest = '01cfcf1966fa4bb8ac3d1a7bda533d60a17697b139b585bda72a6cf52d097a73';

type Snapshot = {
  exportType: string;
  dialogue: { role: string; id: string; content: string }[];
  canvas: { index: number; type: string; source: string; content: string }[];
};

export function readSource(bytes = readFileSync(source)): Snapshot {
  if (createHash('sha256').update(bytes).digest('hex') !== digest) {
    throw new Error('案例 001 原件校验失败，请核对文件版本及换行符。');
  }
  return JSON.parse(bytes.toString('utf8'));
}

export function reconstruct({ exportType, dialogue, canvas }: Snapshot) {
  if (exportType !== 'combined' || dialogue.length !== 20 || canvas.length !== 10) {
    throw new Error('导出类型或条数与案例 001 不符。');
  }

  return canvas.map((reply, i) => {
    const round = i + 1;
    const user = dialogue[2 * i];
    const assistant = dialogue[2 * i + 1];
    if (user?.role !== 'user' || assistant?.role !== 'assistant' ||
        reply.index !== round || reply.type !== 'text' || reply.source !== 'response') {
      throw new Error(`第 ${round} 轮角色或次序异常。`);
    }

    // 同一段提问预览既跟在回答之后，又出现在完整提问之前。
    const prefix = 'Gemini said ' + reply.content;
    if (!reply.content || !assistant.content.startsWith(prefix)) {
      throw new Error(`第 ${round} 轮的两份回答不一致。`);
    }
    const preview = assistant.content.slice(prefix.length);
    const marker = 'You said ';
    const labelEnd = user.content.indexOf(marker);
    const prompts = user.content.slice(labelEnd + marker.length);
    if (labelEnd < 0 || !preview || !prompts.startsWith(preview)) {
      throw new Error(`第 ${round} 轮无法核对预览。`);
    }

    const question = prompts.slice(preview.length);
    // 第七轮预览折行且有省略号。只对照前缀，不改动正文。
    const partial = preview !== question;
    if (partial && !(preview.endsWith('…') && question.startsWith(preview.slice(0, -1).replaceAll('\n', '')))) {
      throw new Error(`第 ${round} 轮预览与提问不匹配。`);
    }
    return {
      round, user: question, assistant: reply.content,
      user_id: user.id, assistant_id: assistant.id, canvas_index: reply.index,
      preview: partial ? 'partial' : 'full',
      attachment_label: user.content.slice(0, labelEnd),
    };
  });
}

type Turns = ReturnType<typeof reconstruct>;

export function render(turns: Turns): string {
  return turns.map(t => `第 ${t.round} 轮\n研究者\n${t.user}\n\n模型\n${t.assistant}`).join('\n\n');
}

export function report(doc: Snapshot, turns: Turns) {
  const terms = ['又或是没有', '参考原则', '如何评估', '研究方法', '工程方法'];
  const hits = (term: string, text: (t: Turns[number]) => string) =>
    turns.filter(t => text(t).includes(term)).map(t => t.round);
  const images = turns.flatMap(t => t.assistant.match(/\{[A-F0-9-]+\}\.png/g) ?? []);
  return {
    sha256: digest,
    rounds: turns.length,
    partial_previews: turns.filter(t => t.preview === 'partial').map(t => t.round),
    image_names_only: [...new Set(images)].sort(),
    attachment_labels_only: turns.map(t => t.attachment_label).filter(Boolean),
    matches: Object.fromEntries(terms.map(term => [term, {
      user: hits(term, t => t.user),
      raw_assistant: hits(term, t => doc.dialogue[2 * t.round - 1]!.content),
      assistant: hits(term, t => t.assistant),
    }])),
  };
}

if (import.meta.main) {
  const { values } = parseArgs({ options: {
    format: { type: 'string', default: 'check' },
    through: { type: 'string' },
    round: { type: 'string' },
  } });
  if (values.round !== undefined && values.through !== undefined) {
    throw new Error('--round 与 --through 只能选一个。');
  }
  const value = values.round ?? values.through ?? '10';
  if (!/^([1-9]|10)$/.test(value)) throw new Error('轮次须为 1 到 10 的整数。');
  const n = Number(value);
  const doc = readSource();
  const turns = reconstruct(doc).slice(values.round ? n - 1 : 0, n);
  switch (values.format) {
    case 'text': console.log(render(turns)); break;
    case 'json': console.log(JSON.stringify(turns, null, 2)); break;
    case 'check': console.log(JSON.stringify(report(doc, turns), null, 2)); break;
    default: throw new Error('格式须为 check、text 或 json。');
  }
}
