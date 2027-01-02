---
kind: experiment
lang: zh
description: "实验 01 骨架：在无隐藏 UUID 的前提下，检验引用互斥四态、检查点门控拦截准确性及跨版拆并重排后的候选质量。"
---

# 实验 01 · 引用四态、门控拦截与跨版候选

## 证伪目标 <a id="goal"></a>

检验 [docs/spec.md](../../docs/spec.md#ref-1)、[REF-2](../../docs/spec.md#ref-2)、[REF-3](../../docs/spec.md#ref-3) 与 [V1-1](../../docs/spec.md#v1-1) 的核心假设：在不向纯文本注入隐藏段落 UUID、且仅依赖原生 Git 暂存区与按需惰性比对的条件下，检查点门控能否准确拦截 `broken`/`ambiguous` 引用、正常放行上游导致的 `drifted`，并在改写、拆并重排与职责转移样本上输出低误配率的跨版候选。

## 样本与夹具 <a id="fixtures"></a>

- **已内置的自包含基础夹具**（SHA-256 已核验）：
  - `fixtures/workspace.zip`（SHA-256：`07f40ae5e7b5d08015b6ff916cae72848866a5df2af64e8565ae0c3dc7c66f7d`），包含重组前后的 `before/` 与 `after/` 文稿快照。
  - `fixtures/references.json`（SHA-256：`af3a61307c63424e167768d857400948a22299f336047f5a0efecf39fe9c2095`），包含 19 处历史引用样本。
- **待补充样本**：在启动实验一时补齐三类补充场景——① 同提交内局部改写与逐字直引失配；② 段落拆分、合并与重排后的跨版候选；③ 原文不变但整节职责转移的边界样本，以及暂存区与工作树不一致时的门控隔离测试。

## 复现命令 <a id="reproduce"></a>

当前目录处于**骨架状态**，尚未编写实验一运行脚本；标题解析基础组件可直接复用 [scripts/sections.ts](../../scripts/sections.ts)。编写完成后在此补充已实际执行的 `node` 运行与测试命令。

## 观察指标与判定边界 <a id="criteria"></a>

- **门控拦截准确性**：`broken`、`ambiguous` 与逐字直引失配的假阴性率为 0；上游正常改写触发下游浮动引用 `drifted` 时阻塞率为 0；工作树未暂存改动不得导致暂存区门控假通过。
- **跨版候选质量**：严控“错误唯一自动匹配”——当出现拆分、合并或多处同文候选时必须如实归入 `ambiguous` 或多候选集合，禁止静默自动改写下游引用。
- **证伪触发条件**：若无隐藏 UUID 下仅靠路径、标题与按需文本比对无法将错误唯一匹配控制在可接受门槛内，或暂存区门控在常规改稿中造成不可承受误报，则须回到 [docs/spec.md](../../docs/spec.md#v1-1) 重审寻址与标识策略。

## 未覆盖边界 <a id="limits"></a>

本实验不验证长会话工具调用线索召回（见[实验 02](../02-session-trace/README.md)）、多轮上下文检索防漂移（见[实验 03](../03-context-bypass/README.md)）或外部大体积二进制分离挂载恢复（见[实验 04](../04-portable-recovery/README.md)）。
