---
name: prose-standard
description: Use when drafting, reviewing, trimming, or restoring non-theory Markdown docs, TypeScript JSDoc, code and test comments, and CLI diagnostics in nomos. Owns complete proposition preservation, language split, and core prose formatting. Use theory-writing for conceptual grounding and doc-writing for placement, templates, and repository validation.
---

# nomos Prose Standard

Write enough to preserve the complete contract, then remove restatement and decoration. This skill governs non-theory documentation, source comments, and CLI diagnostics. Use [theory-writing](../theory-writing/SKILL.md) for theoretical grounding prose and [doc-writing](../doc-writing/SKILL.md) for document ownership, templates, and repository gates.

## Scope and write authority

- Require an explicit scope. Review and audit tasks report findings without editing; apply edits only when explicitly requested.
- Never restyle archived Git baselines or read-only test fixtures.

## Complete proposition preservation

Editing is two-way: add, restore, trim, or restructure so the passage states the exact contract. Shorter text alone is not an improvement. Before editing any passage, identify and preserve every relevant clause:

- **Actor and action:** name who acts; avoid vague passives that hide responsibility.
- **Condition, timing, and ordering:** keep preconditions, triggers, and execution sequence intact.
- **Modality and exceptions:** never weaken or strengthen `must`, `may`, or `never` (必须 / 允许 / 禁止), and never drop negative guarantees or exceptions.
- **Ownership, side effects, and failure modes:** keep state ownership, observable effects, and failure behavior explicit.

Remove filler adjectives, repetition, and obvious truisms only when every factual clause survives. Explain a mechanism once at its authoritative owner; elsewhere keep only the local contract needed at the point of use and link the owner.

## Language split and formatting rules

- **Language split:**
  - Repository Markdown prose, CLI diagnostics, and Chinese test titles use Simplified Chinese (`zh`; bilingual interface rules live in [doc-writing](../doc-writing/SKILL.md)).
  - Code identifiers, explicit anchors, protocol enum values, TypeScript JSDoc, and internal code/test comments use English (`en`).
- **Present-state direct prose:** state current contracts directly; remove transitional drafting labels or stale stage tags.
- **Stable terminology:** reuse one term per concept; follow `docs/glossary.md` definitions once populated.
- **Restrained emphasis:** reserve bold for behavior-changing clauses or key comparisons; avoid decorative emphasis.
- **Mixed CJK/Latin typography (Chinese surfaces):** place one half-width space between Chinese text and Latin words or digits; use full-width Chinese punctuation in prose while keeping inline code and verbatim English quotes untouched.

## Required coverage by surface

Add prose only when code, types, or structure cannot express the contract; delete obvious control-flow restatement.

- **Public JSDoc (English):** document caller-visible return distinctions, throws or rejections, side effects, ownership, and timing constraints.
- **Internal code comments (English):** explain non-local invariants, ordering constraints, surprising failure modes, or why a seemingly simpler change is unsafe.
- **Test comments (English):** explain only non-obvious test design—why a fixture, boundary simulation, or indirect assertion is necessary.
- **CLI diagnostics (Chinese):** name the failing subject or path, the violated rule, and the non-obvious fix.
- **Design and spec prose (Chinese):** state rules, gate or failure boundaries, and minimal examples directly without essay-style windup.
