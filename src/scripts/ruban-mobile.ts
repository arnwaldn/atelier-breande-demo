/**
 * LE REPERE DU RUBAN SOUS 64 REM — beta-test du 23/08/2026 : « la carte
 * suivante est tranchee net au bord droit, sans point, sans fleche, sans
 * indice qu'on peut balayer. Ca ressemble a un defaut d'affichage. »
 *
 * Le debord de 8 % du panneau suivant etait l'affordance voulue (recette du
 * 19/08) ; elle ne suffit pas. Les trois traits de progression existaient
 * deja pour le desktop scrubbe et etaient MASQUES sous 64 rem, au motif que
 * « la bande au doigt n'a pas le probleme qu'ils corrigent ». Le testeur dit
 * l'inverse. Ils s'affichent donc a toutes les largeurs.
 *
 * Ce fichier ne tient le trait actif a jour QUE dans le seul cas ou la
 * bande se manipule reellement au doigt : JavaScript actif ET mouvement
 * reduit, sous 64 rem (scroll-snap natif, le scrub ne demarre jamais la —
 * voir l'en-tete d'effets-scroll.ts). Partout ailleurs, effets-scroll.ts
 * pilote : au-dessus de 64 rem depuis toujours, et sous 64 rem aussi
 * depuis le lot 6 (23/08/2026), ou le scrub ecrit fenetre.scrollLeft —
 * chaque ecriture emet un evenement scroll que CE fichier recevait et
 * traitait en pure perte, sur des traits masques par CSS, avec un
 * algorithme divergent (Math.round contre l'hysteresis du scrub) : la
 * garde data-ruban-pilote ci-dessous coupe court, un seul ecrivain.
 * Sans script : le premier trait est plein par CSS, les deux autres en
 * filet — l'indice « il y a trois panneaux » reste vrai, seul le suivi
 * bouge.
 *
 * Aucune dependance, ~40 lignes : charge partout, ne coute rien.
 */
const SEUIL_DESKTOP = '(min-width: 64rem)';

function demarrer(): void {
  const fenetre = document.querySelector<HTMLElement>('[data-ruban-fenetre]');
  const reperes = Array.from(document.querySelectorAll<HTMLElement>('[data-ruban-repere-mobile]'));
  if (!fenetre || reperes.length === 0) return;

  let actif = 0;
  const poser = (index: number) => {
    if (index === actif) return;
    actif = index;
    reperes.forEach((r, i) => r.classList.toggle('ruban-gestes__repere--actif', i === index));
  };

  let planifie = false;
  const surDefilement = () => {
    if (window.matchMedia(SEUIL_DESKTOP).matches) return; // effets-scroll.ts pilote
    // Le scrub pilote aussi sous 64 rem depuis le lot 6 (data-ruban-pilote
    // pose par effets-scroll.ts) : ses ecritures de scrollLeft arrivent ici
    // a chaque frame — on ne refait pas son travail sur des traits masques.
    if (fenetre.closest('[data-ruban-pilote]') !== null) return;
    if (planifie) return;
    planifie = true;
    requestAnimationFrame(() => {
      planifie = false;
      const panneau = fenetre.querySelector<HTMLElement>('.ruban-gestes__panneau');
      if (!panneau) return;
      const largeur = panneau.getBoundingClientRect().width;
      if (largeur === 0) return;
      poser(Math.min(reperes.length - 1, Math.round(fenetre.scrollLeft / largeur)));
    });
  };

  fenetre.addEventListener('scroll', surDefilement, { passive: true });
  surDefilement();
}

demarrer();

// Ce fichier est un MODULE (scope isole) : sans cet export, TypeScript le
// traite en script global et sa fonction demarrer() entre en collision avec
// celle des autres pilotes (ts2393) — la CI l'a signale a la cloture.
export {};
