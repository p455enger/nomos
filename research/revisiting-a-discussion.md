# 从交接稿回到原话，能找回什么？

## 摘要

[案例 001](../cases/001-top-down-bottom-up/case.md)中，第 3 轮回答同时谈到了推迟审批和修订理论前提。以后者为问题重读，读者需要看到这两项建议原来怎样连在一起。Nowledge Mem 区分完整线程和交接摘要，Obelisk 提供按消息标识回读及沿父消息追溯的接口。两条路径都受制于一件事，作交接时究竟留下了什么。

## 从一份简短的交接稿出发

> 第一版先保护原始记录，审批机制等试用后再定。

这是为说明回查过程写的转述，未用作实验输入。按这句话着手做原型，读者有了先后顺序。若要判断试用之后应该怎样修改研究原则，读者却无从知道[第 3 轮原回答](../cases/001-top-down-bottom-up/materials/dialogue.json#L123)还建议删去从未引发实际困难的条目。

按照[写入时加工与读取时重组的区分](../docs/tensions.md#L11)，摘要能节省再次阅读的精力，代价取决于以后还需不需要当初省去的内容。因而，比较两种系统时，先追问原话有没有留下，再看从交接稿能否找到它，最后看找回的上下文能说明什么。

## 同一次回查，两条路径

| 读者要做的事 | Nowledge Mem | Obelisk |
| --- | --- | --- |
| 确认还有哪些记录 | [宿主集成](nowledge-mem.md#L48)可以捕获完整会话，也可能仅交接摘要。先查实际采集方式。 | [会话记录、摘要和注册记忆](../.agents/skills/obelisk/references/retrieval-semantics.md)可以分别查询。先查来源会话中有哪些可见消息。 |
| 找到这项建议 | [检索结果](nowledge-mem.md#L32)若附来源指针，可据此定位线程。也可在该版本的 FS 接口里搜索线程文本并读取相邻行。 | [注册约定](../.agents/skills/obelisk/references/memory-workflow.md)要求记录来源消息范围。可从[记忆条目](../.agents/skills/obelisk/references/api-reference.md#L456)找到记录，再按消息标识定位。 |
| 核对建议回答了什么 | 线程窗口可供对读原问与回答。[记忆之间的替代、质疑关系](nowledge-mem.md#L24)描述提炼后条目的联系。未核实能否沿消息父链回查。 | [消息接口](../.agents/skills/obelisk/references/api-reference.md#L210)可按时间取邻近发言，也可沿父消息回溯。在有分支的记录里，这两种读法可能找到不同的上文。 |

假如只保存了开头那句话，再精确的定位也找不回被省去的建议。若完整线程仍在，找到[原问](../cases/001-top-down-bottom-up/materials/dialogue.json#L28)和原答，读者便能检查“试用工具”和“修订原则”怎样出现在同一次推论中。这是从摘要返回原文可能增加的证据。

## 找到原话以后，仍有哪些判断要做？

**谁作出了决定？** [第 6 轮](../cases/001-top-down-bottom-up/materials/dialogue.json#L58)足以证明研究者要求按给定路线找工具。即使找到紧随其后的设计建议，还要有采纳依据，才能把它记为项目决定。Nowledge Mem 的[综合记忆审阅](nowledge-mem.md#L22)针对合成结果，Obelisk 的[保存授权](../.agents/skills/obelisk/references/memory-workflow.md#L6)针对持久写入。判断一次确认覆盖哪些主张，仍须看被确认的内容。

**原话能给后来者提供什么？** 为回答同一个问题，读者可能需要补回原来省略的依据。[阅读实验方案](../experiments/README.md)只考察这个局部条件。案例中的研究者还改变了自己所问的问题。两种工具怎样提供原话，无法解释研究者为什么会转而质疑原来的分类。

## 依据与边界

2026-12-19 选取这两个对象，因为两者都能分别考察已有记录与派生记忆。仅做版本内的机制对照。Nowledge Mem v0.10.139 的依据来自[调研笔记](nowledge-mem.md)所列文档、集成契约及无模型隔离实测，[后台自动判定](nowledge-mem.md#L85)仍未验证。Obelisk 的依据是仓库所附接口说明和本机 `@obelisk-apps/cli` 0.5.0 的 `dist/core/src/query.js`，其中 `messages` 按 `parent_uuid` 递归回溯。

未将案例导入任一系统，未实测此类导出的兼容性、指针覆盖率和回查成本。两项实验直接控制读者能看到的文字，无法据此给产品排序。
