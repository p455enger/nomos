---
kind: reference
lang: zh
verified_at: "2026-12-18"
description: "Nowledge Mem v0.10.139 的核心知识分层、生命周期、演化关系、混合检索、导出格式与隔离无 LLM 动态实测笔记，用于对照 nomos 延迟预断与门控边界。"
---

# Nowledge Mem

- **考察版本与范围**：本机发行版 `v0.10.139`（构建提交 `d0b1e2074bae`）；官方文档（`mem.nowledge.co` 下的 `llms.txt`、`SKILL.md` 及核心概念与使用文档共 25 篇，外加 `docs/server-deployment` 环境变量节）；在线 OpenAPI 规格（标称 `0.9.15`）与本机实时 `/openapi.json`（`0.10.139`）；官方博客关键段落；开源仓库 `nowledge-co/nowledge-mem` 与 `nowledge-co/community`（`README.md`、`integrations.json`、`shared/behavioral-guidance.md`）；本机二进制 `--help` / `--build-info` 与 `hawdb-build-manifest.json`；以及在独立 `NMEM_APP_DATA` 目录（`NMEM_DISABLE_APP_DATA_HEAL=1`、`127.0.0.1:14299`）上使用合成数据的无 LLM 动态实测。外部链接统一见 [index.md](index.md#memory-and-knowledge)。
- **未覆盖范围**：本机未配置远程或本地 LLM 端点（`11434`、`1234`、`13305` 端口均未开启），因此未实测依赖 LLM 的自动 `EVOLVES` 判定、Crystal 合成、`Deep mode` 意图重排及全链路本地化；未阅读本机个人记忆库；未反编译闭源二进制；未阅读 `docs/sync`、`docs/pricing`、`docs/fast-decisions`、`docs/search-relevance` 全文；未深入分析 `HawDB` 内部源码。

## 核心机制 <a id="mechanisms"></a>

### 定位与知识分层模型 <a id="layered-model"></a>

Nowledge Mem 定位为本地优先、基于图谱的跨工具个人记忆与知识层（官方文档 `llms.txt`），支持本机桌面、无头 Linux/Docker 服务端或云工作区，提供免费档、订阅档与本地买断许可 `Mem Vault`。自 `v0.10` 起桌面端与无头 Linux 采用零 Python 本地运行时（`docs/fully-local-models`）。概念层将图谱概括为 **Trace**（原始对话）、**Unit**（原子知识）与 **Crystal**（跨来源验证综合结论），产品面对应四类对象：

| 产品对象 | 职责与核心结构 | 主要出处 |
| --- | --- | --- |
| **Threads** | 原始对话层，保留完整会话流，显式区分完整会话采集与交接摘要。 | `docs/threads` |
| **Memories** | 核心耐久单元，每条含 1 个主类型（`fact`、`preference`、`decision`、`plan`、`procedure`、`learning`、`context`、`event`）、重要度（`0.1–1.0`，默认 `0.5`）及自动分配的 2–4 个小写连字符标签。 | `docs/memories` |
| **Artifacts / Library** | 上传文件、网页、笔记与生成报告；CLI 保留 `library / lib / l / s / sources` 别名，载荷 ID 字段为 `source_id`。 | `behavioral-guidance.md`；`nmem artifacts --help` |
| **Crystals** | 特殊 Memory（`is_crystal=true`），3 个及以上独立来源收敛于同一主题时合成并经 `CRYSTALLIZED_FROM` 回指来源；初始为 `unreviewed`（无检索加权），需经确认、编辑或驳回；源变更或矛盾时标为 `stale` 并提议重评，不静默重写。 | `docs/concepts/crystals`；`docs/knowledge-graph` |

### 生命周期、演化关系与本体 <a id="lifecycle-and-evolves"></a>

- **文档声明的三态生命周期**（`docs/concepts/memory-lifecycle`）：区分 `Active`（日常召回）、`Archived`（可逆归档，留在图谱与历史中）与 `Removed`（唯一不可逆删除）；定义 `Stored = Active + Archived`。
- **EVOLVES 演化链**（`docs/concepts/evolves`）：后台检测新旧记忆关系并分两轨——演进支包含 `replaces`（旧版标为已替代并继承标签）与 `enriches`；证据支包含 `confirms` 与 `challenges`（双方保持 `Active`，出现 `challenges` 时并排展示供人裁决）。
- **Memory Links 与双时态**（`docs/concepts/memory-links`；`docs/use-cases/bi-temporal`）：同 Space 内显式语义边（预设如 `supports`、`contradicts`、`depends_on` 等并支持自定义，限制跨 Space 连接）；每条记忆同时保存 Event time 与 Record time 且保留原始年月日精度。
- **可选 Ontology**（`docs/ontology`）：四项硬约束——不强制配置、词表外类型以灰色保留不阻塞抽取、不自动修改词表、退役类型永久保留为别名；CLI 修改默认仅预览，须显式传 `--apply`。

### 检索、访问面、后台智能与导出 <a id="retrieval-and-export"></a>

- **六路混合检索与双分值排序**（`docs/concepts/search-architecture`；`docs/concepts/memory-decay`）：支持语义向量、全文（含 CJK 分词）、实体、社区、标签与图遍历；默认 Fast mode，含时间意图或低置信度时切 Deep mode；结果在可用时附 `source_thread_id` / `source_pointer`。排序使用 `Decay score`（近期性指数衰减加频率对数增益，带重要度下限）与只增不减的 `Confidence score`（汇总访问频次、检索出现、点击、阅读时长、EVOLVES 边与 Crystal 成员）。
- **Nowledge FS 与派生 Wiki**（`docs/nowledge-fs`；`docs/concepts/llm-wiki`）：Nowledge FS 提供逻辑虚拟路径，推荐按 `recall / find / grep` → `stat` → `cat --line --lines` 渐进读取；Wiki 作为既有写入之上的派生读路径刷新，避免双份漂移。
- **两条导出路径**（`docs/data-portability`；`docs/concepts/open-knowledge-format`）：`Data Transfer` 产出可重导入文本备份包（含 `manifest.json`、`nodes/*.jsonl`、`relationships/*.jsonl`、`content_store/*.jsonl` 等，不含密钥、索引与向量）；`OKF v0.2` 与 Markdown wiki 为单向阅读快照，外部修改不回流。
- **多 Agent 集成契约**（`community` 仓库 `integrations.json`、`shared/behavioral-guidance.md`）：登记 60 项集成，区分 `automatic`、`guided` 与 `manual`；在已声明条目中，`recall` 42/59 与 `distill` 51/57 仍属 `guided`（依赖提示词引导）；禁止以 handoff 摘要冒充完整会话导入，要求有界线程读取；MCP 不下发 Skill 脚本。

### 隔离环境合成数据实测（无 LLM） <a id="empirical-run"></a>

在独立 `NMEM_APP_DATA` 目录启动 `nmem-server.exe`（嵌入降级为 `local-hash-fallback`），写入 7 条合成记忆与 1 条合成线程后实测如下（测毕已停服）：

- **实际图谱规模**：`Data Transfer`（`format_version: 3`）导出显示底层实际包含 **9 类节点**、**13 类关系**与 **5 张 `content_store` 表**，多于早期概念文档所述的 7 类节点与 11 类边；全新数据目录初始化生成 `nowledge_graph_v2.db`（KuzuDB）、`content.db`、`usage_evidence.db`、6 个 `.lance` 索引表，并内置默认关闭的实验性 `HawDB`（`0.49.0`）。
- **实测生命周期（5 态 + 硬删除）**：`nodes/Memory.jsonl` 实际区分 `active`、`archived`（`unarchive` 可恢复）、`deprecated`（`is_latest: false`，`unarchive` 返回 HTTP `409`）、`superseded`（自动写入 `EVOLVES` 的 `replaces` 边，常规搜索仅返新版）与 `forgotten`（`forget --force`，`m show` 返 `404` 但 `relationships/HAS_LABEL.jsonl` 残留悬空边，而硬删除 `delete` 同步移除该边；两者 ID 均留在 `manifest.json` 与 `feed_events`）。另观察到连续改态后 `nmem stats` 的 `memory_breakdown` 存在短时统计滞后。
- **无 LLM 检索、FS 与 OKF 导出**：`--mode deep` 在无 LLM 时降级为 `3_strategy_hybrid` 正常返回；`nmem fs capabilities --json` 返回 `version: "0.9-preview"` 与 8 项 `deferred`（多出 `backlinks` 与 `diff`）；`GET /library/okf-export` 仅导出 3 条 `active` 记忆，`superseded` 与 `deprecated` 未导出为独立 `.md` 文件，仅在新记忆 frontmatter 中以 `supersedes` 回指旧 ID。

## 关键边界与局限 <a id="limits"></a>

- **闭源边界**：主程序与服务端为闭源商业发行，除 `community` 插件与独立开源的 `HawDB` 外无法从源码核验内部排序权重、后台提示词与事务细节。
- **文档与实测口径不一致**：`background-intelligence` 文档仍称后台智能须配远程 LLM，而 `fully-local-models` 称 `v0.10` 支持本地模型；文档描述的三态生命周期少于实测的 5 态 + 硬删除，且 `forget` 残留 `HAS_LABEL` 悬空边；`OKF` 文档称已替代条目会以 `superseded` 导出，而实测未生成独立 `.md`；在线 OpenAPI 标称 `0.9.15` 落后于本机 `0.10.139`（同为 303 路径）；`nmem export` / `import` 仍标注为实验性。
- **架构限制**：`OKF` 与 Markdown wiki 为单向快照；多设备同步为单主节点加多客户端，不支持对等合并；`Memory Links` 禁止跨 Space；多数外部宿主集成仍停留在提示词级 `guided`，缺少宿主强钩子。

## 对 nomos 的启示与分岔 <a id="implications"></a>

- **可观察事实**：Nowledge Mem 属于强写时预加工与后台级联路线（自动分类、抽取、`EVOLVES`、Crystal 合成），但在权限、覆盖、回滚与 `Crystal` 晋升上通过代码门控兜底，并以“写入入图、读时投影”生成 Wiki 与 FS 路径减少副本漂移。
- **与 nomos 架构的分岔（对照 [docs/design.md](../docs/design.md#first-principles)）**：
  1. **写时预加工 vs. 延迟预断**：Nowledge Mem 提前将当下模型判断写入全局实体图谱与自动 `EVOLVES` 边，适合跨工具个人记忆，但在概念边界互不相容的研究场景下可能过早抹平语境差异；nomos 选择底层原样留存、读时按需穿透。
  2. **自动晋升 vs. 显式归属分界**：Nowledge Mem 仅在 `Crystal` / `Rule` / `Skill` 设人工确认闸门，允许普通 `Memory` 主动写入与自动 `replaces`；nomos 坚持操作线索与显式引用严格二分、待审块与正式正文按显式结构分界。
  3. **单向累加置信度与衰减排序风险**：`Confidence score` 只增不减叠加 `Decay score` 的近期性权重，可能在长周期研究中系统性压制低频但关键的早期前提，这强化了 nomos 拒绝黑盒重排、坚持透明目录加旁路直搜的取舍。

## 待验证线索 <a id="open-checks"></a>

- 接入本地 LLM 端点（如 Ollama / LM Studio）后，核验后台智能与 `Deep mode` 是否完全不触发远程请求，并实测矛盾记忆下的自动 `EVOLVES` 与 `Confidence score` 排序变化。
- 单独核查 [index.md](index.md#retrieval-and-access) 中的 `HawDB`（重点关注单进程多模引擎、显式读预算报错与写时复制分支）。
