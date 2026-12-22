# 文档维护

[总览](README.md#文档怎样组织)说明各项规定的归属。以读者能独立追究的问题决定是否拆篇。题名、内容和职责可以分别变化。

- `orientation.md` 与 `genealogy.md` 保留探索图景，区分原作、项目引申和未决问题。`premises.md` 是连续论证。只有共同前提或推论确需调整，才把专题结论写回。`tensions.md` 是跨专题的问题索引。
- `activity/` 与 `reference/` 按研究对象组织。各目录入口说明从哪个问题打开哪一节，专题正文写论证与边界。术语的主要用义在 [glossary.md](glossary.md)，工程假设和实测分开说明。
- 可独立引用的术语用三级标题和行末的显式英文锚点，例如 `### 名称 <a id="term-id"></a>`。术语间直接链接。改名尽量保留锚点，分义时保留旧入口说明去向。旧版用义须另给版本。新增外链只进 [references.md](references.md)。
- 改写前查已在用的标题和行号，尤其是记录和已公开的引用。改写后用 `node tools/read.ts 文档路径#片段` 核对入口，比较两版见[实验 005](../experiments/005-reference-continuity/README.md#比较自己指定的两稿)。`npm run check` 检查类型和测试，不证明语义继承。
