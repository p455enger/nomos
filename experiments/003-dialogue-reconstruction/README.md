# 实验 003 · 一句话究竟是谁说的？

在[第 2 轮](../../cases/001-top-down-bottom-up/materials/dialogue.json#L18)，研究者问项目是不是隐含某种设计哲学，末尾留了一种可能，“又或是没有”。直接搜索导出文件中标为模型的消息，也会找到这五个字。对读[回答正文](../../cases/001-top-down-bottom-up/materials/dialogue.json#L117)，里面没有这句话。

这项核验最初服务于[两项阅读实验](../README.md)。发言者一旦认错，后来者对谁提出、谁接受某个观点的判断就失去了可靠的对照。

## 预览怎样进入了回答

2026-12-19，逐轮检查[案例 001 的导出文件](../../cases/001-top-down-bottom-up/materials/dialogue.json)。十条模型消息都能拆成界面标签、与 `canvas` 一致的回答正文和一段提问预览。每条用户消息也包含同一预览，完整提问紧随其后。九轮的预览与提问完全相同。第 7 轮的预览有换行和省略号，提问末尾仍可从用户消息取回。

[读取程序](reconstruct.ts)逐轮比对这两处预览，另行核对两处回答。预览和正文无法对应时停止。第 7 轮仅在比较预览前缀时忽略换行，输出保留完整提问。以下五个短语是读过样本后挑选的例子，数字为命中的轮次。

| 短语 | 提问正文 | 原始模型条目 | 回答正文 |
| --- | --- | --- | --- |
| 又或是没有 | 2 | 2 | 无 |
| 参考原则 | 3 | 3 | 无 |
| 如何评估 | 9 | 9 | 无 |
| 研究方法 | 无 | 10 | 10 |
| 工程方法 | 无 | 无 | 无 |

前三行表明消息角色可以把预览误计为回答。后两行提醒读者，讨论里出现过“研究方法”这个词，单凭“工程方法”没有命中，仍不能判定双方没有谈过工程方法。这里不估计一般的误归属率。

## 怎样复核

在 Windows、Node.js 26.13.1 上核对。以下命令依次输出完整报告、前六轮文字和第 7 轮带消息标识的记录。JSON 中的 `user_id`、`assistant_id` 及 `canvas_index` 可定位到原件。

```powershell
node experiments/003-dialogue-reconstruction/reconstruct.ts
node experiments/003-dialogue-reconstruction/reconstruct.ts --format text --through 6
node experiments/003-dialogue-reconstruction/reconstruct.ts --format json --round 7
node --test experiments/003-dialogue-reconstruction/reconstruct.test.ts
```

程序只接受这一份 `combined` 导出（SHA-256 为 `01cfcf1966fa4bb8ac3d1a7bda533d60a17697b139b585bda72a6cf52d097a73`）。两个字段来自同一次导出，互校只能确认文件内部的对应关系。原图只留下两个文件名，所附文档只留下标签，原界面排版也无法还原。[研究者后来的回忆](../../cases/001-top-down-bottom-up/materials/recollection.md)独立存放，未加入逐轮文本。
