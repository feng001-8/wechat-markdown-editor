## 1. 架构设计
```mermaid
graph TD
    A["Frontend (React + Vite)"] --> B["Markdown Engine"]
    A --> C["CSS Inline Engine"]
    A --> D["Editor Component"]
```

## 2. 技术说明
- 前端框架: React@18 + tailwindcss@3 + vite
- 核心解析: `markdown-it` (Markdown 到 HTML) + `highlight.js` (代码高亮)
- 样式内联化: `juice` (将 CSS 提取转为 `style="..."` 以适应微信规则)
- 编辑器: `codemirror` (实现 Markdown 语法输入与滚动同步)

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 主编辑器工作区 |