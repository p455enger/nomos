# DeepSeek Harness

2026-12-21，按[登记簿中的项目](../docs/references.md#智能体工程)核对本地源码树 `da0d9842537f4ce472691d53ad9467eaa5a0b0a8`。初查维护文档、历史 Session 格式、持久化变更记录、Markdown 引用、声明和代码示例。2026-12-22 补查[两个变更前后的消息读取](#一条通知能通过校验整份日志呢)，仅该节另取历史版本运行局部函数。未运行该仓库的测试套件，也未验证远端标签或 PR 的可达性。

## 定位与核心机制

**当前文档指向承担说明责任的位置。** `docs/AGENTS.md` 的 “The tier taxonomy: one home per fact” 要求每项事实有一个归属，其他层链接过去。以日志上传为例，`docs/architecture.md` 的 Session 条目把读者引向子系统说明。`docs/subsystems/session.md` 解释 `registerExclusion()` 的作用，再把失败和释放行为交给 `packages/session/session-log-deepseek/README.md#upload-exclusions`。同一目录下的 `session-reference.md` 通过文件路径列出源码，又用 `cordis-primer.md#dispatch-modes` 指向专门解释调度模式的章节。

**链接检查有明确的覆盖范围。** `scripts/verify-md-links.ts` 的 `documentAnchors` 收集标题生成的锚点及显式 HTML 标识。相对路径先查目标存在，Markdown 片段再查有无对应锚点，同页链接也在内。检查没有核对标题下的论证。非 Markdown 文件的片段不经过这一层。`scripts/verify-doc-refs.ts` 另查包源码中能识别的文档路径。

**历史资料另交代版本。** `docs/AGENTS.md` 的 “Repository references” 约定当前文件用相对路径，历史用标签或 PR 号。`scripts/verify-repository-references.ts` 的 `repositoryCommits` 用本地 Git 对象核对提交标识候选。纯数字、歧义前缀、本地缺失的对象等不能由此确认为某个提交。替代引用能否确定唯一的历史状态，还要看所给上下文。`docs/persistence-changes/historical-formats/v3.md` 以 PR #4320、分支、日期和提交标题共同指明初始树，特意将其与最终合并和发布区分开。

**源码符号另有可执行的核对。** `scripts/type-equiv.manifest.json` 将子系统文稿里的 `SessionLogUploadRequest` 与 `packages/session/session-log-deepseek/src/types.ts` 的同名声明绑定。`scripts/verify-type-equiv.ts` 比较声明结构与 JSDoc，略去空白和普通注释，公开类接口可以按 `public-api` 的投影比较。`scripts/doc-typecheck.ts` 的 `compileBlocks` 则按不同环境编译纳入检查的 TypeScript 示例，另计显式豁免。两项检查分别回答声明能否对应、示例能否编译。

## 一处声明要连同哪一段说明读？

在 `docs/persistence-changes/2026-11-09-sdk-prompt-time-zone.zh.md`，SDK 发来的提示可以多记一项可选的时区。记录沿用原有的 Session 格式版本。想核对这次决定，可以在同一份文件里依次查三件事。

- **这是什么记录？** 页首 YAML 的 `kind: persistence-change` 标明文档种类。正文的声明块为各项变更记录前驱、变更后的摘要与 `decision: same-version`。两处 YAML 各有用途。
- **为什么可以沿用？** “兼容性”一节说明，旧读取器忽略不带 `rpcId` 的 `clientTimeZone`，新读取器遇到不带时区字段的旧 SDK 提示仍报告时区不可用。“验证”一节记录实际检查过的情形。只拿到 `same-version` 还无法复述这一判断的条件。
- **换一项变更，哪些确认仍可用？** `.agents/notes/implemented/process/2026-09-11-persistence-type-history.zh.md` 的“考虑过的替代方案”解释了为什么逐项关联历史。把所有确认都绑到一个总摘要，无关事件的改动也会使已经审过的确认失效。要核对这项设计取舍，须从单次确认再追到当时比较过的办法。

模板 `.agents/skills/dsh-doc-writing/templates/persistence-change.md` 给上述声明、兼容性和验证各留位置。`scripts/persistence-changes.ts` 中的 `parseDocument` 核对页首种类与声明，历史检查沿前驱查相应的类型变更并比对摘要。程序据此辨认哪项确认对应哪次改变。要判断记录所说的旧读取器行为是否属实，还要查实现与测试。这里只核对了该记录、模板和检查逻辑。

### 沿同一类消息回查上一次决定

时区记录中 `event:user/message` 的 `previous` 指向 `2026-11-05-timeline-priority-notice`。取同目录下该记录的中文稿，两处均声明 `decision: same-version`。以下只比较两份说明给出的理由。

| 沿用原格式的决定 | 哪种读取仍然成立 | 要重查哪项条件 |
| --- | --- | --- |
| 11 月 5 日，用户改变紧急优先级时记录时间线通知 | 未加载时间线的读取方可以保留陌生的消息来源，读出普通文本，跳过可忽略的时间线记录 | 遇到陌生来源，是否仍能读取文本？ |
| 11 月 9 日，为 SDK 提示增加可选时区 | 旧读取方可以忽略新增字段，新读取方在旧记录缺少字段时仍报告时区不可用 | 遇到未知字段或找不到时区字段时，是否仍按原有约定处理？ |

只沿“兼容性”这个标题可以到达两段解释，却不能由标题判定哪次变更接在哪次之后。只沿 `previous` 和消息类别可以找回前一次决定，却无法据此把保留陌生来源的理由沿用到可选字段。这里用来核对历史的是正文中的声明块，页首种类只表明应按哪种文档约定读取它。

### 一条通知能通过校验，整份日志呢？

两份记录各列四类事件。这里仅取 `event:user/message`。用记录文件的 Git 历史定位变更，取引入通知前的 `7d690b9689`、引入 SDK 时区前的 `71ce86fae6` 和引入时区后的 `dca075e2a2`。前两个版本分别用作两次确认中的旧读取器。

**两种消息经过同一处校验。** 在 `dca075e2a2`，`packages/experimental/timeline/src/reminders.ts` 写入带普通文本的 `timeline-priority` 通知。`packages/sdk/server/src/server.ts` 写入 `user` 来源的提示，可以带 `clientTimeZone`，没有 `rpcId`。三个版本的 `packages/session/session-format-v3-to-v4/src/message-sources.ts` 都由 `source()` 检查来源对象和非空的 `kind`，拒绝已退役的裸 `plugin`，允许上述两种来源。

**消息留下来，时区仍可能用不上。** `packages/core/session/src/surface.ts` 的 `deriveEventMessage` 在没有投影覆盖时直接返回这类事件的消息。`packages/context/time-context/src/request-zone.ts` 的 `reportedBrowserTimeZone` 在前两版还要求 `rpcId` 是字符串，后一版去掉了这个条件。旧版没有取用这条提示的时区，消息中的字段仍在。

**试改只放在一处。** 在 `71ce86fae6` 的 `source()` 取出来源后，若 `kind === 'user'`、没有 `rpcId` 且有 `clientTimeZone`，就抛出 `SessionFormatError`。只改内存中的函数副本。下表的“通过”指给定事件组通过原生 V4 关系校验。

| 同一组中放什么 | 三个原版 | 试改后 |
| --- | --- | --- |
| 单条优先级通知 | 通过 | 通过 |
| 单条不带时区的 SDK 提示，或在其后加通知 | 通过 | 通过 |
| 单条带时区的 SDK 提示 | 通过 | 拒绝 |
| 带时区的 SDK 提示与通知，两个次序分别试 | 均通过 | **整组均被拒绝** |
| 带时区且有字符串 `rpcId` 的用户消息 | 通过 | 通过 |

这里能从源码多走一步。`validation.ts` 的 `assertReleasedV4Relationships` 逐条调用 `assertV4MessageSources`。旧版 `packages/session/session-persistence-jsonl/src/format.ts` 的 `SessionLogScanner.finish()` 在返回扫描结果前调用这项校验。如果走到这里抛错，扫描便不能正常返回。这解释了为何单独可读的通知放进同一份日志后，仍可能随整份日志一起取不到。只说“拒读该条消息”，无法区分这个结果与略过该条继续读取。

<details>
<summary>局部核对的输入、步骤与未覆盖的范围</summary>

用 Node.js 26.13.1 和 TypeScript 编译器从 `git show <版本>:<路径>` 的输出中按声明名取出来源校验、关系校验、消息还原和时区取值函数及所经分支的依赖，在内存中运行。各版分别试表中七组输入。事件从零编号，类型为 `user/message`，`surfaceOp` 为 `append`，每条数据含不同的消息 ID、`role: 'user'` 及一个文本块。下列四种来源按表中情形组合。

```ts
const sources = [
  { kind: 'user' },
  { kind: 'user', clientTimeZone: 'Europe/London' },
  { kind: 'timeline-priority', form: 'notice', summary: 'P0' },
  { kind: 'user', rpcId: 'r', clientTimeZone: 'Europe/London' },
]
```

逐条运行 `assertV4SourceRowAdmission`，再把整组交给 `assertReleasedV4Relationships`，已知事件集合只含 `user/message`，继承条数为零。通过时检查消息与原对象相同、事件内容未改，再取时区。原版中，带 `rpcId` 的对照在三版都返回 `Europe/London`，带时区的 SDK 提示只在新版返回该值，另两种来源均返回 `undefined`。试改后仅预期拒绝的组抛出指定错误。

输入是构造的事件，未运行完整日志读写、插件、模型请求、文件恢复或截断。JSONL 扫描的后果据调用处推断。不能由此断言实际日志损坏、通知被删除或应当升版。`docs/persistence-changes/README.zh.md` 还要求区分可安全忽略的可选功能与须安全拒绝的必要功能，评审覆盖整个转换。

</details>

## 关键边界与局限

行号的取舍与维护方式有关。`scripts/persistence-formats.ts` 的 `machineBlock` 拒绝历史格式说明里带行号的 JS、TS 源路径。`scripts/persistence-source-metadata.ts` 生成历史资料时从来源字符串去掉行位置。`scripts/plugin-record-catalog.ts` 也把声明来源记到文件。与此相对，`scripts/gen-cordis-catalog.ts` 的文件头明确说明生成区含 `file:line`，源码移动后须重新生成。不能把前一种限制推广到全库。

## 启示与分岔

维护者把哪些事实需要统一说明、哪些对应可以重复计算、哪些内容须按历史版本复核分别处理。对 nomos 有用的判别是，先说清一处引用承诺保持什么。章节入口可以随现稿更新，旧引文须能回到所据版本。能验证声明结构的程序给出了精确的比较范围。自然语言中的主语、限定和论证用途是否保持，还须由读者结合所作的推论核对。

## 待验证与后续线索

尚未实测标题不变而内容改写、历史标签无法取得等情形。若要借鉴这些检查，可以先取一条锚点仍然有效但已失去原先依据的引用，明确现有程序能报告什么，读者还得补做什么。
