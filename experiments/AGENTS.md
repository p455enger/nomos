# 工程实验

- 每项实验的目录记录研究问题、样本边界、比较条件、复现方法和已取得的结果。输入准备、程序检查和独立作答分开报告。
- 案例原件归 `cases/`，生成的输入按需输出到标准输出。盲测时只给独立会话分配对应输入，避免把判读依据带入作答。
- [共同设计](README.md)规定两项阅读实验的配对方式和判读依据。改动提问、截取范围或交接稿时，同步核对脚本、测试与实验说明。
- 在仓库根目录用 Node.js 24.12 或更新版本直接运行 TypeScript，不需要构建。脚本与测试仅用 Node 内置模块。`npm ci` 安装类型检查所需的开发依赖。

```powershell
npm ci
npm run check
node experiments/003-dialogue-reconstruction/reconstruct.ts
node experiments/prepare.ts write A
```

仅跑测试可用 `node --test`。写作、接续与附原文的命令依次见[实验 001](001-reinterpretation/README.md)、[实验 002](002-assumption-continuity/README.md)。导出核对与重建命令见[实验 003](003-dialogue-reconstruction/README.md)。
