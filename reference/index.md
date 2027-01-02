---
kind: doc
lang: zh
description: "nomos 外部参考对象与外链唯一归属索引，覆盖检索与记忆系统、版本与开放实现、文本连贯性与阅读证据及研究协作对照来源。"
---

# 外部参考索引

本页集中维护当前 V1 架构、文本与阅读研究以及研究协作提案实际引用的外部对象、外部链接、核验状态与单对象实测笔记入口。其余文档一律引用规范名称或本页锚点，不重复复制外链清单。

- **状态**（`未读` / `已摘录` / `已调研`）：表示仓库对该对象的核验进度；建立单对象实测笔记后于来源列追加同目录相对链接。

## 检索与知识访问 <a id="retrieval-and-access"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| BM25 / Full-text Search | 方法 / 项目 | 未读 | 低成本、确定性的全文检索基础，可作为向量检索和语义检索的基础对照。 | [Apache Lucene](https://lucene.apache.org/) |
| RAG | 论文 | 未读 | 外部知识检索与生成模型的结合范式，研究知识访问与上下文注入机制。 | [Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401) |
| PageIndex | 项目 | 未读 | 以文档层级树为索引，让 LLM 通过推理导航文档，而非完全依赖向量相似度检索。 | [PageIndex](https://github.com/VectifyAI/PageIndex) |
| Retrieval as Reasoning | 论文 | 已摘录 | Haoliang Ming 等，2026 年。介绍智能体在互联页面间搜索、阅读、追查并判断证据充分性的原生检索范式。 | [论文摘要](https://arxiv.org/abs/2605.25480) |
| Obelisk | 项目 | 已摘录 | 将不同 Agent 的历史交互统一索引到 SQLite，提供全文搜索、SQL 查询与 USF 便携导出。 | [Obelisk](https://github.com/tommy0103/obelisk) |
| 典鲸（Dianjing / WhalEX） | 项目 | 已摘录 | 面向多语种历史文献的数智文献平台与只读 MCP 接口，显式区分一手原页与派生摘要并标明覆盖度与权限边界。 | [南京大学数智文献实验室](https://www.digitalilab.cn/) |
| HawDB | 项目 | 未读 | 面向 Agent 负载的 Rust 单进程嵌入式数据库（Apache-2.0），整合图、关系表、BM25 与向量检索，支持只读快照隔离、显式预算报错与写时复制分支（核验至 v0.51.0，2026-12）。 | [GitHub](https://github.com/nowledge-co/hawdb) / [官网](https://hawdb.ai) |

## 跨层知识系统与 Agent 记忆 <a id="memory-and-knowledge"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| Nowledge Mem | 项目 | 已调研 | 本地优先、基于图谱的个人记忆与知识层，以 Trace、Unit、Crystal 组织对话、记忆、文档库与综合结论，经 MCP、CLI 与 REST API 同步与检索（核验至 v0.10.139，2026-12）。 | [官网与文档](https://mem.nowledge.co/docs) / [GitHub（说明与示例）](https://github.com/nowledge-co/nowledge-mem) / [community](https://github.com/nowledge-co/community) / [笔记](nowledge-mem.md) |
| Plinth / Beyond Retrieval | 文章 / 项目 | 已摘录 | 讨论保留原始历史、组合操作原语与 Agent 参与知识演化的条件，以最小充分结构为探索方向。 | [Beyond Retrieval](https://blog-tawny-five-72.vercel.app/essays/beyond-retrieval) |
| Misaka-Agent | 项目 | 已摘录 | 面向人文社科的多智能体研究系统，按有向无环图组织任务并区分节点内补缺、另立分支、驳回与搁置。 | [中文说明](https://github.com/Luciole-Studio/Misaka-Agent/blob/main/README.zh-CN.md) / [研究指南](https://github.com/Luciole-Studio/Misaka-Agent/blob/main/docs/guide/research.md) |

## 版本与轨迹 <a id="version-and-trace"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| Git | 项目 | 已摘录 | 分布式版本控制系统，以对象保存内容、目录树和提交关系，支持 worktree 并行工作树与钩子门控。 | [Git](https://git-scm.com/) / [术语表](https://git-scm.com/docs/gitglossary) / [版本与路径](https://git-scm.com/docs/gitrevisions) / [差异与重命名检测](https://git-scm.com/docs/git-diff) / [工作树](https://git-scm.com/docs/git-worktree) / [钩子](https://git-scm.com/docs/githooks) |

## 智能体工程 <a id="agent-engineering"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| DeepSeek Harness | 项目 | 已调研 | 智能体运行框架，分层维护子系统说明、包契约、Agent Notes 与历史格式记录，提供链接、源码等价与双语配对检查。 | [项目仓库](https://github.com/deepseek-ai/deepseek-harness/) / [笔记](deepseek-harness.md) |

## 智力增强与开放实现 <a id="open-implementations"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| Augmenting Human Intellect | 研究报告 | 已摘录 | Douglas Engelbart，1962 年（及 1968 年实践报告）。将受过训练的人、语言、人工制品与工作环境改造纳入统一框架。 | [A Conceptual Framework (1962)](https://dougengelbart.org/pubs/augment-3906-Framework.html) / [Research Center (1968)](https://dougengelbart.org/pubs/augment-3954.html) |
| Open Implementations and Metaobject Protocols | 教程 | 已摘录 | Gregor Kiczales 与 Andreas Paepcke，1995 年。讨论如何开放底层实现的部分策略选择同时维持核心机制边界。 | [讲义](https://cl-pdx.com/static/Kiczales-TUT95.pdf) |

## 文本结构、连贯性与阅读证据 <a id="text-and-reading"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| TEI P5 | 规范 | 已摘录 | 文本编码指南，区分篇章的层级划分、标题、段落和目录指涉。 | [文本结构与章节目次](https://tei-c.org/release/doc/tei-p5-doc/en/html/DS.html) |
| reader-anchored-writing | 项目 / 综述 | 已摘录 | 将读者预期、连贯性与修辞关系研究转化为写作审查测试的证据汇编，区分“作者线性工作轨迹”与“读者理解结构”。 | [evidence.md](https://github.com/D9N0042/reader-anchored-writing/blob/main/references/evidence.md) |
| The Science of Scientific Writing | 论文 | 已摘录 | Gopen & Swan，1990 年（*American Scientist*, 78(6), 550–558）。论述读者依赖主题位、重音位等结构线索解读文本，线性记录思路常掩盖概念与逻辑断层。 | [证据摘要（reader-anchored-writing）](https://github.com/D9N0042/reader-anchored-writing/blob/main/references/evidence.md) |
| Are Good Texts Always Better? | 论文 | 已摘录 | McNamara、Kintsch、Songer & Kintsch，1996 年（*Cognition and Instruction*, 14(1), 1–43）。区分文本表层记忆与情境模型，说明强全局标题配弱局部连接易制造理解假象，以及高知识读者的反连贯学习效应与委派阅读代价。 | [证据摘要（reader-anchored-writing）](https://github.com/D9N0042/reader-anchored-writing/blob/main/references/evidence.md) |
| Rhetorical Structure Theory | 论文 | 已摘录 | Mann & Thompson，1988 年（*Text*, 8(3), 243–281）。以不对称核心—卫星关系刻画篇章组织，指出修辞关系缺少可靠的形式标记、纯句法检查无法替代语义判断。 | [证据摘要（reader-anchored-writing）](https://github.com/D9N0042/reader-anchored-writing/blob/main/references/evidence.md) |

## 研究积累、考订与教学 <a id="research-practice"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| 顾炎武《日知录》 | 著作 | 已摘录 | 自记述三十余年间的记取、改定与删削，初刻自序述旧本流通后的增改与求教。 | [自记](https://zh.wikisource.org/wiki/日知錄_%28四庫全書本%29/自記) / [初刻自序](https://zh.wikisource.org/wiki/初刻日知錄自序) |
| 司马光《资治通鉴考异》 | 著作 | 已摘录 | 卷一周纪列举燕文公称谓的异说，说明采用《世家》的理由。 | [卷一](https://zh.wikisource.org/wiki/資治通鑑考異/卷01) |
| Cognitive Apprenticeship | 论文 | 已摘录 | Collins、Brown 与 Holum，1991 年。讨论示范、指导、提供支持与逐渐撤除支持。 | [认知学徒制](https://www.aft.org/ae/winter1991/collins_brown_holum) |
| Reading Like a Historian | 项目 | 已摘录 | 围绕历史问题组织多份史料，练习考察出处、语境与相互印证关系。 | [课程与材料](https://www.inquirygroup.org/history-lessons) |
| Darwin Correspondence Project | 项目 | 已摘录 | 整理达尔文通信，为不同年龄的学生和大学教学提供学习材料。 | [通信档案](https://www.darwinproject.ac.uk/) / [教学资源](https://www.darwinproject.ac.uk/learning-resources) |

## 开放贡献与共同维护 <a id="open-contribution"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| Polymath | 项目 | 已摘录 | Gowers 于 2009 年记录公开评论、协作证明与后续问题。 | [Polymath1 进展与讨论](https://gowers.wordpress.com/2009/03/10/problem-solved-probably/) |
| The Stacks Project | 项目 | 已摘录 | 用稳定标签引用可移动的数学条目，接受纠错、邮件与合并请求。 | [标签](https://stacks.math.columbia.edu/tags) / [贡献方式](https://stacks.math.columbia.edu/contribute) |
| Octopus | 项目 | 已摘录 | 研究问题、方法、结果、解释和同行评审等可以分别发表并相互连接。 | [发表与署名](https://www.octopus.ac/about) |

## 研究工作区与人机协作 <a id="research-workspaces"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| AIPOCH Open-Science | 项目 | 已摘录 | 用 `.science` 包交换会话分支、文件版本与证据，支持只读导入和派生可写副本。 | [研究包指南](https://aipoch.com/docs/guides/research-packages/) / [项目](https://github.com/aipoch/open-science) |
| RKA Core | 项目 | 已摘录 | 本地优先的研究记录系统，关联观察、决定、失败、主张及其证据与审阅状态。 | [项目说明](https://github.com/rka-project/rka-core) |
| Discourse Graphs | 项目 | 已摘录 | 以问题、主张和证据组织协作，提供 Roam 和 Obsidian 插件。 | [项目与协议进展](https://discoursegraphs.com/) |
| Git for Research | 项目 | 已摘录 | 从 Markdown、PDF 与 ChatGPT 导出材料建立可分支的版本库，辅助审查主张和证据变化。 | [项目说明](https://github.com/CodedStars-hub/git-for-research) |
| F(AI)2R | 论文 | 已摘录 | Krebs，2026 年预印本。以论文本身为案例，用 PROV-O 扩展记录人机贡献和人工核验。 | [Who Did What, and Who Checked?](https://arxiv.org/abs/2607.25637) |

## 选区、交换与同步 <a id="exchange-mechanisms"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| Zotero | 项目 | 已摘录 | 将批注加入笔记并返回 PDF 原页，支持群组文献库。 | [阅读器与笔记](https://www.zotero.org/support/pdf_reader) / [群组](https://www.zotero.org/support/groups) |
| Web Annotation Data Model | 标准 | 已摘录 | W3C 批注数据模型，文本引文选择器可记录原句及前后文。 | [规范](https://www.w3.org/TR/annotation-model/) |
| IIIF | 标准 | 未读 | 数字图像与复合文献对象的标准化访问与二维区域（`xywh`）寻址协议。 | [IIIF APIs](https://iiif.io/api/) |
| RO-Crate | 规范 | 已摘录 | 将研究材料与元数据打包，另有描述计算工作流运行过程的扩展。 | [规范入口](https://www.researchobject.org/ro-crate/) / [Workflow Run RO-Crate](https://www.researchobject.org/workflow-run-crate/) |
| PROV-O | 标准 | 未读 | W3C 来源溯源本体，描述实体、活动、参与者及其生成与使用关系。 | [PROV-O](https://www.w3.org/TR/prov-o/) |
| Automerge | 项目 | 已摘录 | 支持离线修改、并发合并与版本历史的本地优先同步引擎。 | [项目说明](https://automerge.org/) |

## 研究交接、阅读与续作评估 <a id="research-evaluation"></a>

| 名称 | 类型 | 状态 | 简介 | 来源 |
| --- | --- | --- | --- | --- |
| AIPOCH Open-Science: An Open-Source AI Research Workbench with Reproducible .science Packages | 论文 | 已摘录 | Ouyang 等，2026 年预印本。比较研究包与普通目录中的证据定位，另查导入与派生行为。 | [研究设计与结果](https://arxiv.org/html/2610.17110v1) |
| From Traces to Work Representations（PARSE） | 论文 | 已摘录 | Zheng 等，2026 年预印本。比较用户返回智能体任务时阅读成果与理由、周期性摘要的效果。 | [实验与限制](https://arxiv.org/html/2612.01143v1) |
| The Last Human-Written Paper: Agent-Native Research Artifacts（ARA） | 论文 | 已摘录 | Liu 等，2026 年预印本。考察保留探索历史对问答、复现与智能体继续探索的影响。 | [研究与案例](https://arxiv.org/html/2604.24658v3) |
| ARIES | 论文 | 已摘录 | D’Arcy 等，ACL 2024。配对真实审稿意见和相应论文改动，评测模型的对应识别与修改能力。 | [论文](https://aclanthology.org/2024.acl-long.377/) |
