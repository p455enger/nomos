---
kind: reference
lang: zh
verified_at: "2026-12-22"
description: "DeepSeek Harness 本地源码树 da0d9842 的文档分层归属、链接与源码等价检查、持久化变更前驱链及局部历史函数运行实测笔记。"
---

# DeepSeek Harness

- **考察版本与范围**：2026-12-21 至 2026-12-22 核对本地源码树 `da0d9842537f4ce472691d53ad9467eaa5a0b0a8` 的维护文档、历史 Session 格式、持久化变更记录、Markdown 链接、源码等价声明与代码示例检查脚本；另在 2026-12-22 取历史提交运行局部校验函数。外部链接统一见 [index.md](index.md#agent-engineering)。
- **未覆盖范围**：未运行该仓库完整测试套件，未验证远端标签或 PR 的网络可达性，未运行完整日志读写、插件、模型请求、文件恢复或截断链路。

## 核心机制 <a id="mechanisms"></a>

### 分层归属与四类确定性检查 <a id="tier-and-checks"></a>

- **单一归属导航**：`docs/AGENTS.md` 以 “The tier taxonomy: one home per fact” 规定每项事实只在一个权威层维护，其余层链接过去。例如日志上传由 `docs/architecture.md` 指向 `docs/subsystems/session.md`，再把失败与释放行为交由 `packages/session/session-log-deepseek/README.md#upload-exclusions` 承担。
- **链接与锚点检查**：`scripts/verify-md-links.ts` 的 `documentAnchors` 收集标题锚点与显式 HTML 标识，校验相对路径存在性与 Markdown 片段可达性（含同页链接），不核对正文论证，也不检查非 Markdown 文件的片段；`scripts/verify-doc-refs.ts` 另查源码中可识别的文档路径。
- **历史引用约束**：`docs/AGENTS.md` 约定当前文件用相对路径，历史引用改用标签或 PR 号；`scripts/verify-repository-references.ts` 用本地 Git 对象校验提交哈希候选，纯数字或歧义前缀不视为提交。
- **源码符号与示例编译检查**：`scripts/type-equiv.manifest.json` 将子系统文档中的声明块与源码文件绑定，`scripts/verify-type-equiv.ts` 比较声明结构与 JSDoc（忽略空白与普通注释），`scripts/doc-typecheck.ts` 按目标环境编译文档中的 TypeScript 示例块。

### 持久化变更记录与前驱链 <a id="persistence-chain"></a>

在 `docs/persistence-changes/2026-11-09-sdk-prompt-time-zone.zh.md` 中，页首 YAML 的 `kind: persistence-change` 仅标明文档模板，正文声明块则逐项记录 `root`、`previous`、变更后摘要与 `decision: same-version`。`scripts/persistence-changes.ts` 的 `parseDocument` 以记录标识与 `root` 定位节点，核对 `after` 与快照一致，沿 `previous` 查前驱并拒绝缺失、成环或同一根上的分叉。配套 Agent Note 解释了逐项关联前驱的原因：若把所有确认绑到单一总摘要，无关事件的改动也会使已审确认集体失效。

沿 `event:user/message` 的 `previous` 回查前一条同版本决定（`2026-11-05-timeline-priority-notice`）可见：机械链条能精确定位哪次决定承接哪次决定，但两条决定各自依赖的兼容性前提（保留陌生消息来源 vs. 忽略未知可选字段）仍须分别阅读正文确认。

### 历史版本局部运行实测 <a id="historical-replay"></a>

取引入优先级通知前的 `7d690b9689`、引入 SDK 时区前的 `71ce86fae6` 与引入时区后的 `dca075e2a2` 三个提交，在内存中提取并运行 `event:user/message` 的来源校验与关系校验函数，并构造一处“旧版拒读无 `rpcId` 的带时区用户消息”的试改：

| 同一组中放什么 | 三个原版 | 试改后 |
| --- | --- | --- |
| 单条优先级通知 | 通过 | 通过 |
| 单条不带时区的 SDK 提示，或在其后加通知 | 通过 | 通过 |
| 单条带时区的 SDK 提示 | 通过 | 拒绝 |
| 带时区的 SDK 提示与通知（两个次序分别试） | 均通过 | **整组均被拒绝** |
| 带时区且有字符串 `rpcId` 的用户消息 | 通过 | 通过 |

结合 `packages/session/session-persistence-jsonl/src/format.ts` 的 `SessionLogScanner.finish()` 调用关系可见：校验抛错会导致整份日志扫描失败，使原本单独可读的通知也随整份日志不可读，仅说“拒读该条消息”不足以区分“跳过单条”与“整组失败”。

<details>
<summary>局部核对的输入、步骤与未覆盖范围</summary>

使用 Node.js 26.13.1 与 TypeScript 编译器，从 `git show <版本>:<路径>` 按声明名提取来源校验、关系校验、消息还原和时区取值函数及其分支依赖，在内存中运行七组构造事件（`user/message`、`surfaceOp: 'append'`，组合无时区 `user`、带时区无 `rpcId` 的 `user`、`timeline-priority` 通知、带 `rpcId` 与时区的 `user` 四种来源）。原版中仅带 `rpcId` 对照在三版均返回 `Europe/London`，无 `rpcId` 带时区提示仅在 `dca075e2a2` 返回该值；试改后仅预期拒绝的组抛出 `SessionFormatError`。整份 JSONL 扫描失败的后果系据调用处代码推断，未运行端到端日志读写或恢复流程。

</details>

## 关键边界与局限 <a id="limits"></a>

- **行号限制取决于维护方式**：`scripts/persistence-formats.ts` 与 `scripts/persistence-source-metadata.ts` 在历史格式说明中拒绝带行号的源码路径，但 `scripts/gen-cordis-catalog.ts` 的自动生成区显式包含 `file:line`（源码移动后重新生成即可），不能将局部禁止行号的规则机械推广至所有生成产物。
- **单一后继约束仅适用于线性格式演进**：`persistence-changes` 拒绝同一前驱分叉，适合受控的格式版本演进，但不适合要求保留多元竞争解释的开放研究场景。

## 对 nomos 的启示与分岔 <a id="implications"></a>

- **可复用经验**：将“单一事实归属”、“`kind` 与模板 1:1 绑定”、“显式锚点与相对链接校验”以及“按节点而非整仓总摘要追踪变化”引入 nomos 仓库自身维护规范与 [docs/spec.md](../docs/spec.md) 的按需比对设计。
- **关键分岔**：DSH 面向大型多包工程仓，其包级生成目录、双语即时同步门控与单链格式演进约束超出了 nomos 当前单仓研究期需求；且程序能精确校验结构对应，但自然语言中的主语、限定与论证用途是否保持仍须交由研究者核对。

## 待验证线索 <a id="open-checks"></a>

- 尚未实测“锚点与标题不变但内容语义已变”以及“历史标签缺失”在完整工作流中的读者核对代价，该问题移交 [实验 01](../experiments/01-reference-gate/README.md) 检验。
