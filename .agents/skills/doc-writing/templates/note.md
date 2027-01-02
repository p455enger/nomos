# Template: note

Use for `.agents/notes/{proposed,implemented,rejected}/YYYY-MM-DD-<slug>.md`. Captures proposals, implemented design/process rationale, and rejected directions outside the public `docs/` tree.

## Frontmatter

```yaml
---
kind: note
lang: zh
status: proposed
class: ""
description: "一到两句具体说明：本笔记讨论的问题、结论边界与何时查阅。"
---
```

When `status: rejected`, add a single-line `reason` immediately after `class`:

```yaml
---
kind: note
lang: zh
status: rejected
class: ""
reason: "一句话说明否决原因。"
description: "一到两句具体说明：被否决方案针对的问题与何时回查。"
---
```

## Skeleton (`proposed/`)

```markdown
# <笔记标题>

## 问题 <a id="problem"></a>

<脱离具体方案独立成立的问题陈述与背景约束。>

## 提议 <a id="proposal"></a>

<拟议改动或方向；可在其下按需加入自定义技术/规划小节。>

## 考虑过的替代方案 <a id="alternatives"></a>

- **<替代方案一>**：<为何落选及其取舍。>

## 验收与演进条件 <a id="acceptance"></a>

<可观察的完成判据或演进触发条件。>

## 风险与局限 <a id="risks"></a>

<已知风险、主动放弃的能力及验证边界。>
```

## Skeleton (`implemented/`)

Rewrite `## 提议` into present-tense `## 决定 <a id="decision"></a>` and fold `## 验收与演进条件` / `## 风险与局限` into `## 后果与验证 <a id="consequences"></a>`. Keep `## 问题` and `## 考虑过的替代方案`.

## Skeleton (`rejected/`)

Freeze the `proposed/` body as-is and record the one-line verdict in frontmatter `reason`.

## Rules

- `status` must match the parent folder (`proposed`, `implemented`, or `rejected`).
- Always keep `class: ""` (reserved for future classification; leave empty until a taxonomy is established).
- `## 考虑过的替代方案` is mandatory in every lifecycle state to prevent re-litigation.
- Update inbound links atomically whenever moving a note between lifecycle folders.
