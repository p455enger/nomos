# AGENTS.md

`nomos` 是面向开放式研究与人机协作的知识基础设施仓库。

[项目命题](docs/orientation.md)已正式确立。第一阶段的[理论前提](docs/premises.md)与[工程研究问题](docs/tensions.md)已经成文。[当前议程](questions.md)从轨迹与引用入手，系统边界与架构仍待考察。[引用修订](records/2026-12-21/README.md)接续[工作面与按需读取的讨论](records/2026-12-20-minimal-structure/README.md)。不能从已有脚本或目录推断研究路线已经确定。

## 仓库地图

| 路径 | 职责 | 形态 / `kind` | 当前状态与规则 |
| --- | --- | --- | --- |
| [docs/orientation.md](docs/orientation.md) | 项目命题、研究层次与阶段判断 | 理论 · `exploratory-map` | 从案例说明外部结构研究的相对独立性与调研路径 |
| [docs/premises.md](docs/premises.md) | 认识活动与外部结构的理论前提 | 理论 · `linear-argument`（范例） | 从历时实践论证形式的建设、反思及其评价根据 |
| [docs/tensions.md](docs/tensions.md) | 连接理论前提与工程设计的核心问题索引 | 理论 · `problem-index`（范例） | 五问相互关联，对照路线和最小充分结构等假设有待检验 |
| [docs/genealogy.md](docs/genealogy.md) | 哲学谱系与问题史 | 理论 · `exploratory-map` | 按问题联系阅读原典与历史实践，区分历史论述和项目引申 |
| [docs/references.md](docs/references.md) | 参考对象登记簿与外部链接索引 | `reference-registry` | 独立于具体探索文档，外部链接唯一归属 |
| [questions.md](questions.md) | 研究议程与工作次序 | 探索图景 | 区分研究者的直觉、已确认的问题与待检验的假设 |
| [cases/](cases/AGENTS.md) | 具体研究活动及其材料 | 案例 | [案例 001](cases/001-top-down-bottom-up/case.md)考察同一讨论在重读中的用途变化 |
| [research/](research/AGENTS.md) | 单对象调研笔记（`<slug>.md`）与跨对象专题对照报告 | `research-note` / `comparison-report` | [Nowledge Mem](research/nowledge-mem.md) · [从交接稿回到原话](research/revisiting-a-discussion.md) |
| [experiments/](experiments/AGENTS.md) | 工程实验与复现材料 | 实验方案与记录 | [发言归属核验](experiments/003-dialogue-reconstruction/README.md) · [改写后的引用定位](experiments/004-reference-revision/README.md) |
| [records/](records/2026-12-19/README.md) | 有日期的阶段记录与工作区快照 | 过程记录 | [对齐与收敛](records/2026-12-19/convergence.md) · [从轨迹与引用回到历时实践](records/2026-12-20/README.md) · [最小充分结构](records/2026-12-20-minimal-structure/README.md)。区分参与者原话、当时的取舍与事后解释 |
| `archived/` | 历史快照 | 归档（排除目录） | 只读，仅查证历史引用时读取，不修改其中的表述或链接 |

## 上下文与依赖边界

- **单向依赖**：[docs/references.md](docs/references.md) 只记录对象本身的固有信息、外部链接、调研状态与单对象笔记链接，不反向绑定 [docs/tensions.md](docs/tensions.md) 或其他探索文档的议题结构。
- **单一事实归属**：外部链接只在 [docs/references.md](docs/references.md) 维护。探索文档停留在问题与图景层，按规范对象名引用参考对象，不重复粘贴外链或提前写入工程实现细节。需要反查某对象被哪些文档引用时，直接搜索对象名。
- **调研回流顺序**：一手调研笔记与专题对照写入 `research/`。若为单对象笔记，回 [docs/references.md](docs/references.md) 更新状态并挂接笔记链接。仅在推翻初始归类、补充关键边界或发现新分岔时，局部修订对应探索文档并将对象名链向该笔记。
- **按目录扩展**：后续在 `docs/` 新增技术文档或引入 `research/` 与代码目录后，各目录的专属归属、构建与检查命令写入各自的 `AGENTS.md`，不写进通用 Skill。需要工程文档或代码载体规范时，再按需在对应 Skill 下补回参考文件与模板。

## 工作边界与技能入口

- **技术栈**：仓库自有代码、实验脚本和测试统一使用 TypeScript。各目录的运行和检查命令见对应的 `AGENTS.md`。
- **改动权限**：未明确要求写入文件时，审查、重构与润色任务只报告发现或给出草稿。
- **何时重审理论前提**：已有理论能说明的困难，先在工作面上检验具体取舍。实践表明已有框架下的规定不够充分，或原有判断需要改变时，再回到[理论前提](docs/premises.md#二认识的规定性与过程性)，说明哪一步受到影响及其根据。
- **探索阶段不套用写作规范**：自由讨论思路与形成概念时，不需要加载写作类技能。
- **按需加载技能**（本仓自建技能保持核心通用，仓库路径与排除规则以本文件为准）：

| 任务 | 技能 | 说明 |
| --- | --- | --- |
| 理论文档起草、沉淀、修订、压缩与论证审视 | [theory-writing](.agents/skills/theory-writing/SKILL.md) | 含三种理论形态与按需进入的 `audit` 深度审视模式 |
| 调研笔记、专题对照、登记簿维护与回流同步 | [doc-writing](.agents/skills/doc-writing/SKILL.md) | 按 `kind` 加载对应参考规范与骨架模板 |
| 句段级表达、命题守恒、过程痕迹清理与润色 | [prose-standard](.agents/skills/prose-standard/SKILL.md) | 叶节点技能，跨文档通用，不负责篇级结构 |

- **局部小改动兜底**：修改单句或零散段落时，直接面向问题陈述，沿用当前文档的术语与抽象层级，保留原有事实与真实不确定度。完整标准见 [prose-standard](.agents/skills/prose-standard/SKILL.md)。
