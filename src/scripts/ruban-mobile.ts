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
 * Ce fichier ne fait qu'une chose : sous 64 rem, ou le ruban defile
 * NATIVEMENT (scroll-snap, pas GSAP), il tient a jour le trait actif en
 * lisant scrollLeft. Au-dessus, effets-scroll.ts s'en charge. Sans script :
 * le premier trait est plein par CSS, les deux autres en filet — l'indice
 * « il y a trois panneaux » reste vrai, seul le suivi bouge.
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
