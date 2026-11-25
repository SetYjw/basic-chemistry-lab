# 基础化学实验室（《基础化学》中南大学出版社）

面向应试与公式条件辨析的交互式《基础化学》学习网页，采用深色科研实验室视觉风格，覆盖六大核心计算章节。

## 核心功能

- **章节知识脉络图**：交互式 SVG 依赖网络展示“基本定义 → 核心定律 → 推导变体 → 近似速算式”的派生链路。
- **公式超链接与右侧溯源抽屉**：例题与测试解析中每一步演算均支持点击定位原始公式、严苛限定条件、失效警告与可回退的分步推导链，并可一键跳转至知识脉络原址。
- **双模式测试中心**：
  - **破题转化训练（3 关闯关）**：① 题干关键词翻译为物理量/隐含条件 → ② 依据限定条件排除干扰公式 → ③ 代入计算与步骤溯源。
  - **应试自测模式**：独立作答，交卷后展示“题干线索 ↔ 演算步骤”双向联动高亮解析。
- **跨章公式条件实验室**：选公式决策向导 + 易混公式横向对比矩阵。
- **审题关键词词典 & 错题本 & 悬浮科学计算器/常数表**：本地持久化记录错题与薄弱公式，支持 JSON 导入/导出。

## 本地开发与校验

```bash
npm install
npm run dev       # 启动本地开发服务器
npx tsc --noEmit  # TypeScript 类型检查
npm run validate  # 校验所有公式引用完整性与 KaTeX 语法
npm run build     # 构建生产包至 dist/
```

## 扩展新章节或题目

1. 在 `src/data/chapters/` 下参照现有章节文件新增或编辑章节对象（定义 `formulas`、`sections`、`problems`）。
2. 在 `src/data/index.ts` 中注册新章节。
3. 运行 `npm run validate` 确认所有 `[[formula:ID]]` 超链接和 LaTeX 表达式零错误。

## 部署到 GitHub Pages

仓库已内置 `vite.config.ts`（`base: './'`）与 `.github/workflows/deploy.yml`：

1. 将项目推送至 GitHub 仓库的 `main` 分支。
2. 在 GitHub 仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 工作流自动完成校验、构建并发布至 GitHub Pages。
