---
name: doc-writing
description: Use when creating, restructuring, migrating, or auditing repository Markdown documents in nomos. Owns single-owner placement, strict 1:1 YAML kind-to-template mapping, executed fact-checking, plain CommonMark hygiene, and the bilingual physical-line-alignment interface. Use prose-standard for non-theory prose/code and theory-writing for theoretical grounding.
---

# nomos Documentation Standard

Every durable fact has one authoritative owner; every other page links to that owner with plain relative Markdown URLs. Never dogfood unverified nomos V1 product syntax (`source:`, `session:`, `@rev`, or Callout decision blocks) in repository documentation before the tool is verified and adopted.

## Single-owner placement

Read [docs/AGENTS.md](../../../docs/AGENTS.md) for subtree ownership boundaries and [.agents/notes/README.md](../../notes/README.md) for note lifecycle rules before creating or moving files. Keep `docs/` clean for public-facing standing documentation (direct static-site rendering); isolate internal proposals, implementation rationale, and rejected directions in `.agents/notes/{proposed,implemented,rejected}/`.

## YAML metadata and 1:1 kind templates

Every formal document under `docs/`, `.agents/notes/{proposed,implemented,rejected}/`, `reference/`, and `experiments/` starts with block-style YAML frontmatter using fixed key order and **one physical line per field** (no flow `{}` syntax, no wrapped multi-line scalars). Operational entry files (`AGENTS.md`, `docs/AGENTS.md`, `experiments/AGENTS.md`, `.agents/notes/README.md`, `handoff.md`, `README.md`, `src/README.md`) omit YAML frontmatter.

Required base fields on every formal document: `kind`, `lang` (currently `zh`), and `description` (one or two concrete retrieval sentences stating scope and when to open the page; no hype).

Every `kind` maps 1:1 to one template in [`templates/`](templates/). **Open the matching template before writing and follow its skeleton and required sections:**

| `kind` | Allowed paths | Template | Extra YAML fields |
| --- | --- | --- | --- |
| `doc` | `docs/{premises,design,spec,glossary}.md`, `reference/index.md` | [templates/doc.md](templates/doc.md) | None |
| `note` | `.agents/notes/{proposed,implemented,rejected}/YYYY-MM-DD-<slug>.md` | [templates/note.md](templates/note.md) | `status` (must match folder), `class: ""` (reserved, currently empty), `reason` (single line, required when `status: rejected`) |
| `reference` | `reference/<slug>.md` (empirical notes) | [templates/reference.md](templates/reference.md) | `verified_at` (`YYYY-MM-DD`) |
| `experiment` | `experiments/NN-<slug>/README.md` | [templates/experiment.md](templates/experiment.md) | None |

Add a new `kind` only together with a dedicated template file, an explicit path rule, and a matching check in `scripts/check-docs.ts`.

## Hard formatting and bilingual alignment interface

1. **One physical line per paragraph:** never hard-wrap prose paragraphs across multiple lines; code blocks, tables, and list items keep their normal line structure. This keeps Git merges clean and prepares 1:1 physical line alignment for future bilingual pairs.
2. **Pure English structural identifiers:** all file names, directory names, YAML keys, enum tokens, and explicit anchors (`<a id="english-slug"></a>`) use ASCII lowercase kebab-case English so future English and Chinese siblings share identical fragment targets.
3. **No locale directories:** never create `docs/zh/` or `docs/en/`. When bilingual mode activates later, migrate in-place to sibling triplets (`foo.md`, `foo.zh.md`, section-keyed `foo.i18n.yaml`), reserve one language-switcher line immediately below H1, and match physical line counts 1:1.
4. **Plain relative links:** use relative paths with explicit anchors for internal targets; forbid leading `/` paths and source line-number links in standing docs; cite Git history via tags or short hashes in prose.
5. **No mandatory boilerplate chrome:** do not force universal Table of Contents, `-----` dividers, or empty `Dev Note` blocks unless a specific page genuinely benefits from navigation.

## Fact-checking and validation

- **Execute before claiming:** verify every command, path, output, default value, or external behavior against the live workspace or primary source; state unverified scope explicitly and never infer from memory.
- **Note lifecycle discipline:** every `note` must include `## 考虑过的替代方案` (alternatives considered). Moving a note from `proposed/` to `implemented/` requires rewriting its body to present tense and updating all inbound links in the same change.
- **Validation gate:** run `npm run check` after every documentation edit to verify links, explicit anchors, YAML metadata, `kind` template contracts, note directory/status parity, and single-line prose paragraphs.
