import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('../', import.meta.url));
const server = await createServer({ root, appType: 'custom', server: { middlewareMode: true }, logLevel: 'error' });

try {
  const { Review, FEATURED_STORY } = await server.ssrLoadModule('/src/App.jsx');
  const review = renderToStaticMarkup(React.createElement(Review, { story: FEATURED_STORY, publicView: true }));
  const css = await readFile(resolve(root, 'src/styles.css'), 'utf8');
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The year we grew room — 2026</title><style>${css}</style></head>
<body data-theme="paper"><div class="wrap">
<header class="mast"><div class="brand"><span class="brand-mark"></span>Keepsake / Annual edition</div><div class="mast-note">A small garden story</div><div>2026 · No. 01</div></header>
${review}
<footer class="footer"><span>Keepsake · 2026</span><span>An imagined year with ${FEATURED_STORY.person}</span></footer>
</div><script>
(()=>{const buttons=[...document.querySelectorAll('.moment-pick')];const status=document.getElementById('momentStatus');buttons.forEach(button=>button.addEventListener('click',()=>{const wasPicked=button.getAttribute('aria-pressed')==='true';buttons.forEach(item=>item.setAttribute('aria-pressed','false'));if(!wasPicked){button.setAttribute('aria-pressed','true');status.textContent='You’d relive “'+button.dataset.momentTitle+'.”'}else{status.textContent='Choose one to mark your moment.'}}))})();
</script></body></html>`;
  await writeFile(resolve(root, 'the-year-we-grew-room.html'), html, 'utf8');
  console.log('Exported the-year-we-grew-room.html');
} finally {
  await server.close();
}
