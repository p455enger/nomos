# AGENTS.md

nomos 构建面向开放式研究与人机协作的宿主无关无头核心（Headless Core）。跨会话当前状态与下一步动作见 [handoff.md](handoff.md)，项目概览见 [README.md](README.md)。

## 仓库目录与单一归属

| 路径 | 唯一职责 | 入口约定 |
| --- | --- | --- |
| `docs/` | 面向公开阅读的常驻权威文档：`premises.md`（纯理论）、`design.md`（架构立论）、`spec.md`（编号契约与 V1 绑定）、`glossary.md`（术语空骨架） | [docs/AGENTS.md](docs/AGENTS.md) |
| `.agents/notes/` | 隐藏式内部笔记（`proposed / implemented / rejected`），承接未定提案、已落地理由与否决方向 | [.agents/notes/README.md](.agents/notes/README.md) |
| `reference/` | 外部参考索引（`index.md`）与单对象实测笔记 | [reference/index.md](reference/index.md) |
| `experiments/` | 四项前置证伪实验（`01-reference-gate` 至 `04-portable-recovery`）及其自包含夹具 | [experiments/AGENTS.md](experiments/AGENTS.md) |
| `src/` | 无头核心 TypeScript 源码区（前置实验验证后再按域落地模块代码） | [src/README.md](src/README.md) |
| `scripts/` | 仓库文档门控校验（`check-docs.ts`）与局部章节读取工具（`read.ts`、`sections.ts`） | 运行 `npm run check` |

## 工程边界与共享约束

- **技术栈与校验命令**：脚本、实验与源码统一使用 TypeScript（Node.js 24+，零不必要外部依赖）。每次文档或代码改动后运行 `npm run check`（涵盖 `tsc --noEmit`、`node --test` 与 `node scripts/check-docs.ts`）；涉及 `.agents/` 或 `.gitignore` 变更时，在 `C:\Dev\harness` 运行 `python -B -X utf8 docs/maintenance/check_workspace.py` 确认零新增告警。
- **禁止提前 dogfood 产品语法**：本仓自有文档统一使用朴素 CommonMark 相对链接与小写英文显式锚点（`<a id="slug"></a>`），严格遵守一段一物理行与固定键序单行 YAML，不提前混入 `source:`、`session:`、`@rev` 或 Callout 决策块。
- **保护本机共享入口**：切勿删除或覆盖 `.agents/skills/obelisk` Junction 目标，保持根 `.gitignore` 中的 `/.agents/skills/obelisk/` 精确忽略项不变。
- **改动权限**：未明确要求写入文件时，审查、重构与润色任务只报告发现或给出草稿；需要按节读取长文档时可运行 `node scripts/read.ts 文件.md[#片段]`。
- **何时重审理论前提**：先在实验与工作面检验工程取舍；仅当实践表明现有理论框架缺少必要区分或迫使改动前提时，再修订 [docs/premises.md](docs/premises.md)。

## 本地技能入口

| 任务 | 技能 | 覆盖范围 |
| --- | --- | --- |
| 文档放置、YAML `kind` 模板（4 类）、实测核验与双语对齐接口 | [doc-writing](.agents/skills/doc-writing/SKILL.md) | 所有正式 Markdown 文档与 `.agents/notes/` |
| 非理论文档、英文 JSDoc/代码注释与中文 CLI 诊断表达 | [prose-standard](.agents/skills/prose-standard/SKILL.md) | 契约守恒、语种分工与强格式规则 |
| 理论与概念立论文稿写作与修订 | [theory-writing](.agents/skills/theory-writing/SKILL.md) | [docs/premises.md](docs/premises.md) 及纯理论论述（自由探索时不加载） |
| 追溯会话与原始交互记录 | `obelisk`（本机共享 Junction） | `.agents/skills/obelisk/` |
