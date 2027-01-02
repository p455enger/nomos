import assert from 'node:assert/strict';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkRepositoryDocs, findHardWrappedLines, parseFrontmatter, validateFormalDoc } from './check-docs.ts';

const REPO_ROOT = fileURLToPath(new URL('../', import.meta.url));
const TEMPLATE_DIR = join(REPO_ROOT, '.agents/skills/doc-writing/templates');

test('全仓现行文档通过元数据、模板、单物理行、相对链接与英文锚点门控', () => {
  assert.deepEqual(checkRepositoryDocs(REPO_ROOT), []);
});

test('YAML 校验拦截多行折行标量与流式集合', () => {
  const multiLine = '---\nkind: doc\nlang: zh\ndescription: |\n  wrapped\n---\n# Title\n';
  assert.equal(parseFrontmatter(multiLine).ok, false);

  const flow = '---\nkind: doc\nlang: zh\ndescription: [a, b]\n---\n# Title\n';
  assert.equal(parseFrontmatter(flow).ok, false);
});

test('note 校验拦截目录与 status 不一致、缺少 class 或缺少替代方案章节', () => {
  const mismatchedStatus = [
    '---',
    'kind: note',
    'lang: zh',
    'status: implemented',
    'class: ""',
    'description: "示例"',
    '---',
    '# 示例',
    '',
    '## 考虑过的替代方案 <a id="alternatives"></a>',
  ].join('\n');
  const mismatchErrors = validateFormalDoc('.agents/notes/proposed/2027-01-02-sample.md', mismatchedStatus, TEMPLATE_DIR);
  assert.ok(mismatchErrors.some(err => err.includes('不一致')));

  const missingAlternatives = [
    '---',
    'kind: note',
    'lang: zh',
    'status: rejected',
    'class: ""',
    'reason: "已被更好方案替代"',
    'description: "示例"',
    '---',
    '# 示例',
  ].join('\n');
  const altErrors = validateFormalDoc('.agents/notes/rejected/2027-01-02-sample.md', missingAlternatives, TEMPLATE_DIR);
  assert.ok(altErrors.some(err => err.includes('考虑过的替代方案')));
});

test('段落硬折行检查放行代码块、表格与列表，拦截跨行正文段落', () => {
  const sample = [
    '---',
    'kind: doc',
    'lang: zh',
    'description: "单行描述"',
    '---',
    '# 标题',
    '',
    '单物理行段落正常通过。',
    '',
    '第一行正文',
    '被硬折到第二行。',
    '',
    '```ts',
    'const a = 1;',
    'const b = 2;',
    '```',
  ].join('\n');
  assert.deepEqual(findHardWrappedLines(sample), [11]);
});
