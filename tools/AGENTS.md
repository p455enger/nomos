# 局部读取和锚点核对

从仓库根目录使用 Node.js 24.12 或更新版本。工具只读工作树，以 TypeScript 和 Node 内置模块实现，不生成索引。

| 用途 | 命令 |
| --- | --- |
| 列出术语和各自地址 | `node tools/read.ts docs/glossary.md` |
| 取一项规定与邻近条目 | `node tools/read.ts docs/glossary.md#trajectory` |
| 从完整论证中只读一节 | `node tools/read.ts docs/premises.md#一前人的劳动怎样进入当下的研究` |
| 接着读同一节 | 在原命令后加返回的 `--offset N`，文件改变后从头读 |
| 比较两份指定文件中同一个锚点 | [实验 005 的两稿比较](../experiments/005-reference-continuity/README.md#比较自己指定的两稿) |

省略片段时只列目录，每次最多 50 项，偏移按目录项计。指定片段时返回该节和子节，附行区间、上级标题、相邻标题与地址，默认至多 2400 个 UTF-16 代码单元。节外省略和节内截断分别报告。偏移从零开始，节内按 LF 文本的 UTF-16 代码单元计。页间不保存旧版本，历史材料须另取确定的文本。

[同一个解析器](sections.ts)识别 ATX 标题和标题末尾的简单 HTML 锚点。显式标识优先，其余按标题简化生成。围栏内的标题跳过，缺失或有歧义的片段报错。工具没有实现完整 Markdown 渲染、跨版本身份推导或语义比对。

运行 `node --test tools/read.test.ts tools/links.test.ts` 检查局部读取、术语锚点和文内链接，`npm run check` 检查类型及全仓测试。链接检查只覆盖项目根入口和工作目录 Markdown 中的普通内联写法，跳过行内代码和三反引号围栏里的历史输入。它查路径、标题能否唯一定位和引用行是否存在。原话是否仍在该行、原判断能否沿用，须另作核对。
