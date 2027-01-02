# experiments/ 实验目录约定

本目录承载 [docs/spec.md](../docs/spec.md#v1-5) 定义的四项前置证伪实验，按序推进，在模块代码落地 `src/` 前检验核心规格假设是否成立。

## 组织与执行规则

- 每个实验目录命名为 `NN-<slug>/`，入口文件 `README.md` 采用 `kind: experiment` 并遵循 [templates/experiment.md](../.agents/skills/doc-writing/templates/experiment.md)。
- 实验脚本与测试统一使用 TypeScript（Node.js 24+，零额外运行时依赖，受根目录 `npm run check` 类型检查与 `node --test` 覆盖）。
- 实验所需样本与只读夹具必须自包含在各自实验目录的 `fixtures/` 下（或由确定性构造脚本生成），严禁引用已归档清理的第一阶段目录。
- 实测结论仅陈述实际运行过的命令与观测结果；未编写脚本的骨架实验须诚实标明当前状态，不得虚构命令输出。
