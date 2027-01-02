# docs/ 文档归属与维护边界

`docs/` 仅存放面向公开阅读、可直接用于静态建站的常驻权威文档。未定提案、施工决策与被否决方向统一放进 [.agents/notes/](../.agents/notes/README.md)，外部参考索引与实测笔记放进 [reference/](../reference/index.md)，前置证伪实验放进 [experiments/](../experiments/AGENTS.md)。模板不放在本文件，统一由 [doc-writing](../.agents/skills/doc-writing/SKILL.md) 维护。

## 单一事实归属

| 文件 | `kind` | 唯一归属内容 | 禁止混入 |
| --- | --- | --- | --- |
| [premises.md](premises.md) | `doc` | 项目核心命题与开放式研究的纯理论推导 | 未证伪的工程选型、具体工具绑定、已归档案例与临时实验编号 |
| [design.md](design.md) | `doc` | 无头核心战略定位、认识论边界、第一性原理与已否决路线 | 编号协议条款、未定规划草案、阶段过渡标签 |
| [spec.md](spec.md) | `doc` | 无头核心编号协议契约、V1 实现绑定与四项前置实验定义 | 哲学长篇推导、讨论期草稿标记、未验证的未来承诺 |
| [glossary.md](glossary.md) | `doc` | 跨文档复用术语的规范词义索引（当前空骨架） | 重复正文论证、另立一套协议定义 |

## 关键维护边界

- **禁止提前 dogfood 产品语法**：`docs/` 内一律使用朴素 CommonMark 相对链接与纯英文显式锚点（`<a id="english-slug"></a>`），不使用前导 `/` 路径或源码行号链接。`source:`、`session:`、`@rev` 及 Callout 区块仅作为待验证产品规格写在 [spec.md](spec.md) 与实验夹具中。
- **`glossary.md` 引入约定**：当前空骨架阶段，现行文档不得留下指向未定义术语锚点的悬空链接。实现或首个 MVP 后引入术语时，每条术语仅提供 1–3 句规范用义，并单向链接回 [premises.md](premises.md) 或 [spec.md](spec.md) 的权威出处，不与正文双向重复定义。
- **双语化与排版纪律**：每份正式文档须带固定键序的单行块式 YAML 头（`kind`、`lang`、`description`），正文严格一段一物理行，所有链接锚点使用小写英文 kebab-case，以便后续无缝迁移为同级双语逐行对齐对。
- **技能分工与门控**：结构、模板与实测核验按 [doc-writing](../.agents/skills/doc-writing/SKILL.md) 执行；[premises.md](premises.md) 的论证写作按 [theory-writing](../.agents/skills/theory-writing/SKILL.md) 执行；其余文档与源码注释按 [prose-standard](../.agents/skills/prose-standard/SKILL.md) 执行。改动后运行 `npm run check`。
