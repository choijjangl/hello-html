import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { marked } from 'marked';
import { defineConfig } from 'vite';

const logPath = resolve(import.meta.dirname, 'log.md');

// log.md를 HTML로 바꾸고, 날짜(##)별로 묶어 카드에 넣는다
function renderLog() {
  return marked
    .parse(readFileSync(logPath, 'utf8'))
    .replace(
      /(<h2>.*?<\/h2>)([\s\S]*?)(?=<h2>|$)/g,
      (_, date, entries) => `<section>\n${date}\n<div class="card">${entries}</div>\n</section>\n`,
    );
}

const markdownLog = {
  name: 'markdown-log',
  configureServer(server) {
    server.watcher.add(logPath);
    server.watcher.on('change', (file) => {
      if (file === logPath) server.ws.send({ type: 'full-reload' });
    });
  },
  transformIndexHtml: (html) => html.replace('<!-- log -->', () => renderLog()),
};

export default defineConfig({
  base: './', // 하위 경로에 배포해도 동작하도록 상대 경로 사용
  plugins: [markdownLog],
});
