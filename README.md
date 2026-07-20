# 白话 AI 小百科

把 AI 黑话翻译成人话，把兴趣变成职业路线。

[在线访问](https://baihua-ai-baike.vercel.app) · [方法与来源](https://baihua-ai-baike.vercel.app/methodology)

![白话 AI 小百科分享卡片](./public/og.png)

## 这是什么

「白话 AI 小百科」是一份面向 AI 小白、学生和转行者的简体中文知识库。它不追求把概念讲得更玄，而是帮助读者解决三个实际问题：

1. 一个 AI 词汇到底是什么意思？
2. 这么多模型和工具，我应该选哪个？
3. 学会以后，可以做什么工作、该从哪里开始？

站内目前包含 76 个术语、20 个模型与产品、15 个工具、12 个职业方向和 8 条学习路线。

## 主要功能

- AI 百科：用一句话、生活类比、实际用途和常见误区解释 Token、Prompt、Agent、Skill、MCP、RAG、Vibe Coding 等概念。
- 模型地图：区分公司、模型、产品和客户端，整理 ChatGPT、Claude、Gemini、DeepSeek、Qwen、Kimi、Kling、Seedance 等代表性产品。
- 榜单解读：分别呈现综合能力、人类偏好、编程智能体和视频生成榜单，并标注日期、来源与局限。
- 对比中心：最多选择三个模型或工具，通过 `?ids=` 参数保存和分享对比结果。
- 工具指南：覆盖 Codex、Claude Code、Cursor、Gemini CLI、GitHub Copilot、ComfyUI、Kling 等编程与创作工具。
- AI 职业：提供 AI 产品经理、AIGC 视觉设计师、AI 视频导演、AI 应用工程师、FDE 等岗位画像。
- 职业小测：通过 7 道题推荐三个值得优先探索的职业方向，不上传个人数据。
- 学习路线：按认识工具、完成练习、制作作品和求职准备拆解路线，进度保存在浏览器本地。
- 清爽知识库界面：桌面固定目录、移动端菜单抽屉、明暗主题切换、全站搜索和响应式布局。

## 页面入口

| 页面 | 路由 | 内容 |
| --- | --- | --- |
| 首页 | `/` | 搜索、精选内容与三大入口 |
| AI 百科 | `/baike` | 术语搜索、分类和详情 |
| 模型与产品 | `/models` | 模型筛选、详情与三项对比 |
| AI 榜单 | `/rankings` | 多种评测口径与来源说明 |
| 工具指南 | `/tools` | 编程、创作和自动化工具对比 |
| AI 职业 | `/careers` | 岗位画像与职业匹配小测 |
| 学习路线 | `/roadmaps` | 8 条可记录进度的学习路线 |
| 方法与来源 | `/methodology` | 编辑原则、数据日期与引用来源 |

## 技术栈

- Next.js 16 App Router
- React 19 + TypeScript
- 原生 CSS 设计系统
- vinext / Vite 兼容构建
- Vercel 生产部署

首版没有登录、数据库或外部运行时 API。主题、学习进度等个人状态只保存在浏览器本地。

## 本地运行

需要 Node.js 22.13 或更高版本。

```bash
npm install
npm run dev
```

默认访问 `http://localhost:3000`。

## 构建与测试

```bash
# vinext 兼容构建
npm run build

# 构建并执行页面测试
npm test

# Vercel / Next.js 生产构建
npx next build --webpack
```

页面测试覆盖首页、六个核心栏目、方法页、代表性详情页、主题初始化和知识库外壳。

## 项目结构

```text
app/
├── baike/              # 百科索引与词条详情
├── models/             # 模型索引、对比与详情
├── rankings/           # 榜单页面
├── tools/              # 工具指南与对比
├── careers/            # 职业地图、岗位详情与小测
├── roadmaps/           # 学习路线与本地进度
├── methodology/        # 方法与来源
├── client.tsx          # 搜索、筛选、对比、小测等交互
├── data.ts             # 统一内容数据
├── site-shell.tsx      # 侧栏、移动菜单与主题状态
└── knowledge-base.css  # 清爽知识库视觉系统
public/
└── og.png              # 社交分享卡片
tests/
└── rendered-html.test.mjs
```

## 内容原则

- 先说人话，再补专业定义。
- 区分客观数据与编辑建议。
- 所有会变化的榜单和产品信息标注来源与截至日期。
- 不把不同评测体系的分数混成一个“万能总分”。
- 岗位内容用于学习参考，不承诺薪资、录用结果或岗位长期存在。

## 部署

项目已部署到 Vercel：

<https://baihua-ai-baike.vercel.app>

仓库推送到 GitHub 后，也可以在 Vercel 中导入仓库并启用自动部署。

## 参与完善

如果你发现术语解释不准确、来源失效，或希望补充新的模型、工具和职业方向，欢迎提交 Issue 或 Pull Request。
