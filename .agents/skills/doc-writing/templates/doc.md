# Template: doc

Use for standing repository documents (`docs/premises.md`, `docs/design.md`, `docs/spec.md`, `docs/glossary.md`) and the external reference index (`reference/index.md`). Check [docs/AGENTS.md](../../../../docs/AGENTS.md) for the singleton document's exact scope before editing.

## Frontmatter

```yaml
---
kind: doc
lang: zh
description: "一到两句具体说明：本页覆盖范围与读者何时打开本页。"
---
```

## Skeleton

```markdown
# <文档标题>

<一至两句定位导语：说明本页主归属职责与边界；单例文档遵循 docs/AGENTS.md 中的定位。>

## <节标题> <a id="section-slug"></a>

<正文按一段一物理行撰写。需跨文档引用的标题一律附纯英文显式锚点。>
```

## Rules

- Keep frontmatter keys in exact order (`kind`, `lang`, `description`), one physical line per key.
- Every linkable section heading carries a lowercase English `<a id="slug"></a>` anchor.
- Standing docs state present-day truth only; do not embed unapproved proposals or historical phase narration.
- For `docs/premises.md`, follow [theory-writing](../../theory-writing/SKILL.md); for all other `doc` files, follow [prose-standard](../../prose-standard/SKILL.md).
