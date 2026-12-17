# 参考对象清单

按对象所属领域登记参考对象、外部链接与调研状态，作为仓库内外部链接的唯一归属。本清单独立于具体的探索文档，各探索文档按自身问题视域引用其中的对象。

- **优先级**（`核心` / `补充`）：表示研究投入批次，不代表项目质量或技术先进程度的排名。
- **状态**（`未读` / `已摘录` / `已调研` / `暂搁`）：表示当前仓库对该对象的调研进度。在 `studies/` 中建立单对象笔记后，于 `来源` 列追加 ` / [笔记](../studies/<slug>.md)`。

## 材料与证据

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| OAIS | 标准 | 核心 | 未读 | 数字信息长期保存的参考模型，研究信息包、保存责任、信息生命周期与访问机制。 | [ISO 14721](https://www.iso.org/standard/87471.html) |
| PREMIS | 标准 | 核心 | 未读 | 数字保存元数据标准，描述对象、事件、权利和责任主体，支持保存过程的可追溯性。 | [PREMIS](https://www.loc.gov/standards/premis/) |
| Dublin Core | 标准 | 核心 | 未读 | 通用资源描述元数据标准，提供跨领域资源描述的基础词汇。 | [DCMI Metadata Terms](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/) |
| METS | 标准 | 补充 | 未读 | 数字对象的描述、管理和结构元数据封装，适合研究复杂文献对象的组织方式。 | [METS](https://www.loc.gov/standards/mets/) |
| OAI-PMH | 标准 | 补充 | 未读 | 跨数字资源库的元数据收割协议，解决分布式资源库之间的元数据交换。 | [OAI-PMH](https://www.openarchives.org/pmh/) |
| IIIF | 标准 | 补充 | 未读 | 数字图像及复合文献对象的标准化访问与呈现协议。 | [IIIF APIs](https://iiif.io/api/) |

## 语义与知识组织

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| IFLA LRM | 标准 | 核心 | 未读 | 书目领域的实体关系概念模型，研究作品、表达、载体表现、单件等资源关系。 | [IFLA LRM](https://www.iflastandards.info/) |
| RDF / OWL | 标准 | 核心 | 未读 | 语义数据与形式化本体的基础规范，研究知识对象、关系及逻辑约束的表达。 | [RDF 1.1](https://www.w3.org/TR/rdf11-concepts/) / [OWL 2](https://www.w3.org/TR/owl2-overview/) |
| SKOS | 标准 | 核心 | 未读 | 知识组织系统的数据模型，支持分类法、主题词表、概念体系及其映射。 | [SKOS](https://www.w3.org/TR/skos-reference/) |
| IBIS | 方法 | 核心 | 未读 | 问题、立场、论据的论证组织模型，研究知识背后的判断、争论和决策过程。 | [IBIS: A Tool for All Reasons](https://www.cognexus.org/IBIS-A_Tool_for_All_Reasons.pdf) |
| BIBFRAME | 标准 | 补充 | 未读 | 基于 Linked Data 的书目描述模型，探索传统图书馆编目体系向语义网络的转变。 | [BIBFRAME](https://www.loc.gov/bibframe/) |
| CIDOC CRM | 标准 | 补充 | 未读 | 文化遗产领域的概念参考模型，研究跨领域实体、事件和关系的语义整合。 | [CIDOC CRM](https://cidoc-crm.org/) |
| PROV-O | 标准 | 补充 | 未读 | W3C 来源溯源本体，描述实体、活动、参与者及其生成、使用关系。 | [PROV-O](https://www.w3.org/TR/prov-o/) |
| ATMS | 论文 / 方法 | 补充 | 未读 | 基于假设的真值维护系统，通过显式管理假设集合及其依赖关系，支持在存在矛盾的信息下同时维持多个语境并避免大规模回溯。 | [An assumption-based TMS (1986)](https://doi.org/10.1016/0004-3702%2886%2990080-9) |
| AGM | 理论 | 补充 | 未读 | 信念修正逻辑的经典形式化框架，围绕扩展、收缩与修正三类操作及最小变更原则，研究面对新信息或矛盾时信念集合的调整规律。 | [SEP: Logic of Belief Revision](https://plato.stanford.edu/entries/logic-belief-revision/) |

## 检索与知识访问

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| BM25 / Full-text Search | 方法 / 项目 | 核心 | 未读 | 低成本、确定性的全文检索基础。仍然是 LLM 检索体系的重要组成部分，可作为向量检索和语义检索的基础对照。 | [Apache Lucene](https://lucene.apache.org/) |
| RAG | 论文 | 核心 | 未读 | 外部知识检索与生成模型的结合范式，研究知识访问与上下文注入机制。 | [Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401) |
| PageIndex | 项目 | 核心 | 未读 | 以文档层级树为索引，让 LLM 通过推理导航文档，而不是完全依赖向量相似度检索。 | [PageIndex](https://github.com/VectifyAI/PageIndex) |
| Obelisk | 项目 | 核心 | 已摘录 | 将不同 Agent 的历史交互统一索引到 SQLite，提供全文搜索和 SQL 查询接口，让 Agent 自主检索历史证据。 | [Obelisk](https://github.com/tommy0103/obelisk) |
| 典鲸（Dianjing / WhalEX） | 项目 | 核心 | 已摘录 | 面向多语种历史文献的数智文献平台与只读 MCP 接口。通过库、系列、目录区间、摘要、字面检索与原页 OCR 的分层访问，显式区分一手原页与派生摘要、长编及历史对话，并在返回结果中标明页码语义、索引覆盖度与权限边界。 | [南京大学数智文献实验室](https://www.digitalilab.cn/) |
| LlamaIndex | 项目 | 补充 | 未读 | 文档接入、数据索引、查询引擎和 Agent 数据访问框架，可作为通用数据接入与 RAG 工程体系的参考。 | [LlamaIndex](https://github.com/run-llama/llama_index) |
| GraphRAG | 项目 | 补充 | 未读 | 从非结构化文本构建知识图谱，并通过图社区和全局摘要进行检索。适合作为图检索路线的研究样本。项目目前主要处于维护模式，不作为活跃框架推荐。 | [GraphRAG](https://github.com/microsoft/graphrag) |

## 跨层知识系统与 Agent 记忆

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Nowledge Mem | 项目 | 核心 | 未读 | 以 Trace、Unit、Crystal 为知识加工结构，整合跨 AI 工具的原始经验、知识提炼、图谱关联和持续综合。 | [Nowledge Mem](https://github.com/nowledge-co/nowledge-mem) |
| Plinth / Beyond Retrieval | 文章 / 项目 | 核心 | 已摘录 | 从历史检索扩展到持续学习，研究如何通过最小充分结构使 Agent 从历史经验中形成和修正知识。文中包含原型 Plinth 以及 BEAM、CL-Bench 两项评测。 | [Beyond Retrieval](https://blog-tawny-five-72.vercel.app/essays/beyond-retrieval) |
| Letta / MemGPT | 项目 | 核心 | 未读 | Stateful Agent 架构，研究分层记忆、上下文管理、Agent 自主管理记忆及持续运行。 | [Letta](https://github.com/letta-ai/letta) |
| Mem0 | 项目 | 核心 | 未读 | 面向 Agent 的记忆基础设施，研究自动记忆提取、更新、检索及跨会话持久化。 | [Mem0](https://github.com/mem0ai/mem0) |
| Graphiti / Zep | 项目 | 核心 | 未读 | 时间知识图谱，研究事实有效期、历史变化、来源追溯和增量知识更新。 | [Graphiti](https://github.com/getzep/graphiti) |
| A-MEM | 项目 | 核心 | 未读 | 将 Zettelkasten 思想引入 Agent Memory，研究记忆原子化、动态关联和自组织。 | [A-MEM](https://github.com/agiresearch/A-mem) |

## PKM 实践

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Zettelkasten | 方法 | 核心 | 未读 | 原子化知识单元与关联网络，研究知识如何通过连接产生新的思想。重点参考其知识单元、标识、关联和结构演化思想，不照搬人工维护流程。 | [Zettelkasten Method](https://zettelkasten.de/overview/) |
| PARA | 方法 | 核心 | 未读 | Projects、Areas、Resources、Archives，按照行动性组织信息。重点参考其项目中心的信息组织方式，以及不同时间尺度的资源管理逻辑。 | [PARA](https://fortelabs.com/blog/para/) |

## 版本与轨迹

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Git | 项目 | 补充 | 未读 | 分布式版本控制系统，通过快照、分叉、指针、提交历史与差量记录文本演化轨迹。 | [Git](https://git-scm.com/) |
| Event Sourcing | 模式 | 补充 | 未读 | 将状态的每次变更记录为不可变的只追加事件序列，通过重放事件历史重建当前或任意历史时刻的状态，并支持派生不同的读取视图。 | [Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) |
| 双时态数据模型 | 模型 | 补充 | 未读 | 在数据记录中同时区分事实在现实中成立的时间与事实被系统录入或修正的时间，支持追溯历史状态与事后更正。 | [Bitemporal History](https://martinfowler.com/articles/bitemporal-history.html) |
