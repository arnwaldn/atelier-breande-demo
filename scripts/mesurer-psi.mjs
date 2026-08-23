/**
 * MESURE CHEZ GOOGLE, JAMAIS SUR CE POSTE.
 *
 * Lighthouse local mesure la charge du poste autant que le site : 90 puis 71
 * sur la meme page le 19/08, et l'observateur qui fausse sa propre mesure le
 * 20/08 (65 s au lieu de 4,5 parce que quatre batteries tournaient en meme
 * temps). L'API PageSpeed Insights execute Lighthouse sur les machines de
 * Google, loin de tout ce qui tourne ici.
 *
 * PROTOCOLE, et il ne change jamais (regle du 19/08, payee trois fois le
 * 20/08) : TROIS tirages par page, et le chiffre retenu est le PLANCHER —
 * jamais la mediane, jamais un tirage unique. Un tirage unique a produit
 * trois fausses alertes en une journee.
 *
 * Usage : node scripts/mesurer-psi.mjs [strategie=mobile] [tirages=3]
 * Cle : variable d'environnement PAGESPEED_API_KEY (jamais dans un .env).
 */

const CLE = process.env.PAGESPEED_API_KEY;
if (!CLE) {
  console.error('PAGESPEED_API_KEY absente de l environnement.');
  process.exit(1);
}

const BASE = 'https://atelier-breande-demo.vercel.app';
const PAGES = ['/', '/latelier', '/collections', '/collections/traboule', '/services', '/contact'];
const STRATEGIE = process.argv[2] ?? 'mobile';
const TIRAGES = Number(process.argv[3] ?? 3);

const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];

async function mesurer(url) {
  const api = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  api.searchParams.set('url', url);
  api.searchParams.set('strategy', STRATEGIE);
  api.searchParams.set('key', CLE);
  for (const c of CATEGORIES) api.searchParams.append('category', c);

  const reponse = await fetch(api);
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status} sur ${url}`);
  const json = await reponse.json();
  const lh = json.lighthouseResult;
  const note = (id) => Math.round((lh.categories[id]?.score ?? 0) * 100);
  const audit = (id) => lh.audits[id]?.numericValue ?? null;
  return {
    perf: note('performance'),
    a11y: note('accessibility'),
    bp: note('best-practices'),
    seo: note('seo'),
    lcp: audit('largest-contentful-paint'),
    cls: audit('cumulative-layout-shift'),
    tbt: audit('total-blocking-time'),
  };
}

console.log(`PAGESPEED ${STRATEGIE.toUpperCase()} — ${TIRAGES} tirage(s) par page, PLANCHER retenu`);
console.log('');
console.log(
  'page'.padEnd(24) + 'PERF'.padStart(6) + 'A11Y'.padStart(6) + 'BP'.padStart(5) + 'SEO'.padStart(5) +
  '  |' + 'LCP'.padStart(8) + 'CLS'.padStart(7) + 'TBT'.padStart(8) + '   tirages perf'
);
console.log('-'.repeat(92));

let plancherGlobal = 100;
for (const chemin of PAGES) {
  const tirages = [];
  for (let i = 0; i < TIRAGES; i += 1) {
    try {
      tirages.push(await mesurer(BASE + chemin));
    } catch (e) {
      console.log(chemin.padEnd(24) + 'ERREUR : ' + e.message);
    }
  }
  if (tirages.length === 0) continue;

  const plancher = (cle) => Math.min(...tirages.map((t) => t[cle]));
  const pire = (cle) => Math.max(...tirages.map((t) => t[cle] ?? 0));
  const perf = plancher('perf');
  plancherGlobal = Math.min(plancherGlobal, perf);

  console.log(
    chemin.padEnd(24) +
      String(perf).padStart(6) +
      String(plancher('a11y')).padStart(6) +
      String(plancher('bp')).padStart(5) +
      String(plancher('seo')).padStart(5) +
      '  |' +
      ((pire('lcp') / 1000).toFixed(1) + ' s').padStart(8) +
      pire('cls').toFixed(2).padStart(7) +
      (Math.round(pire('tbt')) + ' ms').padStart(8) +
      '   ' + tirages.map((t) => t.perf).join(' / ')
  );
}
console.log('-'.repeat(92));
console.log(`Plancher global de performance : ${plancherGlobal}`);
