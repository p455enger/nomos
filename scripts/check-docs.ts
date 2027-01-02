// Repository documentation gate enforcing doc-writing contracts:
// 1. Fixed-order single-line YAML frontmatter and 1:1 kind-to-template mapping.
// 2. Lifecycle parity for .agents/notes/{proposed,implemented,rejected}/.
// 3. One physical line per prose paragraph (bilingual alignment prerequisite).
// 4. Plain relative Markdown links and lowercase English fragment anchors.
// 5. Glossary H3 anchor format (allows empty skeleton while pre-MVP).

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { frontmatterEnd, lines, sections } from './sections.ts';

export type FrontmatterResult =
  | { ok: true; fields: Map<string, string>; keys: string[] }
  | { ok: false; error: string };

const REPO_ROOT = fileURLToPath(new URL('../', import.meta.url));
const VALID_KINDS = ['doc', 'note', 'reference', 'experiment'] as const;
const EXEMPT_OPERATIONAL_DOCS = new Set([
  'AGENTS.md',
  'README.md',
  'handoff.md',
  'docs/AGENTS.md',
  'experiments/AGENTS.md',
  'src/README.md',
  '.agents/notes/README.md',
]);

const ENGLISH_ANCHOR_RE = /^[a-z0-9][a-z0-9-]*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const NOTE_PATH_RE = /^\.agents\/notes\/(proposed|implemented|rejected)\/\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$/;
const EXPERIMENT_PATH_RE = /^experiments\/\d{2}-[a-z0-9-]+\/README\.md$/;
const DOC_ALLOWED_PATHS = new Set([
  'docs/premises.md',
  'docs/design.md',
  'docs/spec.md',
  'docs/glossary.md',
  'reference/index.md',
]);

function toPosix(p: string): string {
  return p.replaceAll('\\', '/');
}

function unquote(raw: string): string {
  const trimmed = raw.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

/** Parse strict single-line block YAML frontmatter; rejects flow syntax and wrapped multi-line scalars. */
export function parseFrontmatter(source: string): FrontmatterResult {
  const rows = lines(source);
  if (rows[0] !== '---') return { ok: false, error: '缺少起始 YAML Frontmatter（---）' };
  const end = frontmatterEnd(rows);
  if (end === 0) return { ok: false, error: 'YAML Frontmatter 缺少闭合分隔线（---）' };

  const fields = new Map<string, string>();
  const keys: string[] = [];
  for (let i = 1; i < end - 1; i++) {
    const row = rows[i]!;
    if (!row.trim()) return { ok: false, error: `YAML 第 ${i + 1} 行不允许空行` };
    if (/^\s/.test(row)) return { ok: false, error: `YAML 第 ${i + 1} 行存在缩进续行，须保持每字段单物理行` };
    const match = /^([a-z_][a-z0-9_-]*):(.*)$/.exec(row);
    if (!match) return { ok: false, error: `YAML 第 ${i + 1} 行不是合法的 key: value 块式声明` };
    const key = match[1]!;
    const rawVal = match[2]!.trim();
    if (rawVal === '|' || rawVal === '>' || rawVal === '|-' || rawVal === '>-') {
      return { ok: false, error: `YAML 字段 ${key} 禁止使用多行折行标量，请改为单物理行值` };
    }
    if ((rawVal.startsWith('{') && rawVal.endsWith('}')) || (rawVal.startsWith('[') && rawVal.endsWith(']'))) {
      return { ok: false, error: `YAML 字段 ${key} 禁止使用流式集合语法` };
    }
    if (fields.has(key)) return { ok: false, error: `YAML 字段重复：${key}` };
    fields.set(key, unquote(rawVal));
    keys.push(key);
  }
  return { ok: true, fields, keys };
}

/** Detect prose paragraphs hard-wrapped across multiple consecutive physical lines. */
export function findHardWrappedLines(source: string): number[] {
  const rows = lines(source);
  const start = frontmatterEnd(rows);
  const violations: number[] = [];
  let fence = '';
  let inProse = false;

  const isStructural = (row: string): boolean => {
    const trimmed = row.trim();
    if (!trimmed) return true;
    if (/^ {2,}/.test(row)) return true;
    if (/^#{1,6}[ \t]/.test(trimmed)) return true;
    if (/^>/.test(trimmed)) return true;
    if (/^\|/.test(trimmed)) return true;
    if (/^[-*+][ \t]/.test(trimmed) || /^\d+\.[ \t]/.test(trimmed)) return true;
    if (/^([-*_])(?:\s*\1){2,}$/.test(trimmed)) return true;
    if (/^<\/?[a-zA-Z]/.test(trimmed)) return true;
    return false;
  };

  for (let i = start; i < rows.length; i++) {
    const row = rows[i]!;
    if (fence) {
      const close = /^ {0,3}(`+|~+)\s*$/.exec(row)?.[1];
      if (close && close[0] === fence[0] && close.length >= fence.length) fence = '';
      inProse = false;
      continue;
    }
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(row)?.[1];
    if (marker) {
      fence = marker;
      inProse = false;
      continue;
    }
    if (isStructural(row)) {
      inProse = false;
      continue;
    }
    if (inProse) {
      violations.push(i + 1);
    }
    inProse = true;
  }
  return violations;
}

/** Validate frontmatter and structural requirements for a formal repository document. */
export function validateFormalDoc(relPath: string, source: string, templateDir: string): string[] {
  const errors: string[] = [];
  const parsed = parseFrontmatter(source);
  if (!parsed.ok) {
    errors.push(`${relPath}: ${parsed.error}`);
    return errors;
  }
  const { fields, keys } = parsed;
  const kind = fields.get('kind') ?? '';
  if (!(VALID_KINDS as readonly string[]).includes(kind)) {
    errors.push(`${relPath}: 非法 kind "${kind}"，允许值为 ${VALID_KINDS.join(' / ')}`);
    return errors;
  }
  if (!existsSync(join(templateDir, `${kind}.md`))) {
    errors.push(`${relPath}: kind "${kind}" 缺少对应模板 ${toPosix(join(templateDir, `${kind}.md`))}`);
  }
  const lang = fields.get('lang') ?? '';
  if (lang !== 'zh' && lang !== 'en') {
    errors.push(`${relPath}: lang 须为 zh 或 en，当前为 "${lang}"`);
  }
  if (!(fields.get('description') ?? '').trim()) {
    errors.push(`${relPath}: description 不能为空`);
  }

  const checkKeyOrder = (expected: readonly string[]) => {
    if (keys.length !== expected.length || keys.some((k, idx) => k !== expected[idx])) {
      errors.push(`${relPath}: YAML 键序须为 [${expected.join(', ')}]，当前为 [${keys.join(', ')}]`);
    }
  };

  if (kind === 'doc') {
    checkKeyOrder(['kind', 'lang', 'description']);
    if (!DOC_ALLOWED_PATHS.has(relPath)) {
      errors.push(`${relPath}: kind=doc 不允许位于该路径`);
    }
  } else if (kind === 'note') {
    const match = NOTE_PATH_RE.exec(relPath);
    if (!match) {
      errors.push(`${relPath}: kind=note 路径须匹配 .agents/notes/{proposed,implemented,rejected}/YYYY-MM-DD-<slug>.md`);
    }
    const status = fields.get('status') ?? '';
    const folderStatus = match?.[1];
    if (!['proposed', 'implemented', 'rejected'].includes(status)) {
      errors.push(`${relPath}: note 的 status 须为 proposed / implemented / rejected`);
    } else if (folderStatus && status !== folderStatus) {
      errors.push(`${relPath}: YAML status="${status}" 与所在目录 "${folderStatus}/" 不一致`);
    }
    if (status === 'rejected') {
      checkKeyOrder(['kind', 'lang', 'status', 'class', 'reason', 'description']);
      if (!(fields.get('reason') ?? '').trim()) {
        errors.push(`${relPath}: rejected 笔记必须填写非空单行 reason`);
      }
    } else {
      checkKeyOrder(['kind', 'lang', 'status', 'class', 'description']);
    }
    const heads = sections(lines(source));
    if (!heads.some(h => h.level === 2 && h.title === '考虑过的替代方案')) {
      errors.push(`${relPath}: note 缺少必需章节 "## 考虑过的替代方案"`);
    }
  } else if (kind === 'reference') {
    checkKeyOrder(['kind', 'lang', 'verified_at', 'description']);
    if (!/^reference\/[a-z0-9-]+\.md$/.test(relPath) || relPath === 'reference/index.md') {
      errors.push(`${relPath}: kind=reference 仅用于 reference/<slug>.md 单对象笔记`);
    }
    const verifiedAt = fields.get('verified_at') ?? '';
    if (!DATE_RE.test(verifiedAt)) {
      errors.push(`${relPath}: verified_at 须为 YYYY-MM-DD 格式，当前为 "${verifiedAt}"`);
    }
  } else if (kind === 'experiment') {
    checkKeyOrder(['kind', 'lang', 'description']);
    if (!EXPERIMENT_PATH_RE.test(relPath)) {
      errors.push(`${relPath}: kind=experiment 路径须匹配 experiments/NN-<slug>/README.md`);
    }
    if (!source.includes('docs/spec.md')) {
      errors.push(`${relPath}: experiment 必须链接 docs/spec.md 中对应的规格锚点`);
    }
  }

  return errors;
}

/** Collect all maintained repository Markdown files, excluding node_modules and external skill junctions. */
export function discoverMarkdownFiles(root = REPO_ROOT): string[] {
  const files: string[] = [];
  for (const name of ['README.md', 'AGENTS.md', 'handoff.md']) {
    const abs = join(root, name);
    if (existsSync(abs)) files.push(abs);
  }
  const scanDirs = [
    'docs',
    'reference',
    'experiments',
    'src',
    '.agents/notes',
    '.agents/skills/doc-writing',
    '.agents/skills/prose-standard',
    '.agents/skills/theory-writing',
  ];
  for (const dirRel of scanDirs) {
    const dir = join(root, dirRel);
    if (!existsSync(dir)) continue;
    for (const entry of readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
      if (entry.endsWith('.md')) files.push(join(dir, entry));
    }
  }
  return files.sort();
}

/** Run the full documentation gate across `root` and return a list of human-readable errors. */
export function checkRepositoryDocs(root = REPO_ROOT): string[] {
  const errors: string[] = [];
  const templateDir = join(root, '.agents/skills/doc-writing/templates');

  // Verify 1:1 parity between VALID_KINDS and template files.
  if (existsSync(templateDir)) {
    const templateFiles = readdirSync(templateDir).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)).sort();
    const expectedKinds = [...VALID_KINDS].sort();
    if (JSON.stringify(templateFiles) !== JSON.stringify(expectedKinds)) {
      errors.push(`模板目录与受控 kind 不一致：模板=[${templateFiles.join(', ')}]，允许 kind=[${expectedKinds.join(', ')}]`);
    }
  } else {
    errors.push('缺少模板目录 .agents/skills/doc-writing/templates');
  }

  const files = discoverMarkdownFiles(root);
  const texts = new Map(files.map(file => [file, readFileSync(file, 'utf8')]));
  const headingMap = new Map([...texts].map(([file, text]) => [file, sections(lines(text))]));

  for (const [file, text] of texts) {
    const rel = toPosix(relative(root, file));
    const isSkillDoc = rel.startsWith('.agents/skills/');
    const isFormalDoc = !isSkillDoc && !EXEMPT_OPERATIONAL_DOCS.has(rel);

    if (isFormalDoc) {
      errors.push(...validateFormalDoc(rel, text, templateDir));
    }

    // One physical line per prose paragraph across all repo docs except skill templates with illustrative blocks.
    if (!rel.startsWith('.agents/skills/doc-writing/templates/')) {
      for (const lineNo of findHardWrappedLines(text)) {
        errors.push(`${rel}:${lineNo}: 检测到跨行硬折行段落，请合并为一段一物理行`);
      }
    }

    // Validate glossary H3 explicit English anchors when terms are present.
    if (rel === 'docs/glossary.md') {
      const rows = lines(text);
      const terms = headingMap.get(file)!.filter(h => h.level === 3);
      const seen = new Set<string>();
      for (const term of terms) {
        const row = rows[term.start]!;
        if (!/<a id="[a-z][a-z0-9-]*"><\/a>\s*$/.test(row)) {
          errors.push(`docs/glossary.md:${term.start + 1}: 术语条目缺少行末小写英文显式锚点 <a id="..."></a>`);
        }
        if (seen.has(term.key)) {
          errors.push(`docs/glossary.md:${term.start + 1}: 术语锚点重复 ${term.key}`);
        }
        seen.add(term.key);
      }
    }

    // Validate local Markdown links and pure-English fragment anchors outside fenced code and inline code.
    const prose = text.replace(/^```.*?^```[^\n]*/gms, '').replace(/`[^\n`]*`/g, '');
    for (const [rawLink, pathPart = '', fragment] of prose.matchAll(/\]\(([^)#\s]*)(?:#([^\s)]+))?\)/g)) {
      if (/^(?:[a-z]+:|\/\/)/i.test(pathPart)) continue;
      if (pathPart.includes('<') && pathPart.includes('>')) continue;
      const label = `${rel} → ${rawLink.slice(2, -1)}`;
      if (pathPart.startsWith('/')) {
        errors.push(`${label}: 禁止使用前导斜杠根路径，请改为相对路径`);
        continue;
      }
      const target = pathPart ? resolve(dirname(file), decodeURIComponent(pathPart)) : file;
      if (!existsSync(target)) {
        errors.push(`${label}: 目标路径不存在`);
        continue;
      }
      if (!fragment) continue;
      const key = decodeURIComponent(fragment);
      const range = /^L(\d+)(?:-L?(\d+))?$/.exec(key);
      if (range) {
        const rows = lines(texts.get(target) ?? readFileSync(target, 'utf8'));
        const startLine = Number(range[1]);
        const endLine = Number(range[2] ?? range[1]);
        if (endLine < startLine || !rows[startLine - 1]?.trim() || !rows[endLine - 1]?.trim()) {
          errors.push(`${label}: 所引行区间越界或为空行`);
        }
        continue;
      }
      if (!ENGLISH_ANCHOR_RE.test(key)) {
        errors.push(`${label}: 片段锚点 "${key}" 须使用小写英文 kebab-case 显式锚点`);
        continue;
      }
      const targetHeadings = headingMap.get(target);
      if (targetHeadings) {
        const count = targetHeadings.filter(h => h.key === key).length;
        if (count !== 1) {
          errors.push(`${label}: 锚点 #${key} 在目标文件中命中 ${count} 次（须唯一命中）`);
        }
      }
    }
  }

  return errors;
}

if (import.meta.main) {
  const errors = checkRepositoryDocs(REPO_ROOT);
  if (errors.length === 0) {
    console.log(`check-docs: 校验通过（${discoverMarkdownFiles(REPO_ROOT).length} 份文档全部符合规范）。`);
  } else {
    console.error(`check-docs: 发现 ${errors.length} 处文档规范错误：`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exitCode = 1;
  }
}
