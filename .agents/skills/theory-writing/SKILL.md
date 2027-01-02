---
name: theory-writing
description: Use when drafting, revising, or reviewing theoretical and conceptual grounding prose (such as docs/premises.md) in nomos. Owns problem-domain anchoring, abstraction-level boundaries, conceptual stability, and epistemic status clarity. Do not load during open-ended exploration before concepts stabilize; use doc-writing for placement and mechanical formatting, and prose-standard for engineering contracts and code.
---

# nomos Theory Writing Standard

This skill governs conceptual and epistemological grounding prose. Theoretical writing aims for complete, self-contained argumentation rather than compressed engineering checklists, while holding strict abstraction and epistemic boundaries.

## Core argumentation rules

1. **Stay anchored to the problem domain:** keep every section tied to the core epistemological problem rather than drifting into a product feature overview.
2. **Hold abstraction-level boundaries:** establish general determinations and tensions of inquiry and external structures only. Never smuggle unverified engineering choices, concrete file formats, syntax bindings, or prototype compromises into theoretical premises; those belong in `docs/design.md` and `docs/spec.md`.
3. **Keep illustrations structural:** historical or formal examples (such as textual collation, formal proof, or conceptual history) clarify conceptual distinctions and limits; do not couple theoretical premises to archived local cases or temporary experiment IDs.
4. **Separate four epistemic states:** distinguish clearly between (a) established definitions and premises, (b) constraints derived from them, (c) counterexamples, limits, and failure conditions, and (d) open questions awaiting practice. Never state a working hypothesis as an established theorem.
5. **Preserve conceptual boundaries:** keep core concepts consistent in scope and internal relations across sections; register cross-document canonical terms in `docs/glossary.md` as one-way index entries once settled.

## Formatting and revision discipline

- **Mechanical compatibility:** follow [doc-writing](../doc-writing/SKILL.md) for Simplified Chinese prose, one physical line per paragraph, pure English explicit anchors (`<a id="section-id"></a>`), and mixed CJK/Latin typography so future bilingual alignment works without reflow.
- **Standalone readability:** write for an independent reader at repository HEAD with no reliance on unrecorded chats or archived directories.
- **Direct positive progression:** state the positive thesis before examining limits and counterexamples; advance one conceptual step per paragraph and avoid slogan summaries.
- **Revision threshold:** resolve concrete engineering trade-offs in experiments first; revise theoretical premises only when practice demonstrates a missing distinction or invalidates a prior premise, and keep downstream derivations consistent.
