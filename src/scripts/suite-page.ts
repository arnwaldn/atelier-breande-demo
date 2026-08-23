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
 *  2. Exige un GESTE reel (molette, doigt, touche de defilement) : la
 *     restauration du bouton retour n'emet aucun de ces evenements — le
 *     retour n'est jamais piege — et le fleuve se REARME au premier geste
 *     apres un retour (beta-test du 23/08). Une page courte au chargement
 *     n'embarque personne : pas de geste, pas de navigation.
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

  // LE GESTE REEL (garde-fou 2, re-ecrit apres le beta-test du 23/08 :
  // « le fleuve ne se rearme jamais apres un retour arriere ») : le delta
  // de position depuis l'arrivee ne suffisait pas — remonter 3 000 px puis
  // redescendre au meme point donne un delta nul. On ecoute donc les
  // GESTES eux-memes (molette, doigt, touches de defilement), qu'aucune
  // restauration de position n'emet jamais — le bouton retour reste sur.
  // Ceinture complementaire pour la barre de defilement a la souris (qui
  // n'emet aucun de ces evenements) : un deplacement > 100 px survenu bien
  // apres le chargement (1,5 s), quand toute restauration est passee.
  let gesteReel = false;
  const marquerGeste = () => {
    gesteReel = true;
  };
  window.addEventListener('wheel', marquerGeste, { passive: true });
  window.addEventListener('touchmove', marquerGeste, { passive: true });
  const TOUCHES_DEFILEMENT = new Set(['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'End', 'Home', ' ']);
  window.addEventListener('keydown', (e) => {
    if (TOUCHES_DEFILEMENT.has(e.key)) marquerGeste();
  });
  const t0 = performance.now();
  let referenceTardive: number | null = null;
  // RETOUR PAR BFCACHE : le navigateur restaure la page avec tout son etat
  // JavaScript — gesteReel resterait vrai (retour re-embarque aussitot) et
  // le verrou de declenchement resterait pose (fleuve mort). On repart a
  // neuf : le retour n'embarque pas, le prochain geste rearme.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      gesteReel = false;
      referenceTardive = null;
      rearmer();
    }
  });
  window.addEventListener(
    'scroll',
    () => {
      if (gesteReel || performance.now() - t0 < 1500) return;
      if (referenceTardive === null) referenceTardive = window.scrollY;
      else if (Math.abs(window.scrollY - referenceTardive) > 100) gesteReel = true;
    },
    { passive: true }
  );

  let declenche = false;
  let minuteur: ReturnType<typeof setTimeout> | null = null;
  const rearmer = (): void => {
    declenche = false;
    if (minuteur !== null) {
      clearTimeout(minuteur);
      minuteur = null;
    }
  };

  const armer = (): void => {
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (declenche) return;
          if (entree.isIntersecting && entree.intersectionRatio >= 0.98 && gesteReel) {
            minuteur = setTimeout(() => {
              declenche = true;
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

// Ce fichier est un MODULE (scope isole) : sans cet export, TypeScript le
// traite en script global et sa fonction demarrer() entre en collision avec
// celle des autres pilotes (ts2393) — la CI l'a signale a la cloture.
export {};
