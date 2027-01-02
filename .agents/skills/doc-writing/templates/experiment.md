# Template: experiment

Use for falsification experiment entry documents at `experiments/NN-<slug>/README.md`.

## Frontmatter

```yaml
---
kind: experiment
lang: zh
description: "一到两句具体说明：本实验检验的规格条款、样本边界与复现用途。"
---
```

## Skeleton

```markdown
# 实验 NN · <实验标题>

## 证伪目标 <a id="goal"></a>

<明确指向 [docs/spec.md](../../docs/spec.md) 中对应的编号契约锚点，写清本实验试图证伪哪项核心假设。>

## 样本与夹具 <a id="fixtures"></a>

<列出本实验依赖的自包含夹具路径、校验摘要或构造规则；不得依赖已删除的历史目录。>

## 复现命令 <a id="reproduce"></a>

<给出可直接运行的精确命令；尚未编写运行脚本时明确标注当前状态为骨架。>

## 观察指标与判定边界 <a id="criteria"></a>

<列出硬性观察指标、通过条件与触发回退或改设计的证伪边界。>

## 未覆盖边界 <a id="limits"></a>

<明确本实验不试图证明什么，避免过度外推。>
```

## Rules

- Every experiment must link its target clause in `docs/spec.md`.
- Every fixture referenced by an experiment must be self-contained inside `experiments/NN-<slug>/` or declaratively reproducible without archived Phase-1 folders.
- Only list runnable commands that have been executed on the current checkout; label skeleton experiments honestly as not yet implemented.
