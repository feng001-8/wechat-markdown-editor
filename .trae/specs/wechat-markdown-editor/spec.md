# 微信公众号 Markdown 排版工具 Spec

## Why
微信公众号编辑器原生不支持 Markdown 语法，且严格限制外部 HTML 粘贴（仅支持内联样式）。作者需要一个类似于 mdnice.com 的工具，将 Markdown 实时转换为带有漂亮内联样式的公众号兼容富文本，提升排版效率。

## What Changes
- 初始化 React + Vite 前端项目，搭建基础排版工具架构。
- 集成 CodeMirror 作为左侧 Markdown 源码编辑器。
- 集成 markdown-it 和 juice，实现右侧实时渲染及 CSS 内联化。
- 实现一键复制（写入剪贴板的 text/html 格式），以无缝粘贴到微信公众号。

## Impact
- Affected specs: 无（新项目启动）。
- Affected code: 全新前端工程文件。

## ADDED Requirements
### Requirement: 实时排版预览
系统 SHALL 提供实时预览机制，保证左侧 Markdown 内容的任何变动都能即时在右侧反映出带内联样式的最终排版结果。

#### Scenario: 成功渲染与复制
- **WHEN** 用户在左侧完成 Markdown 编写，并在工具栏点击“复制”。
- **THEN** 系统利用 Clipboard API 将经过 juice 内联化处理的 HTML 写入剪贴板，并提示复制成功。