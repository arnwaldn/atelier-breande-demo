/**
 * Traitement de la matiere de fond — plâtre d'atelier.
 *
 * Le fond est servi en UN fichier, plein cadre, jamais repete : il n'a donc
 * pas besoin d'etre raccordable. Ce qu'il doit etre, en revanche :
 *   - sans couleur propre (la teinte du site vient de --part-de-jour) ;
 *   - centre sur le gris moyen, sinon il eclaircit ou assombrit tout le site ;
 *   - assez contraste pour EXISTER a 8 % d'opacite ;
 *   - leger (budget : moins de 60 Ko).
 *
 * Les deux erreurs commises avant d'arriver ici, gardees parce qu'elles
 * expliquent chaque ligne :
 *
 * 1. ECRASER LE CONTRASTE. Premier essai a ecart-type 4,4. A 8 % d'opacite,
 *    l'amplitude visible vaut ecart-type x opacite : 0,35 niveau sur 255,
 *    soit rien du tout. Une matiere invisible n'est pas une matiere discrete,
 *    c'est un fichier de 7 Ko servi pour rien.
 *
 * 2. AMPLIFIER SANS FLOUTER. Deuxieme essai a ecart-type 30 : 98 Ko, au-dessus
 *    du budget. Le poids venait du BRUIT FIN de la photo generee, que
 *    l'amplification multipliait aussi — or ce bruit-la, le site l'a deja :
 *    c'est /grain.svg, a 3,5 %. On floute donc AVANT d'amplifier, pour ne
 *    garder que la structure basse frequence : les coups de taloche, les
 *    zones ou l'enduit est plus mince. C'est cela qu'on veut voir.
 */
import sharp from 'sharp';
import { statSync } from 'node:fs';

const SOURCE = 'travaux-images/fond-platre/platre-01.png';
const SORTIE = 'public/matiere-platre.avif';

/**
 * RETRAITEE LE 23/08/2026 — le client : « on le devine a peine ». Mesure sur
 * capture : entre opacite 0 et 1, le calque en fondu doux (soft-light)
 * n'ajoutait que 1,5 niveau de luminosite. Le fondu doux est proportionnel
 * a la clarte du fond ; sur une nuit a 8 % de luminance, il ne rend rien,
 * quelle que soit l'opacite. Monter l'opacite etait le mauvais levier.
 *
 * Nouveau principe : une image SOMBRE (moyenne ~14, ecart-type ~12) composee
 * en `screen`, c'est-a-dire ADDITIVE. Le fond de nuit recoit de 0 a ~35
 * niveaux selon la matiere, le variateur de temperature continue de teinter
 * le body en dessous, et le grain reste au-dessus. Le centrage sur 128 n'a
 * plus de sens (il etait le point neutre du soft-light) : on centre bas.
 */
const MOYENNE_VISEE = 18;
/* L'ecart-type vise est plus grand que ce qu'on veut voir : centree si bas,
   la moitie basse de la distribution s'ecrete a 0 et l'ecart-type mesure
   retombe de moitie (6,8 pour 12 demandes, au premier essai). On vise donc
   ~2x et on laisse l'ecretage faire : ce qu'il garde, c'est la moitie
   CLAIRE de la matiere — les aretes de taloche, exactement ce qu'un mur
   eclaire en rasant montre. */
const ECART_VISE = 24;
/** 1280 suffit : l'image est douce et servie en `cover`, jamais lue de pres. */
const LARGEUR = 1280;
/** Rayon du flou : au-dela, la taloche disparait avec le bruit. */
const FLOU = 2.2;

const base = sharp(SOURCE).resize({ width: LARGEUR, withoutEnlargement: true }).grayscale().blur(FLOU);

const avant = (await base.clone().stats()).channels[0];
const facteur = ECART_VISE / avant.stdev;
console.log(
  'apres flou : moyenne ' +
    avant.mean.toFixed(1) +
    '  ecart-type ' +
    avant.stdev.toFixed(1) +
    '  facteur ' +
    facteur.toFixed(2)
);

// DEUX PASSES, et c'est la troisieme erreur corrigee : `linear` ecrete a 0
// et a 255, et l'ecretage deplace la moyenne — mesuree a 105 au lieu des 128
// demandes. Or 128 n'est pas un choix esthetique ici, c'est le point NEUTRE
// du fondu doux (soft-light) : au-dessus il eclaircit tout le site, en
// dessous il l'assombrit. Une matiere de fond ne doit rien faire d'autre que
// de la matiere. On mesure donc ce qui sort vraiment, et on recentre par un
// simple decalage additif, qui ne touche pas a l'ecart-type.
const intermediaire = await base
  .linear(facteur, MOYENNE_VISEE - facteur * avant.mean)
  .png()
  .toBuffer();

const milieu = (await sharp(intermediaire).stats()).channels[0];
console.log('avant recentrage : moyenne ' + milieu.mean.toFixed(1));

// L'ecretage a 0 remonte la moyenne : on la ramene a la cible en une
// seconde passe additive, comme avant.
await sharp(intermediaire)
  .linear(1, MOYENNE_VISEE - milieu.mean)
  .avif({ quality: 55, effort: 9 })
  .toFile(SORTIE);

const apres = (await sharp(SORTIE).stats()).channels[0];
const poids = statSync(SORTIE).size / 1024;
console.log(
  'traitee    : moyenne ' + apres.mean.toFixed(1) + '  ecart-type ' + apres.stdev.toFixed(1)
);
console.log('poids      : ' + poids.toFixed(1) + ' Ko  (budget 60)');
console.log(
  'en screen sur un fond a 20 : de ' +
    Math.round(255 - (255 - 20) * (1 - Math.max(0, apres.mean - 2 * apres.stdev) / 255)) +
    ' a ' +
    Math.round(255 - (255 - 20) * (1 - (apres.mean + 2 * apres.stdev) / 255)) +
    ' niveaux (plage a deux ecarts-types)'
);
if (poids > 60) {
  console.error('ECHEC : au-dessus du budget.');
  process.exit(1);
}
