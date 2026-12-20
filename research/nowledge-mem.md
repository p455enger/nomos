# Nowledge Mem

- **类型**：项目
- **调研日期**：2026-12-18
- **考察版本与范围**：本机已安装发行版 `v0.10.139`（与安装包 `Nowledge.Mem_0.10.139_x64-setup.exe` 同版本，构建提交 `d0b1e2074bae`）；官方文档（`mem.nowledge.co` 下的 `llms.txt`、`SKILL.md` 及核心概念与使用文档共 25 篇，外加 `docs/server-deployment` 环境变量节）；在线 OpenAPI 规格（`docs/refs/openapi.json`，标称版本 `0.9.15`）与本机运行实例 `/openapi.json`（`0.10.139`）；官方博客（`nowledge-mem` 与 `building-memory-systems-for-ai-agents` 关键段落）；开源仓库 `nowledge-co/nowledge-mem` 与 `nowledge-co/community`（`README.md`、`integrations.json`、`shared/behavioral-guidance.md`）；本机 `nmem.exe`、`nmem-server.exe`、`nmem-hawdb-operator.exe` 的 `--help` / `--build-info` 输出、`hawdb-build-manifest.json`，以及在独立 `NMEM_APP_DATA` 目录（`NMEM_DISABLE_APP_DATA_HEAL=1`、`127.0.0.1:14299`）上使用合成测试数据的无 LLM 动态实测。考察视角聚焦于[核心问题索引](../docs/tensions.md)的四个工程问题，与底层存储引擎 `HawDB` 保持正交（仅在集成边界处提及）。
- **未覆盖范围**：本机无已配置的远程或本地 LLM 端点（`11434`、`1234`、`13305` 端口均未开启），因此未实测依赖 LLM 的自动 `EVOLVES` 判定、Crystal 合成、`Deep mode` 意图/重排及后台智能全链路本地化；未阅读本机个人记忆库；未解包或反编译闭源二进制与安装包；未阅读 `docs/sync`、`docs/pricing`、`docs/fast-decisions`、`docs/search-relevance` 全文；未深入分析 `HawDB` 内部源码与 `nowledge-co/OpenKL`。
- **来源依据**：外部链接统一见[参考对象清单](../docs/references.md)中 `Nowledge Mem` 条目；下文各断言按具体文档路径、仓库文件或本机二进制输出标注出处。

## 定位与核心机制

### 1. 定位与知识分层模型

Nowledge Mem 定位为本地优先、基于图谱的跨工具个人记忆与知识层（官方文档 `llms.txt`）。同一产品可运行于本机桌面、无头 Linux/Docker 服务端或 Nowledge Cloud 工作区，面向个人与团队提供免费档、订阅档及本地买断许可 `Mem Vault`（`llms.txt`）。自 `v0.10` 起，桌面端与无头 Linux 部署采用零 Python 本地运行时（`docs/fully-local-models`）。

概念层将底层“Super Knowledge Graph”概括为三种知识形态——**Trace**（原始对话）、**Unit**（提炼出的原子知识）与 **Crystal**（跨来源验证的综合结论），构建于 7 类节点与 11 类边之上，围绕渐进式披露（progressive disclosure）设计（`docs/knowledge-graph`；官方博客 `building-memory-systems-for-ai-agents`）。产品面对应四类主要对象：

| 产品对象 | 职责与核心结构 | 主要出处 |
| --- | --- | --- |
| **Threads** | 原始对话层，保留完整会话流。文档显式区分完整会话采集（full session capture）与交接摘要（handoff summary）。 | `docs/threads` |
| **Memories** | 核心耐久单元，每条含 1 个主类型（`fact`、`preference`、`decision`、`plan`、`procedure`、`learning`、`context`、`event`）、重要度（`0.1–1.0`，默认 `0.5`）及自动分配的 2–4 个小写连字符标签。 | `docs/memories` |
| **Artifacts / Library** | 上传文件、网页、笔记与生成报告。CLI 保留 `library / lib / l / s / sources` 别名，载荷 ID 字段仍为 `source_id`。App 中“Library”同时承载 Tree、Graph 与 Wiki 视图。 | `behavioral-guidance.md`；`nmem artifacts --help` |
| **Crystals** | 特殊 Memory（`is_crystal=true`），当 3 个及以上独立来源收敛于同一主题时合成，经 `CRYSTALLIZED_FROM` 边回指来源。初始为 `unreviewed`（无检索加权），需经确认（加权）、编辑（自动确认）或驳回（重度降权但不删除）。合成时区分用户决策与 AI 建议；源记忆变更或矛盾时标为 `stale` 并提议重评，不静默重写。 | `docs/concepts/crystals`；`docs/knowledge-graph` |

### 2. 生命周期、演化关系与本体

- **三态生命周期**（`docs/concepts/memory-lifecycle`）：记忆处于 `Active`（日常召回工作集）、`Archived`（被替代或暂停，移出日常召回但留在图谱与历史视图中，可逆）或 `Removed`（显式删除，唯一不可逆状态）。文档定义 `Stored = Active + Archived`，`Crystals` 单独计数。
- **EVOLVES 演化链**（`docs/concepts/evolves`）：新记忆保存后由后台检测与既有记忆的关系，4 类关系分为两支。演进支（Progression）包含 `replaces` 与 `enriches`，形成版本链，前者将旧版标为已替代并自动继承标签。证据支（Validation）包含 `confirms` 与 `challenges`，不替代原记忆，双方保持 `Active`。出现 `challenges` 时系统并排展示供人类裁决，不自动消解。
- **Memory Links**（`docs/concepts/memory-links`）：同 Space 内两条记忆之间的显式语义边（预设如 `supports`、`contradicts`、`depends_on`、`example_of`、`blocks`、`same_topic`，也支持自定义并自动规范化名称），附原因说明。底层以单一记忆间边类型承载开放关系名，并限制跨 Space 连接以防误连。
- **双时态与精度**（`docs/concepts/search-architecture`；`docs/use-cases/bi-temporal`）：每条记忆同时记录 **Event time**（事件发生时间）与 **Record time**（录入时间），并保留年、月、日原始日期精度，不将仅知年份的时间伪造为精确日期。
- **可选 Ontology**（`docs/ontology`；`nmem ontology --help`）：默认使用通用实体词。用户可在 Graph 视图用一句话基于现有图谱草拟领域词表。文档列出四项硬约束：不强制配置、不因词表外类型失败抽取（未认领词以灰色保留）、不自动修改词表、不丢弃退役类型（永久保留为别名以兼容旧导出）。CLI 修改（如 `retype`）默认仅预览，须显式传 `--apply`。

### 3. 检索、访问面与数据可移植性

- **六路混合检索与双模式**（`docs/concepts/search-architecture`）：支持语义向量、全文（含 CJK 分词）、实体、社区、标签与图遍历六路策略。默认 **Fast mode**（文档称多数查询低于 100ms）并行执行语义、全文与实体；**Deep mode** 追加 LLM 意图分类、权重调整、HyDE 与可选重排，在包含时间意图或 Fast mode 低置信度时自动触发。语义相关度为主导信号；时间匹配作为排序加权而非硬过滤，自然语言时间意图依赖 Deep mode（`docs/use-cases/bi-temporal`）。结果在可用时附 `source_thread_id` / `source_pointer` 以便回源。
- **双分值排序**（`docs/concepts/memory-decay`）：`Decay score` 结合近期性指数衰减（`docs/use-cases/bi-temporal` 称默认半衰期 30 天）与频率对数增益，并设重要度下限以防“幽灵记忆”。`Confidence score` 只增不减，汇总 6 个各自设上限的信号：访问频次、检索出现、显式点击、阅读时长、EVOLVES 边与 Crystal 成员。衰减刷新仅更新排序，不归档、删除或改写记忆；`preferences / decisions / plans / procedures / learnings / rules / identities / context` 不因新鲜度被机械归档。
- **Nowledge FS / Knowledge Tree（Preview）**（`docs/nowledge-fs`；`nmem fs --help`）：统一虚拟路径层，映射为 App 中的 Knowledge Tree、CLI 的 `nmem fs`、API 的 `/fs/*` 与 MCP 的 `mem_fs`。路径是逻辑地址，区分规范可写路径与浏览别名路径。推荐 Agent 按 `recall / find / grep` → `stat` → `cat --line --lines` 渐进读取。当前预览版中 `recall` 仅面向记忆，线程（JSONL）与已解析文档依赖 `grep` 加行窗口读取；挂载、source-fragment、SQL/Cypher、replay 与 tail 尚在设计中。
- **LLM Wiki 与 Graph Intelligence**（`docs/concepts/llm-wiki`；`docs/knowledge-graph`）：Wiki 是叠加在既有写入路径之上的派生读路径，而非独立存储，页面随底层数据刷新，避免双份漂移。Graph Intelligence 与人类共享同一画布，按发送消息时的冻结快照推理，通过 `highlight_nodes`、`highlight_path` 等画布命令回显推理路径并将元数据写入会话步骤历史；Agent 仅提议 Crystal 与报告，由用户决定是否保存。
- **两条独立导出路径**（`docs/data-portability`；`docs/concepts/open-knowledge-format`）：`Data Transfer` 产出可重导入的文本备份包（含 `manifest.json`、`nodes/*.jsonl`、`relationships/*.jsonl`、`content_store/*.jsonl`、`working_memory.md`、`skills/`、`settings/*.json` 及可选原文件），支持 `merge / skip / overwrite` 导入，不含密钥、检索索引、嵌入向量与后台队列。`OKF v0.2` 与 Markdown wiki（保留 `[[wikilinks]]`）面向跨工具阅读，均为单向快照，外部修改不回流；其中 OKF 在 YAML frontmatter 中保留信任状态（匿名人工确认、未确认提议、已替代）与句级脚注溯源。

### 4. 后台智能、多 Agent 契约与交付边界

- **Background Intelligence**（`docs/concepts/background-intelligence`）：分为定时任务（每日简报与 Working Memory、每周结晶审查与洞察检测、社区检测、新鲜度刷新等；合并类 `Memory Compaction` 与 `Label Consolidation` 默认关闭）与事件驱动级联（保存记忆 → EVOLVES/实体抽取 → 簇评估 → Crystal）。通过去抖动（debouncing）、每小时配速、小时/日 token 预算与质量门控（如 3+ 来源、空简报静默）控制成本与噪音。
- **身份、空间、规则与技能**（`docs/ai-context`、`docs/spaces`、`docs/concepts/ai-identities`、`docs/concepts/rules`、`docs/concepts/skills`）：
  - **Context Bundle** 作为会话启动包，汇总所有者档案、AI Identity、当前 Space、常驻 Rules、Working Memory 与 KFS 路径，本身不建索引或嵌入。
  - 严格分离 **AI Identity**（长期角色身份，须通过 `NMEM_AGENT_ID` / `agent_id` 显式传入）与 **Source app**（调用运行时，仅作来源溯源）。
  - **Spaces** 控制 `Memories`、`Threads`、`Library`、`Working Memory` 与 `AI Now` 的默认读写泳道，支持 `strict / shared / all` 召回范围；**实体图谱刻意保持全局**。团队工作区中未指定 Space 的写入默认落入私有空间“Only me”，不默认公开。
  - 明确区分 **Rule**（常驻行为约束，系统建议默认草稿）、**Skill**（可重复任务流程，编译为 `SKILL.md` 包，经样本评测标为 `Checked` / `Proven`，默认关闭；MCP 仅暴露 `references/` 与 `assets/` 中不超过 64 KB 的文本，不下发脚本，Mem 也不代为执行脚本）与 **Memory**（知识）。
- **开源集成生态与自治契约**（`community` 仓库 `README.md`、`integrations.json`、`shared/behavioral-guidance.md`）：`integrations.json` 共登记 60 项集成，以统一术语区分 `automatic`（宿主钩子强制）、`guided`（靠规则/技能引导模型决定）与 `manual`（显式请求）。在已声明该字段的条目中：
  - `bootstrap`（59 项）：`guided` 33、`automatic` 20、`manual` 6。
  - `recall`（59 项）：`guided` 42、`automatic` 8、`manual` 6、`startup-context-injection` 3。
  - `distill`（57 项）：`guided` 51、`manual` 5、`automatic` 1。
  - `threads`（59 项）：`automatic-capture` 30、`none` 12、`import-only` 7、`explicit-save` 5、`handoff-only` 5。
  - `behavioral-guidance.md` 额外约定：禁止以 handoff 摘要冒充完整会话导入；对子 Agent 实行选择性注入（如 Claude Code 默认仅对 `Plan,code-reviewer,architect,researcher` 注入完整 Context Bundle）；要求**有界线程读取**（每问最多读取一次小窗口，禁止循环翻页重建整段对话）。
- **本机运行时与接口面**（本机 `v0.10.139` 实测；`openapi.json`）：本地安装包含 Tauri 桌面端 `nowledge-mem.exe` 与 Rust 后端二进制（`nmem-server.exe`、`nmem.exe`、`nmem-tui.exe`、`nmem-hawdb-operator.exe`、`nmem-legacy-graph-reader.exe`），默认监听 `127.0.0.1:14242`。全新隔离数据目录初始化生成 `nowledge_graph_v2.db`（KuzuDB，`db_version: 2`，代号 `cedar`）、`content.db`（WAL，独立 `ContentStore`）、`usage_evidence.db`（WAL）与 `search_index/` 下 6 个 `.lance` 表（`communities_index`、`entities_index`、`memories_index`、`messages_index`、`source_chunks_index`、`sources_index`）。`v0.10.139` 内建实验性 `HawDB`（`0.49.0`，`default_off: true`），经 `nmem labs` / `nmem-hawdb-operator` 支持 `legacy_only` → `dual_write_legacy_read` → `hawdb_only` 切换；回滚需显式声明丢弃 `hawdb_only` 期间的新写入。本机实时 `/openapi.json` 为 OpenAPI `3.1.0`、版本 `0.10.139`（303 条路径），在线文档提供的 `openapi.json` 同样为 303 条路径但版本号停留在 `0.9.15`。

### 5. 隔离环境合成数据实测（无 LLM）

在独立 `NMEM_APP_DATA` 目录（`NMEM_DISABLE_APP_DATA_HEAL=1`、`127.0.0.1:14299`）启动 `nmem-server.exe`，未配置任何 LLM 或远程嵌入（`nmem status` 显示嵌入降级为 `local-hash-fallback`，`degraded: true`）。写入 7 条合成记忆与 1 条合成线程后，测试生命周期、检索、FS 与导出，结果如下（测试完成后已停止实例）：

- **实际图谱模式规模**：`Data Transfer` 导出（`nowledge-mem-export`，`format_version: 3`）的 `counts` 与 `schema_snapshot` 显示，当前实现包含 **9 类节点**（`Thread`、`Memory`、`Entity`、`Community`、`Label`、`ThreadIdentity`、`Source`、`LibraryFolder`、`Skill`）、**13 类关系**（`EXTRACTED_FROM`、`SYNTHESIZED_FROM`、`HAS_LABEL`、`CONTAINS`、`COMPACTS_TO`、`MENTIONS`、`BELONGS_TO`、`EVOLVES`、`CRYSTALLIZED_FROM`、`RELATES_TO`、`MEMORY_RELATES_TO`、`SOURCED_FROM`、`REVISED_AS`）与 **5 张 `content_store` 表**（`content_documents`、`thread_messages`、`content_anchors`、`source_documents`、`source_chunks`），多于早期概念文档所述的 7 类节点与 11 类边。
- **生命周期状态（实测 5 态 + 硬删除）**：`nodes/Memory.jsonl` 的 `lifecycle_state` 与 API 返回区分 5 种状态（外加硬删除 `delete`）：
  - `archive` → `archived`（`is_latest: true`）：从 `m list` 与 `m search` 隐藏，`m show` 仍可读，`unarchive` 可恢复为 `active`。
  - `deprecate` → `deprecated`（`is_latest: false`）：`m show` 仍可读，`unarchive` 被拒并返回 HTTP `409`（`memory_unarchive_not_latest`）。
  - `supersede` → `superseded`（`is_latest: false`）：自动写入 `EVOLVES` 边（`content_relation: "replaces"`、`detected_by: "user_action"`、`reviewed: true`、`confidence: 0.9`）；`m show` 仍可读，常规 `m search "PostgreSQL"` 仅返回替代后的新记忆。
  - `forget --force` → `forgotten`：`m show` 与 `m unarchive` 返回 `404`，`m search` 返回 0，且不再导出至 `nodes/Memory.jsonl`。但与硬删除 `delete`（同步移除 `HAS_LABEL` 边）不同，`forgotten` 的 `HAS_LABEL` 悬空边仍保留在 `relationships/HAS_LABEL.jsonl` 中；两者 ID 均保留在 `manifest.json` 的 `memory-delete-*` 记录及历史 `feed_events` 中。
  - 另观察到：连续执行上述状态变更后，`nmem stats` 的 `memory_breakdown` 在短时间内仍停留在 `active: 4, archived: 2, stored: 6`，与 `Memory.jsonl` 实际导出的 5 条节点存在更新延迟（未排查具体刷新周期）。
- **无 LLM 检索降级**：默认 `m search` 返回 `search_mode: "fast_bm25_vector"`；`m search "SQLite" --mode deep` 在未配置 LLM 时仍正常返回（`exit=0`），模式为 `3_strategy_hybrid`（2 条相关活跃记忆并列 `0.8316`，附 `thread_evidence` 字段）。
- **Nowledge FS 能力回报**：`nmem fs capabilities --json` 返回 `version: "0.9-preview"`，共 12 个根目录（含 `/at`、`/of`）；`deferred` 列表共 8 项，在文档提及的 6 项基础上多出 `backlinks` 与 `diff`；`limits` 为 `default_limit: 200`、`max_limit: 1000`、`default_search_limit: 50`、`default_recall_k: 20`、`default_line_window: 120`；`grep.canonical_scan` 受 `candidate_limit: 64`、`hydration_row_limit: 4096`、`payload_bytes: 8388608` 限制。
- **OKF v0.2 导出实测**：`GET /library/okf-export`（OpenAPI 说明其跨 Space 读取全局图谱）生成的 ZIP 包含 `okf_version: "0.2"`，但仅导出 3 条当前 `active` 记忆（`unarchive` 后的归档记忆及 2 条活跃决策/学习记忆）；`superseded` 与 `deprecated` 未作为独立 `.md` 文件导出，仅在替代记忆的 frontmatter 中以 `supersedes: [...]` 回指旧 ID，普通 CLI 记忆的 frontmatter 仅含 `confidence: 0.5`。

## 关键边界与局限

- **闭源边界**：主程序与服务端为闭源商业发行，`nowledge-co/nowledge-mem` 仅含 `README.md` 与 1 个示例会话文件；除 `community` 插件集与独立开源的 `HawDB` 外，无法从源码核验内部检索排序权重、后台提示词与事务一致性细节。
- **文档与接口间的局部不一致或滞后**：
  1. **本地模型支持口径**：`docs/concepts/background-intelligence` 仍称后台智能需要配置远程 LLM，而 `docs/fully-local-models` 说明 `v0.10` 起支持内置本地模型及 Ollama / LM Studio / Lemonade 等本地端点，并提醒 `Fast decisions` 等用途需逐项核查路由，仅修改 `Default` 不等于全链路本地化。
  2. **删除、遗忘与生命周期状态**：`docs/concepts/memory-lifecycle` 仅描述 `Active / Archived / Removed` 三态，并将 `delete` 与 `forget` 并列归入“从所有位置彻底消失”的 `Removed`。实测 `v0.10.139` 实际存在 5 种 `lifecycle_state`（含 `deprecated`、`superseded`、`forgotten`）加硬删除 `delete`，且 `forget` 仍会在导出中残留 `HAS_LABEL` 悬空边（`delete` 则会清除该边），两者均在 `manifest.json` 与 `feed_events` 中留有 ID 记录。
  3. **OKF 导出与文档口径**：`docs/concepts/open-knowledge-format` 称已归档、驳回或替代的条目会标为 `superseded` 导出；本次实测中 `superseded` 与 `deprecated` 未作为独立 `.md` 文件出现在 `/library/okf-export` 的 ZIP 中，仅由新记忆 frontmatter 的 `supersedes` 字段引用旧 ID。
  4. **规格滞后与实验标注**：在线 `openapi.json` 版本号停留在 `0.9.15`（本机实时端点为 `0.10.139`，路径数同为 303）；概念文档仍沿用“7 类节点与 11 类边”，落后于导出实测的 9 类节点与 13 类关系；`nmem export` / `import` 仍标注为 `experimental`。
- **官方明确不支持或受限的机制**：
  - `OKF` 与 Markdown wiki 导出均为单向快照，不支持外部编辑回流。
  - 多设备同步模式为单台常在线主节点加多客户端（`docs/data-portability`），不支持分布式多端对等合并。
  - `Memory Links` 禁止跨 Space；`Nowledge FS` 尚未交付挂载、source-fragment、SQL/Cypher、replay 与 tail。
  - 本机 AI 用量账本不覆盖外部 IDE、浏览器插件或第三方宿主经自身账户发起的模型调用（`docs/concepts/background-intelligence`）。
- **外部宿主自治落差**：`integrations.json` 显示，即便在官方维护的集成生态中，绝大多数宿主的 `recall`（42/59）与 `distill`（51/57）仍停留在 `guided`，依赖模型自觉遵循提示词。
- **未核验项**：依赖 LLM 的自动 `EVOLVES` 判定、Crystal 合成、`Confidence score` 在面对矛盾时的变化、检索延迟（<100ms）、`nmem stats` 统计更新延迟原因及付费档位具体配额本次未做实测；未读文档中提及的相关页面不作推断。

## 启示与分岔

以下按调研时的四个问题保留可观察事实、解释推论与可验证假设。原问题次序见[收敛前的索引快照](../records/2026-12-19/before-convergence.zip)中的 `docs/tensions.md`，后续考察见[核心问题](../docs/tensions.md)。

### 1. 如何把变动中的认识留下来？（第一问）

- **可观察事实**：Nowledge Mem 区分原始 `Threads` 与派生 `Memories`，并在集成契约中禁止以 handoff 摘要冒充完整会话；`EVOLVES` 将演进链（`replaces / enriches`）与证据关系（`confirms / challenges`）分轨；`Ontology` 允许未认领词表外类型以灰色留存且退役类型永久保留为别名；`Memory Links` 以单一物理边承载开放关系名；`Data Transfer` 与 `OKF` 分离了完整可重导入备份与跨工具阅读快照。
- **解释推论**：这套设计在“预设刚性本体”与“纯自由文本”之间走出了一条渐进式形式化路径，降低了前期录入阻力，同时用 `ContentStore` 与图库分离降低了原文与派生结构的耦合。
- **分岔**：Nowledge Mem 刻意将实体图谱保持全局，仅将 `Spaces` 用作日常视图与读写泳道。若 `nomos` 面向并行且概念定义互不相容的研究框架，全局实体合并可能过早抹平不同语境下的术语边界。

### 2. 结构与智能之间如何分工？（第二问）

- **可观察事实**：Nowledge Mem 属于典型的强写时预加工与后台级联路线（自动分类、打标、实体抽取、EVOLVES、社区聚类、Crystal 合成），同时在读侧叠加了派生视图（LLM Wiki、Nowledge FS）与渐进式披露约束（`recall/grep` → `stat` → `cat`、有界线程读取）。
- **解释推论**：以“写入入图、读时投影”生成 Wiki 与 FS 路径，避免了维护平行静态副本导致的漂移，也让原本面向人类的图谱能以最小路径契约供 Agent 按需读取。其代价在于后台持续消耗 token，且当下模型的分类与关系判断会提前写入图谱。
- **可验证假设**：在长周期跨会话研究中，`Crystal` 的 3+ 独立来源门控能够在压缩上下文的同时保留关键争议。*证伪条件*：在包含多条支持意见与少数关键反例的语料上，合成后的 `Crystal` 遗漏反例前提，或在常规检索中与 `challenges` 边共存时仍显著压低反例召回率。

### 3. 过去如何真正改变当下？（第三问）

- **可观察事实**：Nowledge Mem 通过 `Context Bundle`（含身份、Space、Rules、Working Memory 与 KFS 路径）实现会话启动注入，配合子 Agent 白名单、后台洞察/社区检测与 `Deep mode` 自动触发，并对记忆维护 `Decay score` 与只增不减的 `Confidence score`。
- **解释推论**：将“启动唤醒”与“按需检索”分层，并由后台定期发现跨领域远距关联，直接回应了被动等待查询的盲区。然而 `Confidence score` 只增不减且计入检索出现、点击与阅读时长（尽管各自设上限），容易在长期使用中放大高频旧结论的曝光优势。
- **可验证假设**：`Confidence score` 的单向累加与 `Decay score` 的近期性权重会系统性压制低频但关键的早期前提。*证伪条件*：在包含低频早期核心前提与高频近期次要记录的测试集上，不依赖手动时间过滤的常规查询仍能稳定将早期核心前提排入前排结果。

### 4. 没有外部裁判时，如何施加约束又不束缚演化？（第四问）

- **可观察事实**：Nowledge Mem 将多项不依赖内容真假的边界下沉为代码或协议级门控，包括 `Crystal` 的 3+ 来源门槛与 `unreviewed` 零加权、`challenges` 不自动消解、`Ontology` 变更先预览再 `--apply`、身份与空间须显式传参（不从 `source_app` 推断）、`OKF v0.2` 显式标明未确认提议、合并类后台任务默认关闭、MCP 不下发 Skill 脚本，以及回滚不静默丢弃新写入。与此同时，`behavioral-guidance.md` 鼓励 Agent 主动保存普通 `Memory`，且多数外部宿主的 `recall` 与 `distill` 仍依赖 `guided`。
- **解释推论**：这一对照清晰划出了工程约束的现实边界——权限、覆盖、回滚与晋升闸门可以稳定下沉为强制规则，而“何时检索、何时沉淀”在外部宿主缺少生命周期钩子时仍高度脆弱。此外，Nowledge Mem 的人工确认闸门主要设在 `Crystal`、`Rule` 建议、`Skill` 与 `Ontology` 上，而允许普通 `Memory` 主动写入与 `EVOLVES` 自动成边，这是一种在“防污染”与“低阻力”之间的实用折中。
- **分岔**：若 `nomos` 坚持“所有 Agent 生成的提议在未经确认前均不得自动晋升为正式判断”，则不能直接照搬其普通 `Memory` 自动写入与 `EVOLVES` 自动 `replaces` 机制，而需额外引入面向普通判断的轻量待核验态与关节点审阅，以防审批疲劳。

## 待验证与后续线索

1. **接入 LLM 后的隔离实测**：
   - 配置本地模型端点（如 Ollama / LM Studio）或测试用远程模型，验证后台智能与 `Deep mode` 是否完全不触发远程请求，以澄清 `background-intelligence` 与 `fully-local-models` 的口径差异。
   - 构造相互矛盾的合成记忆并启用后台智能，观察自动 `EVOLVES`（`replaces` / `challenges`）、Crystal 合成，以及 `Confidence score` 与 `decay_score_cached` 的实际更新与排序变化。
2. **统计一致性**：确认 `nmem stats` 的 `memory_breakdown` 是否存在缓存 TTL 或异步刷新机制。
3. **关联调研**：按正交方向另行调研[参考对象清单](../docs/references.md)中的 `HawDB`（重点关注单进程多模引擎、显式读预算超限报错与写时复制分支）。
