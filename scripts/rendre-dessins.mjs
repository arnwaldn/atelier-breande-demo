/**
 * Planche HTML de controle des dessins techniques : rend chaque SVG de
 * src/assets/dessins-techniques/ sur une page unique pour verification a
 * l oeil (traits, viewBox, cotes). Outil de production range dans scripts/
 * a la cloture du 24/08 (il vivait dans travaux-images/, hors depot).
 * Usage : node scripts/rendre-dessins.mjs
 */
import { chromium } from 'playwright';
import { readFileSync, readdirSync } from 'node:fs';

const dossier = 'src/assets/dessins-techniques';
const fichiers = readdirSync(dossier).filter((f) => f.endsWith('.svg'));
const blocs = fichiers
  .map((f) => `<figure><figcaption>${f}</figcaption>${readFileSync(dossier + '/' + f, 'utf8')}</figure>`)
  .join('');

const html = `<!doctype html><meta charset="utf-8"><style>
body{background:#141010;color:#bdaf9a;font:14px system-ui;margin:0;padding:24px;
     display:grid;grid-template-columns:repeat(7,1fr);gap:18px}
figure{margin:0}
figcaption{font-size:12px;margin-bottom:6px;color:#d0a765}
svg{width:100%;height:auto;display:block}
.dessin-technique__trait{fill:none;stroke:#d0a765;stroke-dasharray:1;stroke-dashoffset:0}
.dessin-technique__cote{fill:none;stroke:#d0a765;opacity:.85}
</style>${blocs}`;

const nav = await chromium.launch();
const page = await nav.newPage({ viewport: { width: 1500, height: 420 } });
await page.setContent(html);
await page.screenshot({ path: 'travaux-images/controle-dessins/planche.png', fullPage: true });
await nav.close();
console.log('planche rendue :', fichiers.join(', '));
