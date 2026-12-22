# 参考对象清单

按对象所属领域登记参考对象、外部链接与调研状态，作为仓库内外部链接的唯一归属。本清单独立于具体的探索文档，各探索文档按自身问题视域引用其中的对象。

- **优先级**（`核心` / `补充`）：表示研究投入批次，不代表项目质量或技术先进程度的排名。
- **状态**（`未读` / `已摘录` / `已调研` / `暂搁`）：表示当前仓库对该对象的调研进度。在 `research/` 中建立单对象笔记后，于 `来源` 列追加 ` / [笔记](../research/<slug>.md)`。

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
| HawDB | 项目 | 核心 | 未读 | 面向 Agent 负载的单进程嵌入式数据库，以 Rust 实现并采用 Apache-2.0 协议。在同一引擎内整合图结构、关系表、词法检索（BM25）与向量检索，提供参数化 Cypher 与 SQL 接口，支持只读快照隔离、显式行数与载荷预算（超限报错而非静默截断）以及写时复制分支（当前不支持分支合并、按时间点选源与远程复制）。由 Nowledge Labs 面向 Nowledge Mem 构建，可作为独立嵌入式库嵌入宿主进程使用（核验至 v0.51.0，2026-12）。 | [GitHub](https://github.com/nowledge-co/hawdb) / [官网](https://hawdb.ai) |
| LlamaIndex | 项目 | 补充 | 未读 | 文档接入、数据索引、查询引擎和 Agent 数据访问框架，可作为通用数据接入与 RAG 工程体系的参考。 | [LlamaIndex](https://github.com/run-llama/llama_index) |
| GraphRAG | 项目 | 补充 | 未读 | 从非结构化文本构建知识图谱，并通过图社区和全局摘要进行检索。适合作为图检索路线的研究样本。项目目前主要处于维护模式，不作为活跃框架推荐。 | [GraphRAG](https://github.com/microsoft/graphrag) |

## 跨层知识系统与 Agent 记忆

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Nowledge Mem | 项目 | 核心 | 已调研 | 本地优先、基于图谱的个人记忆与知识层，以 Trace、Unit、Crystal 为加工概念，产品面围绕对话线程、记忆、文档库与多来源综合的 Crystal 组织，经 MCP、CLI（`nmem`）与 REST API 跨 AI 工具同步、提炼与检索，并支持演化追踪、双时态检索与 Nowledge FS。主程序与服务端为闭源商业发行（含免费档、订阅与本地买断许可 Mem Vault），`nowledge-mem` 仓库仅含说明与示例，`community` 仓库维护开源集成插件（核验至 v0.10.139，2026-12）。 | [官网与文档](https://mem.nowledge.co/docs) / [GitHub（说明与示例）](https://github.com/nowledge-co/nowledge-mem) / [community](https://github.com/nowledge-co/community) / [笔记](../research/nowledge-mem.md) |
| Plinth / Beyond Retrieval | 文章 / 项目 | 核心 | 已摘录 | Yuu 讨论保留原始历史、组合操作原语与 Agent 参与知识演化的条件。文章以最小充分结构为探索方向，报告 Plinth 在 BEAM 和 CL-Bench 上的结果，未完整披露实现。 | [Beyond Retrieval](https://blog-tawny-five-72.vercel.app/essays/beyond-retrieval) |
| Misaka-Agent | 项目 | 补充 | 已摘录 | 面向人文社科的多智能体研究系统。按有向无环图组织任务，区分节点内补缺与另立分支，允许驳回、搁置与消解问题。 | [中文说明](https://github.com/Luciole-Studio/Misaka-Agent/blob/main/README.zh-CN.md) / [研究指南](https://github.com/Luciole-Studio/Misaka-Agent/blob/main/docs/guide/research.md) |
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
| Git | 项目 | 补充 | 已摘录 | 分布式版本控制系统，以对象保存内容、目录树和提交关系，引用可以移动。 | [Git](https://git-scm.com/) / [术语表](https://git-scm.com/docs/gitglossary) / [版本与路径](https://git-scm.com/docs/gitrevisions) / [差异与重命名检测](https://git-scm.com/docs/git-diff) |
| Event Sourcing | 模式 | 补充 | 未读 | 将状态的每次变更记录为不可变的只追加事件序列，通过重放事件历史重建当前或任意历史时刻的状态，并支持派生不同的读取视图。 | [Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) |
| 双时态数据模型 | 模型 | 补充 | 未读 | 在数据记录中同时区分事实在现实中成立的时间与事实被系统录入或修正的时间，支持追溯历史状态与事后更正。 | [Bitemporal History](https://martinfowler.com/articles/bitemporal-history.html) |

## 数学实践与发现方法

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| 刘徽《九章算术注》 | 典籍 | 补充 | 已摘录 | 《方田》圆田术注用内接多边形考察圆面积与周、径的关系，辨析周三径一的近似。 | [圆田术注录文](https://zh.wikisource.org/zh-hans/%E5%8A%89%E5%BE%BD%E5%89%B2%E5%9C%93%E8%A1%93) |
| History of Mathematics in China | 论文 | 补充 | 已摘录 | Karine Chemla 在 1998 年国际数学家大会论文中考察中国古代算法和证明，圆田术分析见第 792–793 页。 | [欧洲数学学会出版社](https://ems.press/content/book-chapter-files/27290) |
| 斯蒂文《论十进》 | 著作 | 补充 | 已摘录 | Simon Stevin，De Thiende，1585 年。第二部分第三题先按整数乘法求积，再将两个因数的末位标号相加，确定积的末位。 | [荷兰文原文，第 16–17 页](https://www.dbnl.org/tekst/stev001thie01_01/stev001thie01_01_0009.php) |
| 莱布尼茨《二进制算术阐释》 | 论文 | 补充 | 已摘录 | Explication de l’arithmétique binaire，载法国皇家科学院 1703 年度论文集，1705 年印行。以 0、1 记数，列举二进制加、减、乘、除的算例。 | [法文原文，GM VII 223–227](https://fr.wikisource.org/wiki/Leibniz-en.francais-Gerhardt.Math.1a7.djvu/Num%C3%A9ration.binaire) / [法英对照与出版说明](https://monadica.org/t/067-explication-de-l-arithmetique-binaire-1703-gm) |
| 莱布尼茨《普遍科学的开端与样例》 | 手稿 | 补充 | 已摘录 | 普遍科学计划的两份草稿，涉及以演算论证、组合与分析的发现技艺及实验方法。 | [拉丁文及英译，GP VII 57–60](https://monadica.org/t/2454-initia-et-specimina-scientiae-generalis-de-instauratione) |
| Leibniz’s Philosophy of Mind | 百科条目 | 补充 | 已摘录 | 斯坦福哲学百科的二手综述。第 3 节讨论普遍文字，并转引 1685 年《发现的技艺》中关于原始项的表述。 | [斯坦福哲学百科](https://plato.stanford.edu/entries/leibniz-mind/) |
| 黎曼《论作为几何学基础的假设》 | 演讲 | 补充 | 已摘录 | 1854 年就职演讲，考察多维流形上可能的度量关系和经验空间的几何假设。 | [Clifford 英译，MacTutor](https://mathshistory.st-andrews.ac.uk/Extras/Riemann_geometry/) |

## 认识、劳动与科学实践

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| 康德《判断力批判》 | 著作 | 补充 | 已摘录 | 导论第四节区分判断力的规定性运用与反思性运用。 | [Bernard 英译](https://www.gutenberg.org/files/48433/48433-h/48433-h.htm) |
| 黑格尔《精神现象学》 | 著作 | 补充 | 已摘录 | 导论第 79、85 段讨论否定所含的规定及认识尺度在检验中的变化。 | [导论英译](https://www.marxists.org/reference/archive/hegel/works/ph/phintro.htm) |
| 黑格尔《逻辑学》 | 著作 | 补充 | 已摘录 | 存在论中论无限进展的附释讨论有限与无限的反复交替，英译第 306 段起。 | [存在论英译](https://www.marxists.org/reference/archive/hegel/works/hl/hl150.htm) |
| 马克思《资本论》第一卷 | 著作 | 补充 | 已摘录 | 劳动过程一节考察人改变自然时自身能力的发展，以及劳动产品如何成为后续劳动的条件。 | [英译本第七章第一节](https://www.marxists.org/archive/marx/works/1867-c1/ch07.htm) |
| 维果茨基《心理学中的工具方法》 | 演讲 | 补充 | 已摘录 | 1930 年报告，以语言、计数、符号和图表等讨论心理工具怎样改变活动结构。 | [英译本](https://www.marxists.org/archive/vygotsky/works/1930/instrumental.htm) |
| 阿尔都塞《读〈资本论〉》导论 | 著作 | 补充 | 已摘录 | 以马克思阅读古典政治经济学为例，讨论问题式、可见性与症候阅读。 | [From Capital to Marx’s Philosophy](https://www.marxists.org/reference/archive/althusser/1968/reading-capital/ch01.htm) |
| Consistency from the Perspective of an Experimental Systems Approach to the Sciences and Their Epistemic Objects | 论文 | 补充 | 已摘录 | Hans-Jörg Rheinberger，2011 年。第 312 页讨论认识物与技术物在实验系统中的地位转换。 | [Manuscrito 原文](https://www.scielo.br/j/man/a/nkLPLcFWdXRWyXNQqbvzp6y/?format=pdf&lang=en) |
| Can Scientific Research Be Designed? | 论文 | 补充 | 已摘录 | Hans-Jörg Rheinberger，2021 年。讨论研究装置的设计以及实验结果的不可预期性。 | [gta Verlag 原文](https://assets.verlag.gta.arch.ethz.ch/api/assets/gta-data/gta/2022-09-22-142742--rheinberger-can-scientific-research-be-designed.pdf) |
| 许煜《论数码物的存在》 | 著作 | 补充 | 已摘录 | Yuk Hui，On the Existence of Digital Objects，2016 年。李婉楠译，上海人民出版社，2019 年。考察关系在技术系统中怎样取得物质形式，讨论客体间性、时间性、可编程的记忆与第三预存。页码据英文版。 | [中译本书目与目录](https://digitalmilieu.net/on-the-existence-of-digital-objects-cn/) / [导言，图 1](https://www.degruyterbrill.com/document/doi/10.5749/9781452949932-002/html) / [第三章，第 113–115、133、148–149 页](https://www.degruyterbrill.com/document/doi/10.5749/9781452949932-005/html) / [第四章，第 160、175–183 页](https://www.degruyterbrill.com/document/doi/10.5749/9781452949932-006/html) / [第六章，第 221 页](https://www.degruyterbrill.com/document/doi/10.5749/9781452949932-008/html) |
| 康德《纯粹理性批判》 | 著作 | 补充 | 已摘录 | 先验方法论第三章“纯粹理性的建筑术”开篇，A832/B860 起。讨论理念如何规定知识系统的整体形式和各部分的相互位置。 | [剑桥英译，章节节选](https://www.cambridge.org/core/books/abs/critique-of-pure-reason/architectonic-of-pure-reason/1BCCBDCD38265C887FEF9507730C32C6) |
| 马克思《〈政治经济学批判〉导言》 | 手稿 | 补充 | 已摘录 | 1857 年。第三节“政治经济学的方法”以人口为例，考察从抽象上升到具体的过程，区分思维中形成的总体与现实对象。 | [中译文](https://www.marxists.org/chinese/marx/marxist.org-chinese-marx-1860.htm) |

## 智力增强与计算反射

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Augmenting Human Intellect | 研究报告 | 补充 | 已摘录 | Douglas Engelbart，1962 年。将受过训练的人及其语言、人工制品与方法一并纳入智力增强研究。 | [A Conceptual Framework](https://dougengelbart.org/pubs/augment-3906-Framework.html) |
| A Research Center for Augmenting Human Intellect | 论文 | 补充 | 已摘录 | Douglas Engelbart 与 William English，1968 年。介绍研究团队使用和改造自身工作环境的实践。 | [原文](https://dougengelbart.org/pubs/augment-3954.html) |
| Reflection and Semantics in Lisp | 论文 | 补充 | 已摘录 | Brian Cantwell Smith 以 3-Lisp 探索对正在运行的计算状态作出可以操作的表征。 | [论文](https://ics.uci.edu/~jajones/INF102-S18/readings/17_Smith84.pdf) |
| Open Implementations and Metaobject Protocols | 教程 | 补充 | 已摘录 | Gregor Kiczales 与 Andreas Paepcke 讨论如何开放语言实现中的部分选择，第五章以多继承的优先次序为例。 | [讲义](https://cl-pdx.com/static/Kiczales-TUT95.pdf) |

## 压缩、预测与推理

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Hutter Prize | 竞赛 | 补充 | 已摘录 | 以发现数据规律的能力与智能密切相关为动机，在规定的资源条件下比较对维基百科样本的无损压缩成绩。 | [竞赛动机与规则](https://prize.hutter1.net/) |
| Language Modeling Is Compression | 论文 | 补充 | 已摘录 | Grégoire Delétang 等，2023 年。摘要说明预测模型与无损压缩器之间的转换，考察语言模型的压缩能力。 | [论文摘要](https://arxiv.org/abs/2309.10668) |
| Retrieval as Reasoning | 论文 | 补充 | 已摘录 | Haoliang Ming 等，2026 年。Self-Evolving Agent-Native Retrieval via LLM-Wiki。摘要介绍智能体如何在相互链接的页面之间搜索、阅读、追查并判断证据是否充分。 | [论文摘要](https://arxiv.org/abs/2605.25480) |

## 智能体工程

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| DeepSeek Harness | 项目 | 核心 | 已调研 | 智能体运行框架，分层维护子系统说明、包契约和历史格式记录，提供文档链接、源码声明与示例检查。 | [项目仓库](https://github.com/deepseek-ai/deepseek-harness/) / [笔记](../research/deepseek-harness.md) |

## 文本编排与编码

| 名称 | 类型 | 优先级 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- | --- |
| TEI P5 | 规范 | 补充 | 已摘录 | 文本编码指南，区分篇章的层级划分、标题、段落和目录指涉。 | [文本结构与章节目次](https://tei-c.org/release/doc/tei-p5-doc/en/html/DS.html) |
