# nomos 交接 · 2027-01-02

## 当前状态

工作区初始化与技能体系建设已完成。三份轻量化英文技能（[prose-standard](.agents/skills/prose-standard/SKILL.md)、[theory-writing](.agents/skills/theory-writing/SKILL.md)、[doc-writing](.agents/skills/doc-writing/SKILL.md) 及 4 份 1:1 模板）已落盘生效；核心理论、架构立论与编号契约分别归属于 [docs/premises.md](docs/premises.md)、[docs/design.md](docs/design.md) 与 [docs/spec.md](docs/spec.md)，[docs/glossary.md](docs/glossary.md) 保留空骨架；精简后的外部参考索引统一维护于 [reference/index.md](reference/index.md)；四项前置实验骨架已建立，实验一基础夹具已自包含内置于 [experiments/01-reference-gate/README.md](experiments/01-reference-gate/README.md)。整体研究方向与开放协作提案保留在 [.agents/notes/proposed/2027-01-02-research-collaboration.md](.agents/notes/proposed/2027-01-02-research-collaboration.md)（待讨论，暂不写入 V1 契约）。

## 下一步

**启动并完成实验一（引用四态、门控拦截与跨版候选）。** 进入 [experiments/01-reference-gate/README.md](experiments/01-reference-gate/README.md)，基于已迁入的 `fixtures/{workspace.zip,references.json}` 与 [scripts/sections.ts](scripts/sections.ts)，补齐三类补充样本（同提交直引失配、段落拆并重排、原文未变但职责转移）及原生 Git 暂存区门控测试脚本，实测 [docs/spec.md](docs/spec.md#ref-1) 至 [V1-1](docs/spec.md#v1-1) 的拦截准确性与跨版候选质量。完成条件：实验一脚本与测试全部通过 `npm run check`，观测结果与判定结论写回实验一 `README.md`，不提前编写未经实验验证的 `src/` 模块代码。

**按需推进下一轮方向规划。** 在实验推进或需要确定首个跨研究者文献案例、协作投入比例与外部对照方案时，直接从 [.agents/notes/proposed/2027-01-02-research-collaboration.md](.agents/notes/proposed/2027-01-02-research-collaboration.md) 接续；若形成落地决定则按 [.agents/notes/README.md](.agents/notes/README.md) 迁入 `implemented/`，若否决则迁入 `rejected/` 并填写单行 `reason`。

## 触发条件

| 何时接续 | 动作与完成条件 |
| --- | --- |
| 实验一通过硬性观察指标 | 进入 [实验 02](experiments/02-session-trace/README.md)，从本机单版 `Obelisk USF` 导出真实脱敏多文件长会话，分轨评测操作定位与讨论召回信噪比。 |
| 实验一暴露高误配率或门控高误报 | 停止向实验二推进，在 `.agents/notes/proposed/` 记录实测证伪证据，回到 [docs/spec.md](docs/spec.md#v1-1) 重审寻址与标识绑定后再复测。 |
| 四项前置证伪实验全部收敛 | 按 [src/README.md](src/README.md) 的规划域落地无头核心源码，并按 [docs/glossary.md](docs/glossary.md#conventions) 填充已定型术语。 |
| 仓库进入对外开源或国际协作阶段 | 按 [doc-writing](.agents/skills/doc-writing/SKILL.md) 预留的双语接口，同级迁移为 `foo.md` / `foo.zh.md` / `foo.i18n.yaml` 并启用物理逐行 1:1 对齐门控。 |
| 调整 `.agents/` 目录或 `.gitignore` | 运行 `npm run check`，并在 `C:\Dev\harness` 运行 `python -B -X utf8 docs/maintenance/check_workspace.py` 确认无新增告警。 |
