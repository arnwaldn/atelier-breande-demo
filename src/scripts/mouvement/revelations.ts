/**
 * LE CONTRÔLEUR DE RÉVÉLATION — un seul observateur, des attributs, ~120 lignes.
 *
 * Patron repris du projet frère (maison-vaubrune, fournisseurs L552-650), qui
 * a remplacé là-bas un module de 1 000 lignes. Les garanties, dans l'ordre où
 * elles ont été payées :
 *
 * 1. RIEN N'EST CACHÉ SANS CE SCRIPT. Les états de départ (opacité nulle,
 *    décalage de 12 px) n'existent en CSS que sous `html.mouvement`, classe
 *    que CE module pose. Script bloqué, en échec, jamais arrivé : la page est
 *    complète et lisible. C'est la règle de fer, et la campagne la prouve en
 *    bloquant JavaScript.
 *
 * 2. LA ZONE VISIBLE AU CHARGEMENT NE BOUGE PAS. On marque `data-revele` sur
 *    tout ce qui est DÉJÀ dans la fenêtre, PUIS on pose la classe — les deux
 *    écritures dans la même tâche, donc dans le même recalcul de style. Sans
 *    cet ordre, poser la classe fait basculer à l'invisible ce que le visiteur
 *    est en train de lire, puis le re-révèle une image plus tard : un
 *    clignotement, et un LCP repoussé. C'est le geste le moins évident du
 *    socle du projet frère, et le plus important.
 *
 * 3. LA RÉVÉLATION EST DÉFINITIVE. `unobserve` après passage : un contenu qui
 *    se ré-efface quand on remonte est lu comme un défaut d'affichage.
 *
 * 4. DES ATTRIBUTS, JAMAIS DE STYLES EN LIGNE. La feuille décide de l'effet ;
 *    ce module ne décide que du moment. (Et un `style=` violerait la CSP —
 *    la garde de livrable échouerait.)
 */

const SELECTEUR = '[data-revelation]';
const MARQUE = 'data-revele';

/** Marge basse négative : un bloc ne se révèle qu'une fois REELLEMENT entré,
 *  pas quand son premier pixel effleure le bord. */
// Assouplis le 20/08/2026. Ils valaient -12 % et 0,25, et fabriquaient un trou :
// releve sur /services a scrollY 6300, le titre « Comment ca se passe » etait a
// 424 px du haut de l'ecran et les HUIT etapes deja dans le cadre, a opacite
// 0,00 — 9,9 % d'occupation d'ecran. L'animation retenait un contenu deja entre.
// Un seuil de 0,25 sur un grand bloc exige qu'un quart de sa hauteur depasse la
// ligne de declenchement, elle-meme remontee de 12 % : sur un bloc plus haut que
// l'ecran, cela n'arrive jamais avant qu'il l'ait largement traverse.
// Remontee a -38 % le 23/08/2026, sur MESURE au protocole du lecteur
// (scripts/mesurer-lecture.mjs : crans de 150 px, pause de 750 ms — le geste
// de quelqu'un qui LIT). A -18 %, 23 blocs sur 26 de /latelier entraient dans
// la zone de lecture (tiers median de l'ecran) DEJA FINIS : le geste se jouait
// en bas de l'ecran pendant la pause, la ou personne ne regarde. Le
// chronometre de la veille disait 883-914 ms percus et avait raison — sur un
// defilement continu, que personne ne fait pour lire. Deux outils, deux
// gestes, deux verites : c'est celle du lecteur qui compte.
// Le bloc part donc quand son haut franchit 62 % de la hauteur d'ecran — dans
// le champ du regard, pas sous lui. Le risque inverse (arriver sur un bloc
// encore invisible) est garde par le seuil a 0,01 et par le meme protocole.
const MARGE = '0px 0px -38% 0px';

/** Les blocs HAUTS (cartes a image, vignettes) ont leur propre ligne de
 *  declenchement, moins profonde. -38 % est calibre pour du TEXTE : l'oeil
 *  lit le tiers median, le geste doit s'y jouer. Un bloc de 300 px et plus
 *  occupe deja le bas de l'ecran quand son haut atteint 62 % — l'attendre
 *  laissait un ecran au deux tiers vide pendant un cran entier (mesure au
 *  gabarit 551 sur /collections, crans 3/9/13/22 sous 0,4 % d'encre). Sa
 *  revelation se voit sur toute sa surface : il part des qu'il est
 *  franchement entre. */
const MARGE_BLOCS_HAUTS = '0px 0px -15% 0px';
const HAUTEUR_BLOC_HAUT_PX = 260;

let observateur: IntersectionObserver | null = null;
let observateurHaut: IntersectionObserver | null = null;

function estDansLaFenetre(element: Element): boolean {
  const boite = element.getBoundingClientRect();
  return boite.top < window.innerHeight && boite.bottom > 0;
}

/** L'écouteur d'armement différé — retenu pour que arreterRevelations() puisse
 *  le débrancher si la préférence de mouvement bascule AVANT la première
 *  visibilité (sinon il armerait un dispositif qu'on vient d'éteindre). */
let armementDiffere: (() => void) | null = null;

export function demarrerRevelations(): void {
  // GARANTIE N° 5, payée au bêta-test in vivo du 19/08 : ON NE MASQUE QUE CE
  // QUE QUELQU'UN REGARDE. Chargée dans un onglet d'arrière-plan (clic du
  // milieu, restauration de session, série d'onglets ouverts pour comparer),
  // la page posait `html.mouvement` puis attendait un IntersectionObserver
  // que le navigateur GÈLE tant que l'onglet est caché — dix blocs sur quinze
  // restaient à opacité zéro, et le visiteur revenait sur une page aux deux
  // tiers vide. Aucun harnais automatique ne pouvait le voir : Playwright et
  // Lighthouse gardent toujours leur onglet actif.
  //
  // La règle de fer n° 1 (« rien n'est caché sans ce script ») s'étend donc
  // au temps : tant que la page n'a JAMAIS été visible, rien n'est masqué —
  // le dispositif ne s'arme qu'à la première visibilité réelle, et c'est à ce
  // moment-là que la garantie n° 2 (marquer l'écran courant) prend son sens.
  if (document.visibilityState === 'hidden') {
    const surVisibilite = (): void => {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', surVisibilite);
      armementDiffere = null;
      armer();
    };
    armementDiffere = () =>
      document.removeEventListener('visibilitychange', surVisibilite);
    document.addEventListener('visibilitychange', surVisibilite);
    return;
  }
  armer();
}

function armer(): void {
  const racine = document.documentElement;
  const elements = Array.from(document.querySelectorAll(SELECTEUR));

  if (elements.length === 0) {
    // Rien à révéler : la classe n'est pas posée, rien n'est jamais caché.
    return;
  }

  // Garantie n° 2 — l'ordre qui empêche le clignotement : marquer ce qui est
  // déjà à l'écran AVANT de poser la classe d'orchestration, dans la même
  // tâche. Le premier recalcul de style voit donc ces éléments déjà révélés.
  for (const element of elements) {
    if (estDansLaFenetre(element)) {
      element.setAttribute(MARQUE, '');
    }
  }
  racine.classList.add('mouvement');

  const surEntree = (entrees: IntersectionObserverEntry[]) => {
    for (const entree of entrees) {
      if (!entree.isIntersecting) continue;
      entree.target.setAttribute(MARQUE, '');
      // Garantie n° 3 — définitif.
      observateur?.unobserve(entree.target);
      observateurHaut?.unobserve(entree.target);
    }
  };
  observateur = new IntersectionObserver(surEntree, { rootMargin: MARGE, threshold: 0.01 });
  observateurHaut = new IntersectionObserver(surEntree, {
    rootMargin: MARGE_BLOCS_HAUTS,
    threshold: 0.01,
  });

  for (const element of elements) {
    if (element.hasAttribute(MARQUE)) continue;
    const haut = element.getBoundingClientRect().height >= HAUTEUR_BLOC_HAUT_PX;
    (haut ? observateurHaut : observateur).observe(element);
  }

  // Ceinture de la garantie n° 5 : à CHAQUE retour de visibilité, ce qui est
  // dans la fenêtre est marqué immédiatement, sans attendre la livraison de
  // l'observateur (le navigateur la diffère parfois d'un cycle après un gel
  // prolongé). Idempotent, et toujours définitif.
  rattrapage = (): void => {
    if (document.visibilityState !== 'visible') return;
    for (const element of document.querySelectorAll(SELECTEUR)) {
      if (!element.hasAttribute(MARQUE) && estDansLaFenetre(element)) {
        element.setAttribute(MARQUE, '');
        observateur?.unobserve(element);
        observateurHaut?.unobserve(element);
      }
    }
  };
  document.addEventListener('visibilitychange', rattrapage);
}

/** L'écouteur de rattrapage à la re-visibilité — retenu pour le démontage. */
let rattrapage: (() => void) | null = null;

/** Démontage — ne sert qu'à la bascule de `prefers-reduced-motion` en cours
 *  de session : chaque navigation est un document neuf (pas de ClientRouter,
 *  décision d'architecture), il n'y a donc jamais de démontage de navigation. */
export function arreterRevelations(): void {
  observateur?.disconnect();
  observateur = null;
  observateurHaut?.disconnect();
  observateurHaut = null;
  // Si le dispositif attendait encore sa première visibilité, on débranche
  // l'armement : il ne doit pas rallumer un mécanisme qu'on vient d'éteindre.
  armementDiffere?.();
  armementDiffere = null;
  if (rattrapage) {
    document.removeEventListener('visibilitychange', rattrapage);
    rattrapage = null;
  }
  // Tout ce qui n'était pas encore révélé le devient : on n'abandonne jamais
  // un bloc invisible derrière soi.
  for (const element of document.querySelectorAll(SELECTEUR)) {
    element.setAttribute(MARQUE, '');
  }
  document.documentElement.classList.remove('mouvement');
}
