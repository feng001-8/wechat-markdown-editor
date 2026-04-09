import juice from 'juice/client';

export function inlineCss(html, css) {
  try {
    return juice.inlineContent(html, css);
  } catch (err) {
    console.error("juice error", err);
    return html;
  }
}
