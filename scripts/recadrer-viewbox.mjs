/**
 * Recadre le viewBox de chaque dessin technique a l'etendue reelle de ses
 * traits, plus une marge de 6 unites. Les sept dessins etaient declares sur
 * 170x240 avec jusqu'a 40 % de vide : ce vide bridait leur taille affichee
 * (un dessin plafonne par la hauteur d'ecran ne peut grandir que si sa
 * hauteur est celle de son trait). Les coordonnees des traces ne changent
 * pas — seul le cadre bouge.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const dossier = 'src/assets/dessins-techniques/';
const MARGE = 6;
for (const f of readdirSync(dossier).filter((n) => n.endsWith('.svg'))) {
  const chemin = dossier + f;
  let s = readFileSync(chemin, 'utf8');
  const nombres = [];
  for (const m of s.matchAll(/d="([^"]+)"/g)) {
    const paires = m[1].match(/-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?/g) ?? [];
    for (const p of paires) { const [x, y] = p.split(',').map(Number); nombres.push([x, y]); }
  }
  const xs = nombres.map((n) => n[0]); const ys = nombres.map((n) => n[1]);
  const x0 = Math.floor(Math.min(...xs) - MARGE), y0 = Math.floor(Math.min(...ys) - MARGE);
  const x1 = Math.ceil(Math.max(...xs) + MARGE), y1 = Math.ceil(Math.max(...ys) + MARGE);
  const vb = `${x0} ${y0} ${x1 - x0} ${y1 - y0}`;
  s = s.replace(/viewBox="[^"]+"/, `viewBox="${vb}"`);
  writeFileSync(chemin, s);
  console.log(f.padEnd(20), 'viewBox', vb.padEnd(16), 'ratio', ((x1 - x0) / (y1 - y0)).toFixed(2));
}
