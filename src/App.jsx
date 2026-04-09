import { useState, useMemo } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { languages } from '@codemirror/language-data';
import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css';
import githubCssRaw from 'highlight.js/styles/github.css?raw';
import './App.css';
import './wechat.css'; // 引入样式文件用于预览
import wechatCssRaw from './wechat.css?raw'; // 引入原始字符串用于内联
import { inlineCss } from './utils/inline.js';

const mdParser = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: function (str, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        const highlighted = hljs.highlight(str, { language: lang }).value;
        return `<pre class="hljs"><code class="language-${lang}">${highlighted}</code></pre>`;
      } catch (__) {}
    }
    return ''; // use external default escaping
  }
});

function App() {
  const [doc, setDoc] = useState('# 欢迎使用 Markdown 编辑器\n\n在左侧输入 **Markdown**，右侧会实时预览效果。\n\n```javascript\nconsole.log("Hello World!");\n```\n\n- 支持实时渲染\n- 支持代码高亮\n- 纯前端实现');
  const [copyStatus, setCopyStatus] = useState('');

  const htmlContent = useMemo(() => {
    return mdParser.render(doc);
  }, [doc]);

  const handleCopy = async () => {
    try {
      // 包裹 html 内容以匹配 css 选择器
      const wrappedHtml = `<div class="markdown-body">${htmlContent}</div>`;
      // 执行 CSS 内联化，合并微信基础排版样式和代码高亮样式
      const fullCss = wechatCssRaw + '\n' + githubCssRaw;
      const inlinedHtml = inlineCss(wrappedHtml, fullCss);
      
      // 创建 ClipboardItem
      const clipboardItem = new ClipboardItem({
        'text/html': new Blob([inlinedHtml], { type: 'text/html' }),
        'text/plain': new Blob([doc], { type: 'text/plain' })
      });
      
      await navigator.clipboard.write([clipboardItem]);
      setCopyStatus('已复制，可直接粘贴到微信公众号！');
      setTimeout(() => setCopyStatus(''), 3000);
    } catch (err) {
      console.error('复制失败', err);
      setCopyStatus('复制失败，请重试');
      setTimeout(() => setCopyStatus(''), 3000);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* 顶部工具栏 */}
      <header className="h-14 bg-white border-b border-gray-200 flex items-center px-6 justify-between shrink-0 shadow-sm">
        <h1 className="text-xl font-bold text-gray-800">自媒体排版工具</h1>
        <div className="flex items-center space-x-3">
          {copyStatus && (
            <span className="text-sm text-green-600 font-medium transition-opacity duration-300">
              {copyStatus}
            </span>
          )}
          <button 
            onClick={handleCopy}
            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded shadow transition-colors"
          >
            复制带样式的 HTML
          </button>
          <button 
            onClick={() => setDoc('')}
            className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium border border-gray-300 rounded shadow-sm transition-colors"
          >
            清空
          </button>
        </div>
      </header>

      {/* 左右分栏 */}
      <main className="flex-1 flex overflow-hidden">
        {/* 左侧编辑区 */}
        <div className="w-1/2 h-full flex flex-col border-r border-gray-200 bg-white">
          <div className="bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-600 border-b border-gray-200">
            Markdown 编辑区
          </div>
          <div className="flex-1 overflow-auto text-base">
            <CodeMirror
              value={doc}
              height="100%"
              extensions={[markdown({ base: markdownLanguage, codeLanguages: languages })]}
              onChange={(value) => setDoc(value)}
              className="h-full"
              theme="light"
            />
          </div>
        </div>

        {/* 右侧预览区 */}
        <div className="w-1/2 h-full flex flex-col bg-white">
          <div className="bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-600 border-b border-gray-200">
            实时预览区
          </div>
          <div className="flex-1 overflow-auto p-6">
            <div 
              className="markdown-body"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
