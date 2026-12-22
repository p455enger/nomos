# 工程实验

- 每项实验的目录记录研究问题、样本边界、比较条件、复现方法和已取得的结果。输入准备、程序检查和独立作答分开报告。
- 案例原件归 `cases/`，生成的输入按需输出到标准输出。盲测时只给独立会话分配对应输入，避免把判读依据带入作答。
- 在仓库根目录用 Node.js 24.12 或更新版本直接运行 TypeScript，不需要构建。脚本与测试仅用 Node 内置模块。`npm ci` 安装类型检查所需的开发依赖。

```powershell
npm ci
npm run check
node experiments/003-dialogue-reconstruction/reconstruct.ts
```

仅跑测试可用 `node --test`。导出核对与重建命令见[实验 003](003-dialogue-reconstruction/README.md)。

[实验 004](004-reference-revision/README.md#怎样复核)从仓库根目录用 `node experiments/004-reference-revision/locate.ts --context` 查看候选。读取压缩包时，脚本与测试在 Windows 上调用支持 ZIP 的 `tar`，其他平台调用 `unzip`。只读原件，候选不自动回写。

重放[跨段改写](004-reference-revision/split.md#怎样重放)时，运行 `node experiments/004-reference-revision/split.ts target`，用 `use` 补回原论证，用 `follow` 对读后稿提问与旧例。给独立读者分批交付时，先保留每次判断再补读。

[逐句补读](004-reference-revision/unfold.md#怎样复查)另用 `node experiments/004-reference-revision/unfold.ts sentence` 等命令。运行 `node experiments/004-reference-revision/reading.ts` 可从快照、收敛记录、读者答复及图示重新生成 [reading.html](../records/2026-12-21/reading.html)。页面含整理者的解释，不作为独立读者的输入。

[实验 005](005-reference-continuity/README.md)用 `node experiments/005-reference-continuity/check.ts` 重放封存的引用。加 `--since` 检查重组后两个入口到当前工作树的变化。用 `--from`、`--to`、`--fragment` 比较指定两稿。差异和同文位置仅供核对，不自动改写。
