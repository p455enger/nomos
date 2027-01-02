# Template: reference

Use for single-object empirical mechanism notes under `reference/<slug>.md` (excluding `reference/index.md`, which uses `kind: doc`).

## Frontmatter

```yaml
---
kind: reference
lang: zh
verified_at: "YYYY-MM-DD"
description: "一到两句具体说明：调研对象的核心机制、核验版本范围与适用对照问题。"
---
```

## Skeleton

```markdown
# <参考对象规范名称>

- **考察版本与范围**：<具体版本号、提交哈希、实读文档与本机实测条件；外链统一见 [参考索引](index.md)。>
- **未覆盖范围**：<未运行、未配置或未核验的能力，禁止推断。>

## 核心机制 <a id="mechanisms"></a>

<按对象自身结构陈述经核验的机制与实测观察，标明依据路径或命令。>

## 关键边界与局限 <a id="limits"></a>

<已确认的限制、文档与实测差异或不支持的场景。>

## 对 nomos 的启示与分岔 <a id="implications"></a>

<区分可观察事实、工程推论与 nomos 架构的分岔点。>

## 待验证线索 <a id="open-checks"></a>

<后续仍需补测的具体问题与条件。>
```

## Rules

- Separate verified facts, empirical runs, and unverified scope explicitly.
- Keep canonical external URLs in `reference/index.md` instead of duplicating link catalogs across notes.
- Strip temporary stage narratives; every remaining internal link must resolve in the current working tree.
