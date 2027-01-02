# src/ 无头核心源码边界

本目录预留给 nomos 无头核心的 TypeScript 实现（Node.js 24+，经本地库、CLI 与 MCP 暴露能力）。按照 [docs/spec.md](../docs/spec.md#v1-5) 的执行次序，当前**不预先创建空模块占位文件**，以免在四项前置证伪实验完成前固化尚未经实测检验的内部接口。

## 规划模块域（待前置实验验证后按需落地）

- `core/`：统一寻址、互斥四态解析、检查点硬门控与按需跨版比对引擎。
- `source/`：本地材料目录扫描、`sources/manifest.json` 校验与载体切片读取。
- `session/`：单版 `Obelisk USF` 读取、回复父链展开与便携切片存续校验。
- `adapters/`：开放文稿格式适配器（V1 默认 Markdown AST 块级解析器）。
- `cli/`：面向宿主与智能体的无头 CLI 及 MCP 接口层。

仓库自身的文档与模板校验脚本位于 [scripts/](../scripts/)，不与产品源码混放。
