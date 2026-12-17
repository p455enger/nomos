# AGENTS.md

`nomos` 是面向开放式研究与人机协作的知识基础设施仓库。

## 仓库地图

| 路径 | 职责 | 形态 | 当前状态与规则 |
| --- | --- | --- | --- |
| [docs/premises.md](docs/premises.md) | 认识活动与外部结构的理论前提 | 理论 · 线性论证 | 已收紧主干 |
| [docs/tensions.md](docs/tensions.md) | 连接理论前提与工程设计的核心问题索引 | 理论 · 问题索引 | 四问闭环索引，对照路线为初步定位，留待调研与架构设计逐步回答 |
| [docs/references.md](docs/references.md) | 参考对象登记簿与外部链接索引 | 参考索引 | 独立于具体探索文档，外部链接唯一归属 |
| `studies/` | 单对象调研笔记与跨对象专题对照报告 | 调研产出 | 按需创建（首篇笔记落盘时新建，暂不预建空目录） |
| `archived/` | 历史快照 | 归档 | 只读，仅查证历史引用时读取，不修改其中的表述或链接 |

## 上下文与依赖边界

- **单向依赖**：[docs/references.md](docs/references.md) 只记录对象本身的固有信息、外部链接、调研状态与单对象笔记链接，不反向绑定 [docs/tensions.md](docs/tensions.md) 或其他探索文档的议题结构。
- **单一事实归属**：外部链接只在 [docs/references.md](docs/references.md) 维护。探索文档停留在问题与图景层，按规范对象名引用参考对象，不重复粘贴外链或提前写入工程实现细节。需要反查某对象被哪些文档引用时，直接搜索对象名。
- **调研回流顺序**：一手调研笔记与专题对照写入 `studies/`。若为单对象笔记，回 [docs/references.md](docs/references.md) 更新状态并挂接笔记链接。仅在推翻初始归类、补充关键边界或发现新分岔时，局部修订对应探索文档并将对象名链向该笔记。
- **按目录扩展**：后续在 `docs/` 新增技术文档或引入 `studies/` 与代码目录后，各目录的专属归属、构建与检查命令写入各自的 `AGENTS.md`，不写进通用 Skill。

## 工作边界与技能入口

- **改动权限**：未明确要求写入文件时，审查、重构与润色任务只报告发现或给出草稿。
- **探索阶段不套用写作规范**：自由讨论思路与形成概念时，不需要加载写作类技能。
- **按需加载技能**：
  - 句段表达、信息守恒、去过程痕迹与代码载体文案：[prose-standard](.agents/skills/prose-standard/SKILL.md)
  - 文档结构组织、对话沉淀、压缩与文体展开：[doc-writing](.agents/skills/doc-writing/SKILL.md)
  - 论证型文稿的主轴提纯、概念剪枝与命题化重写：[argument-review](.agents/skills/argument-review/SKILL.md)
- **局部小改动兜底**：修改单句或零散段落时，直接面向问题陈述，沿用当前文档的术语与抽象层级，避免先立误解再推翻，保留原有事实与真实不确定度。完整标准见 [prose-standard](.agents/skills/prose-standard/SKILL.md)。
