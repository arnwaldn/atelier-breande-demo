/**
 * LE DECLENCHEUR DU FLEUVE — lot 6, 23/08/2026.
 *
 * Quand le bandeau de suite (SuitePage.astro) est PLEINEMENT visible et que
 * le visiteur a reellement defile, la page suivante s'ouvre d'elle-meme,
 * apres une courte temporisation — le temps de lire l'annonce, pas celui de
 * s'impatienter.
 *
 * GARDE-FOUS, dans l'ordre ou ils comptent :
 *  1. Ne s'arme QUE sous html.mouvement (JavaScript + mouvement permis).
 *     En mouvement reduit ou sans script, AUCUNE navigation automatique :
 *     le lien du bandeau fait foi. Une navigation non sollicitee est pour
 *     un lecteur d'ecran ce qu'un contenu cache est pour l'oeil.
 *  2. Exige un defilement REEL — mesure en DELTA depuis la position
 *     d'arrivee, jamais en simple evenement scroll : au retour arriere, le
 *     navigateur restaure la position (souvent en bas) en EMETTANT un
 *     evenement scroll — un declencheur naif re-naviguerait aussitot vers
 *     la page qu'on vient de quitter et le bouton retour serait piege.
 *     Avec le delta : arrivee restauree en bas = delta nul = rien ; une
 *     page courte au chargement = delta nul = rien non plus.
 *  3. Se declenche UNE fois (verrou), par location.assign : une navigation
 *     vraie, historique normal, bouton retour intact.
 *  4. Temporisation de 600 ms a visibilite pleine ; si le bandeau ressort
 *     de l'ecran pendant ce delai (le visiteur est remonte), on annule.
 */
const DELAI_MS = 600;

function demarrer(): void {
  const bandeau = document.querySelector<HTMLElement>('[data-suite-page]');
  const lien = bandeau?.querySelector<HTMLAnchorElement>('[data-suite-lien]');
  if (!bandeau || !lien) return;

  // Garde-fou 1 — html.mouvement est pose par revelations.ts, en differe :
  // on attend qu'il soit la (ou pas) avant de decider. Deux tentatives
  // suffisent : s'il n'est pas pose apres le premier cycle long, c'est que
  // le mouvement est reduit ou le script absent.
  const armerSiMouvement = (essai: number): void => {
    if (!document.documentElement.classList.contains('mouvement')) {
      if (essai < 2) setTimeout(() => armerSiMouvement(essai + 1), 1200);
      return;
    }
    armer();
  };

  // La position d'arrivee — capturee au chargement du module, recalee a
  // pageshow (bfcache) : c'est la reference du delta du garde-fou 2.
  let positionArrivee = window.scrollY;
  window.addEventListener('pageshow', () => {
    positionArrivee = window.scrollY;
  });
  const DELTA_MIN_PX = 100;

  const armer = (): void => {
    let declenche = false;
    let minuteur: ReturnType<typeof setTimeout> | null = null;

    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (declenche) return;
          const aDefile = Math.abs(window.scrollY - positionArrivee) > DELTA_MIN_PX;
          if (entree.isIntersecting && entree.intersectionRatio >= 0.98 && aDefile) {
            minuteur = setTimeout(() => {
              declenche = true;
              observateur.disconnect();
              location.assign(lien.href);
            }, DELAI_MS);
          } else if (minuteur !== null) {
            // Garde-fou 4 : le visiteur est remonte pendant le delai.
            clearTimeout(minuteur);
            minuteur = null;
          }
        }
      },
      { threshold: [0.98] }
    );
    observateur.observe(bandeau);
  };

  armerSiMouvement(0);
}

demarrer();
