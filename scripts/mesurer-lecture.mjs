/**
 * LE PROTOCOLE DU LECTEUR — ce que voit quelqu'un qui LIT, pas quelqu'un qui
 * fait defiler.
 *
 * Beta-test du 23/08/2026 : « le bloc est deja a 84 % quand il apparait, et
 * fini avant que l'oeil ne l'atteigne ». Mon chronometre de la veille disait
 * 883 a 914 ms percus, declenchement a 74-77 % — et il avait raison, sur ce
 * qu'il mesurait : un defilement continu a la molette. Un lecteur ne fait pas
 * cela. Il fait UN cran, s'arrete, lit, refait un cran. Pendant sa pause,
 * l'animation se joue EN BAS de l'ecran, la ou il ne regarde pas ; au cran
 * suivant, elle est finie.
 *
 * Ce script reproduit ce geste : crans de 150 px, pause de 750 ms, et a
 * chaque cran il releve l'opacite de chaque bloc qui vient d'ENTRER dans la
 * zone de lecture (le tiers median de l'ecran, 33 % a 66 %). Un bloc qui y
 * entre deja a plus de 0,9 d'opacite a fait son geste hors du regard : le
 * lecteur n'en a rien vu.
 *
 * Usage : node scripts/mesurer-lecture.mjs [base] [chemin]
 */
import { chromium } from 'playwright';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4360';
const PAGES = process.argv[3] ? [process.argv[3]] : ['/', '/latelier', '/services'];
const CRAN = 150;
const PAUSE = 750;
const ZONE_HAUT = 0.33;
const ZONE_BAS = 0.66;

const nav = await chromium.launch();
const page = await nav.newPage({ viewport: { width: 1440, height: 900 } });

console.log(`PROTOCOLE DU LECTEUR — crans de ${CRAN} px, pause ${PAUSE} ms, zone de lecture ${ZONE_HAUT * 100}-${ZONE_BAS * 100} %`);
console.log('Opacite relevee a l INSTANT ou le haut du bloc entre dans la zone de lecture.');
console.log('');

for (const chemin of PAGES) {
  await page.goto(BASE + chemin, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  const hauteurDoc = await page.evaluate(() => document.documentElement.scrollHeight);
  const vus = new Set();
  const releves = [];

  for (let y = 0; y < hauteurDoc; y += CRAN) {
    await page.mouse.wheel(0, CRAN);
    await page.waitForTimeout(PAUSE);
    const entrants = await page.evaluate(
      ({ haut, bas }) => {
        const H = window.innerHeight;
        const out = [];
        for (const el of document.querySelectorAll('[data-revelation]')) {
          const b = el.getBoundingClientRect();
          if (b.height < 20) continue;
          const dansZone = b.top >= H * haut && b.top <= H * bas;
          if (!dansZone) continue;
          const libelle =
            (el.id || el.getAttribute('aria-labelledby') || el.querySelector('h2,h3,p')?.textContent || el.className || el.tagName)
              .toString()
              .trim()
              .slice(0, 48);
          out.push({
            cle: libelle + '@' + Math.round(b.top + window.scrollY),
            libelle,
            opacite: Number(getComputedStyle(el).opacity),
            position: Math.round((b.top / H) * 100),
          });
        }
        return out;
      },
      { haut: ZONE_HAUT, bas: ZONE_BAS }
    );
    for (const e of entrants) {
      if (vus.has(e.cle)) continue;
      vus.add(e.cle);
      releves.push(e);
    }
  }

  const dejaFinis = releves.filter((r) => r.opacite >= 0.9).length;
  console.log(`=== ${chemin} — ${releves.length} blocs entres en zone de lecture, ${dejaFinis} deja finis (>= 0,90) ===`);
  for (const r of releves) {
    const marque = r.opacite >= 0.9 ? 'FINI  ' : r.opacite >= 0.5 ? 'a demi' : 'en cours';
    console.log(
      '  ' + marque.padEnd(9) + ('opacite ' + r.opacite.toFixed(2)).padEnd(16) + ('a ' + r.position + ' %').padEnd(9) + r.libelle
    );
  }
  console.log('');
}

await nav.close();
