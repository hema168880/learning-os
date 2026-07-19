# Learning OS 🧠

> **AI 学习管理平台** — 把你的收藏视频变成系统课程

将碎片化的收藏内容自动整理成结构化知识体系，通过 AI 生成学习路线，让你真正学会，而不是收藏之后遗忘。

---

## 快速部署到 Vercel（无需命令行）

### 第一步：把代码上传到 GitHub

1. 打开浏览器，访问 https://github.com
2. 登录你的 GitHub 账号（如果没有，点击 "Sign up" 注册，只需要邮箱）
3. 点击右上角 **+** 号 → **New repository**
4. 在 "Repository name" 输入：`learning-os`
5. **保持 "Public" 选中**（免费账号需要）
6. 点击底部的绿色按钮 **Create repository**
7. 进入新页面后，点击 **uploading an existing file**（蓝色链接文字）
8. 把下载的 `learning-os` 文件夹里的**所有文件**拖拽到浏览器窗口中
9. 滚动到底部，点击绿色按钮 **Commit changes**

### 第二步：在 Vercel 部署

1. 打开浏览器，访问 https://vercel.com
2. 点击右上角 **Sign Up** → 选择 **Continue with GitHub**
3. 授权 Vercel 访问你的 GitHub（点击绿色的 "Authorize Vercel"）
4. 登录后，点击 **Add New...** → **Project**
5. 在列表中找到并点击 **learning-os**（你刚上传的项目）
6. 点击 **Deploy**（保持默认设置，**不需要改任何东西**）
7. 等待约 1-2 分钟，直到看到 🎉 **Congratulations!** 页面
8. 点击 **Continue to Dashboard**
9. 你的网站已经上线了！地址类似：`https://learning-os-xxx.vercel.app`

### 第三步：设置自定义域名（可选）

1. 在 Vercel 项目 dashboard 中，点击 **Domains** 选项卡
2. 输入你想要的自定义域名（例如 `learning-os.vercel.app`）
3. Vercel 会自动配置

### 第四步：配置 OpenAI API Key

为了让 AI 功能正常工作：

1. 在 Vercel Dashboard 中，点击你的项目 **learning-os**
2. 点击顶部的 **Settings** 选项卡
3. 点击左侧菜单的 **Environment Variables**
4. 在空白处填写：
   - **Name**: `OPENAI_API_KEY`
   - **Value**: 你的 OpenAI API Key（从 https://platform.openai.com/api-keys 获取）
5. 点击 **Add**
6. 回到顶部点击 **Deployments** 选项卡
7. 找到最新的部署，点击 **...** 三点菜单 → **Redeploy**
8. 点击红色按钮 **Redeploy** 确认
9. 等待重新部署完成即可

---

## 功能介绍

### 🎬 视频导入
支持从多个平台导入视频链接：
- 抖音 (`douyin.com`)
- B站 (`bilibili.com`)
- YouTube (`youtube.com`)
- 小红书 (`xiaohongshu.com`)
- 任意网页视频链接

只需粘贴链接，AI 会自动分析内容。

### 🤖 AI 自动分析
每个视频导入后自动进行：
- 生成一句话总结
- 提取关键词
- 自动分类到知识领域
- 生成知识卡片

### 🌳 知识树
AI 自动将视频归类到技能树中，例如：

```
AI Development
├── Python (65%)
├── Prompt Engineering (82%)
├── LLM (45%)
│   ├── RAG (30%)
│   ├── MCP (10%)
│   └── Agent (20%)
Photography
├── Composition (50%)
└── Lighting (20%)
```

### 📚 AI 课程生成
告诉 AI 你想学什么（例如 "AI Agent"），它会：
1. 从你的视频库中挑选最相关的视频
2. 按 Day1 → Day2 → ... 安排学习顺序
3. 提供练习题和总结
4. 根据你的反馈动态调整

### 📊 仪表盘
- 今日学习进度
- 连续打卡记录
- 技能掌握百分比
- 学习日历热力图
- AI 推荐课程

---

## 技术架构

| 层级 | 技术 |
|------|------|
| 前端框架 | Next.js 14 (App Router) |
| 语言 | TypeScript |
| 样式 | Tailwind CSS 3 (深色模式) |
| AI | OpenAI GPT-4o / GPT-4o-mini |
| 部署 | Vercel (推荐) |

---

## 常见问题

**Q: 部署后页面空白？**
A: 请确保 `OPENAI_API_KEY` 环境变量已正确配置，并重新部署。

**Q: 如何更新代码？**
A: 在 GitHub 仓库中上传新的文件，Vercel 会自动重新部署。

**Q: 数据存储在哪里？**
A: MVP 版本使用内存存储，刷新页面会重置。后续版本将接入数据库。

---

## License

MIT
