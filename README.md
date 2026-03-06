# DevOps 在路上

一个基于 VitePress 构建的 DevOps 实践分享网站。

## 项目简介

"DevOps 在路上" 是一个专注于 DevOps 实践分享的静态网站，涵盖了 CI/CD、容器编排、监控告警、微服务架构等核心主题。

## 技术栈

- **VitePress**: Vue 驱动的静态站点生成器
- **Vue 3**: 前端框架
- **CSS3**: 样式与动画效果

## 安装与运行

### 前置要求

- Node.js >= 18.0.0
- npm 或 yarn

### 安装步骤

1. 克隆项目（如适用）
   ```bash
   git clone <repository-url>
   cd devops-on-the-way
   ```

2. 安装依赖
   ```bash
   npm install
   ```

3. 启动开发服务器
   ```bash
   npm run docs:dev
   ```

4. 在浏览器中访问
   ```
   http://localhost:5173
   ```

## 项目结构

```
devops-on-the-way/
├── docs/                    # 文档源文件
│   ├── .vitepress/          # VitePress 配置
│   │   ├── config.js        # 站点配置
│   │   └── theme/           # 主题文件
│   │       ├── index.js     # 主题入口
│   │       └── custom.css   # 自定义样式
│   ├── tools/               # DevOps 工具文档
│   ├── cases/               # 实践案例文档
│   ├── about/               # 关于我们页面
│   └── index.md             # 首页
├── public/                  # 静态资源
│   └── images/              # 图片资源
├── package.json             # 项目配置
└── README.md                # 说明文档
```

## 可用命令

```bash
# 启动开发服务器
npm run docs:dev

# 构建生产版本
npm run docs:build

# 预览生产构建
npm run docs:preview
```

## 主题配置

- **主色调**: 深蓝 `#002244` + 亮橙 `#FF6600`
- **字体**: Inter / 系统默认 sans-serif
- **布局**: 响应式设计，支持 PC 和移动端

## 功能特性

- 全局导航栏
- 侧边栏目录
- 首页卡片式布局
- 图片自动滚动效果（鼠标悬停暂停）
- 响应式设计

## 贡献指南

欢迎提交 Issue 和 Pull Request 来帮助改进这个项目。

## 许可证

MIT License

---

## 项目生成说明

本项目由 **Claude Code** 使用 `vitepress-devops-theme` 技能自动生成。

**生成日期**: 2026-03-06

**技能配置**:
- 项目类型: VitePress 静态网站
- 主题: DevOps 在路上
- 颜色方案: 深蓝 `#002244` + 亮橙 `#FF6600`

如需重新生成或修改项目，可以使用相同的技能配置。
