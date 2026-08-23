# ADR-002 — Direction artistique : « le site est un variateur, pas un interrupteur »

- **Date** : 2026-08-19
- **Statut** : accepté — remplace la v2 du 29/07 (« la lumière ne se révèle que dans l'obscurité »)
- **Autorité** : direction artistique (document intégral remis le 19/08) ; les jetons sont posés dans `src/styles/global.css`

## Le concept

Le jour s'en va pendant qu'on descend la page. Une seule variable,
`--part-de-jour` (1 en haut, 0 au pied), pilote la teinte de la lumière, la
longueur et la direction des ombres, l'intensité des halos, la saturation des
images et la couleur des filets. En bas de page il ne reste que 2 700 K —
l'échelle intime — au moment précis où l'on demande au visiteur d'écrire.
L'arc lumineux et l'entonnoir commercial coïncident.

Le verbe « allumer » est RATIONNÉ : une seule fois dans tout le site, sur la
molette de la pièce 3D. La rareté fait l'effet.

Sans mouvement (`prefers-reduced-motion`), la variable est fixée PAR SECTION :
l'arc subsiste en paliers, la version accessible n'est pas mutilée.

## Ce qui nous rend étranger à la démo sœur (Maison Vaubrune)

Cinq marqueurs INTERDITS sans exception — chacun, seul, ferait dire qu'Arnaud
fait deux fois le même site : monospace · capitales interlettrées en registre ·
cadre blanc autour des images · logotype monumental en pied · cotation en
tableau. Vaubrune est un catalogue imprimé en plein jour ; Bréande est une heure
de la journée. Vaubrune claque ; Bréande monte en régime.

## Le système (résumé exécutable — les valeurs vivent dans global.css)

- **Palette** : nuit d'atelier, jamais de noir pur (banding AMOLED). Une seule
  couleur froide, le gris-bleu de verrière, plafonnée à 12 % hors photos.
  Cinq températures de lumière (2 200 → 5 000 K), jamais en aplat ni en texte.
- **Halos** : `--halo-lisible: 0.18` plafond ABSOLU sous du texte (mesuré :
  à 0,30 le texte secondaire tombe à 4,20:1) ; `--halo-ambiance: 0.34` pour ce
  qu'aucun texte ne traverse. Quatre arrêts minimum par dégradé. Le flou se
  peint, jamais `filter: blur()` sur une grande surface, jamais `backdrop-filter`.
- **Voiles sur photo** (ajout du 19/08/2026) : `--voile-image: 0.46` plafond
  ABSOLU sous du texte, `--voile-image-ambiance: 0.12` ailleurs, et **jamais
  de voile sur plus de 45 % de la hauteur d'une image**. Motif : `--halo-lisible`
  plafonne la lumière AJOUTÉE ; rien ne plafonnait la lumière RETIRÉE, et c'est
  par ce trou qu'un voile pleine surface a divisé par 11,2 la luminance d'une
  photo du ruban. Un voile est un SOCLE ancré en bas, jamais un `inset: 0`.
- **Le grain** : 3,5 %, fixe, posé PAR-DESSUS les halos — c'est lui qui casse
  le banding sur Android. Servi en fichier (`/grain.svg`), jamais en `data:`
  (refusé par `img-src 'self'`).
- **Typographie** : Fraunces (titres, axe WONK réservé aux corps > 40 px) +
  Archivo (texte). BAS DE CASSE partout, aucune capitale d'affiche. Étiquettes
  techniques en bas de casse précédées d'un filet de laiton — une étiquette
  d'établi, pas une ligne de catalogue.
- **Largeur** : on ne dilate pas la mesure (34 rem ≈ 62 signes), on PEUPLE la
  marge — images en plein-bord d'un seul côté, marge active, ancrage des blocs
  qui descend vers la droite au fil de la page (« la lumière tourne »).
- **Matière** : filets en dégradé de laiton à cinq arrêts ; cartes avec
  `--recoit-lumiere` en haut et rien en bas ; angles de 2 px (le laiton se
  plie, il ne s'arrondit pas) ; le bois n'existe qu'en photo.
- **Mouvement** : vocabulaire FERMÉ (5 durées, 3 courbes, aucun ease-in, aucun
  `transition: all`). Les révélations sont DÉFINITIVES (jamais de re-masquage
  en remontant). **L'élément LCP de CHAQUE page** — pas seulement le hero de
  l'accueil — ne porte JAMAIS d'animation. Précisé le 19/08/2026 : la règle
  avait été lue comme visant la seule page d'accueil, ce qui a failli faire
  animer l'image de tête des sept fiches de pièce, qui portent `prioritaire`.

## Les trois moments de bravoure

1. **Le lever de lampe** (accueil, 0→900 ms, zéro WebGL) : la photo est là dès
   la première image à 72 % de luminosité ; la lumière monte, DÉPASSE à 1,06,
   se pose à 1,00. Un filament dépasse réellement sa consigne : c'est le détail
   vrai qui fait croire à la lumière.
2. **Le variateur** (accueil, ≥ 2 400 px sous la flottaison) : la molette de
   laiton, 2 200 → 4 000 K, butée élastique à 2 700 K. La seule chose qu'on
   demande au visiteur. Sous 1024 px : chargement 3D sur bouton explicite
   uniquement.
3. **La coupe de matière** (page L'atelier) : un trait de laiton traverse la
   photo d'une suspension ; derrière lui, le dessin technique au trait, calé au
   pixel. Aller-retour à volonté. Deux images + un clip-path : le meilleur
   rapport effet/octet du site.

## Les refus (ne pas rouvrir sans fait nouveau)

Curseur personnalisé (sauf `ew-resize` système sur la molette) · préchargeur ·
kinetic
typography · parallaxe multi-couches (toléré 1× PAR PAGE : plan unique, 6 %, seuil —
précision du 19/08/2026 : sans ce « par page », le ruban de l'accueil
consommerait la tolérance pour tout le site et la règle deviendrait
inapplicable) ·
compteurs animés · faux témoignages · verre dépoli/backdrop-filter · vidéo de
fond de hero · bascule clair/sombre (le site EST une nuit d'atelier) · marquee ·
textures bois/métal en CSS · rayons d'angle > 2 px.

**Renversement du 19/08/2026 — le défilement lissé sort des refus.** Lenis y
figurait au motif qu'il « casse le défilement natif d'Android ». Fait nouveau,
double : la référence d'animation retenue par le client (qiqiglobal.com) repose
sur ce lissage, et la configuration par défaut de Lenis ne lisse QUE la molette
et le trackpad — `syncTouch: false`, le tactile reste natif. L'objection ne
portait donc pas sur ce que Lenis fait réellement. Il est réintégré, instancié
sous `surMouvement()` seul, piloté par `gsap.ticker` (une seule horloge), et
retiré proprement si la préférence de mouvement bascule. Corollaire appliqué le
même jour : `scroll-behavior: smooth` disparaît de la feuille — deux lissages
sur le même axe se battent.

## Recette (juger à l'écran, aux 4 largeurs + Samsung réel)

1. Le seuil occupe 100svh plein, le titre ne touche aucun visage.
2. À 1440 : aucune bande verticale vide de plus de 120 px hors marges.
3. Pipette au point le plus clair de chaque halo sous texte : ≥ 7:1.
4. Note perf mobile accueil ≥ 96 avec 3D non chargée sur écran étroit.
5. Comparaison côte à côte avec Vaubrune : AUCUN rapprochement possible.
6. Le bloc 3D est beau avec WebGL désactivé — sinon on ne livre pas.

## Amendement du 20/08/2026 — la 3D déposée, la marge devenue règle

**Le variateur n'est plus un moment de bravoure.** La scène 3D et sa molette
ont été retirées du site à la demande du client : « cette animation de
variateur qui n'a jamais fonctionné, je ne la trouve pas jolie et elle
n'apporte rien ». 131 Ko déposés, réinvestis dans le mouvement du reste. La
recette n° 6 (« le bloc 3D est beau avec WebGL désactivé ») devient donc sans
objet, et la n° 4 se lit désormais sans sa condition sur la 3D. Le variateur
reste le CONCEPT du site — la température qui descend de 5000 K à 2200 K au
défilement, pilotée par `--part-de-jour` — simplement il ne s'incarne plus
dans un objet 3D.

**La recette n° 2 devient une garde.** « À 1440 : aucune bande verticale vide
de plus de 120 px hors marges » était écrite le 19/08 et n'a jamais été
appliquée : le client a envoyé six captures de sections vides le lendemain. La
règle est désormais outillée (`scripts/verifier-composition.mjs`, dans
`npm run gardes`) et le patron de correction est généralisé : `MargeActive`
+ `.marge-active`, qui n'existaient que sur les fiches de pièce.

**Quatre gestes de marge, et quatre seulement** — le vocabulaire fermé
s'étend à la composition : le trait qui se trace, la cote qui s'écrit, le
chiffre qui se lève, la vignette qui s'ouvre. Le chiffre qui se lève n'est
PAS un compteur animé (toujours refusés) : la valeur est écrite dans le HTML
dès le départ, seule sa surface peinte change.

**Une quatrième couche de fond, et la dernière.** Une matière photographiée
— un mur de plâtre gratté, choisi par le client parmi quatre pistes — s'insère
SOUS la lueur de verrière et SOUS le grain. Centrée sur 128 (le point neutre
du fondu doux), sinon elle éclaircirait ou assombrirait tout le site. Son
opacité n'est pas un choix d'œil : c'est la valeur que la mesure de contraste
sur capture réelle valide sur les six pages.

**Régime de révélation, mesuré.** 1 800 ms, `--ease-etat`, 32 px, cascade
70/140/210. Mesure du 20/08 au critère complet (opacité ET déplacement) :
843 à 870 ms perçus, déclenchement à 73-78 % de la hauteur d'écran. Le
déclenchement bas est VOULU : à cette hauteur et pour cette durée, le geste
se déroule pendant que le bloc traverse la moitié du champ de vision. Le
remonter le ferait finir en haut de l'écran, après le regard.

**Les titres de section se révèlent aussi.** Aucun des 19 `TitreSection` ne
portait `data-revelation` : le titre était posé quand le visiteur arrivait et
le texte se révélait sous lui. Corrigé dans le composant, une fois. Exception :
un titre qui peut être l'élément LCP de sa page (`revelation={false}`) — la
règle « jamais d'animation sur le LCP » vaut page par page.

## Amendement du 23/08/2026 — ce que le bêta-test a corrigé

**Le fond se voit, désormais.** Posé en fondu doux (`soft-light`) le 20/08,
le mur de plâtre ne rendait que 1,5 niveau de luminosité entre opacité 0 et
1 — le fondu doux est proportionnel à la clarté du fond, nul sur une nuit à
8 %. Le client : « on le devine à peine ». Le levier n'était pas l'opacité
mais le mode : la matière est retraitée **sombre** (moyenne 17, écart-type
10) et composée en **`screen`**, additif. Amplitude mesurée sur capture :
21 à 67 sur 255 (contre 16-18). Contraste du texte vérifié sur les six pages
à 0,85 : part sous 4,5:1 entre 0,3 et 1,1 %, part sous 3:1 en baisse partout.

**La gouttière a son seuil.** Les 120 px de la recette n° 2 visaient une bande
LATÉRALE. Une gouttière — du vide entre deux contenus qui se font face — se
lit comme une respiration tant qu'elle reste proportionnée : seuil à **15 %
de la zone utile** (~200 px à 1440), moins de la moitié de ce que le
bêta-testeur a jugé gênant (37-45 %). La garde de composition mesure les
deux, et voit un filet comme de l'encre : un appel final sous son filet de
bord à bord n'est pas vide, le testeur l'a validé sans réserve.

**Le quatrième geste existe.** La vignette qui s'ouvre n'avait jamais été
employée. Six photos d'atelier générées (sans lieu, enseigne ni texte
identifiable) occupent les marges que les dessins ne peuvent pas remplir —
le patron des travées de services, le seul que le testeur n'avait pas
signalé. **Règle apprise** : un dessin au trait s'agrandit jusqu'à sa
hauteur d'écran, pas au-delà ; un dessin étroit (lampadaire, 0,55) ne
remplit jamais un carré — il reçoit **la planche**, deux filets haut et bas,
comme une planche d'architecte a son cadre.

**Le déclenchement des révélations remonte à 62 %.** Mesuré au protocole du
lecteur (crans de 150 px, pause de 750 ms), 23 blocs sur 26 finissaient leur
geste hors du regard à -18 %. À -38 %, le geste se joue entre 58 % et 35 %
de l'écran. Le chronomètre au défilement continu disait vrai sur un geste
que personne ne fait pour lire.

**Règle de fer n° 1, rappelée par un bug** : les traits de cote portaient
`scaleX(0)` hors de `html.mouvement` — invisibles sans script. Tout état de
départ d'une animation vit sous `html.mouvement`, sans exception.

## Amendement du 23/08/2026 au soir — le gabarit, et le trait qui est un état

**Le gabarit de recette est 1280 × 551.** C'est l'écran utile du client
(échelle Windows 150 %). Toutes les recettes ci-dessus qui disent « à 1440 »
se jouent **d'abord à 1280 × 551**, puis à 1440 × 900. Six défauts vus par
lui en une minute, après un lot certifié aux deux gabarits de personne (mon
1440 × 900, le 1280 × 800 du harnais). Ce qui en découle pour la composition :
une colonne collante doit tenir dans 551 moins l'en-tête, sinon elle défile ;
un cadre borné par `max-height` **lâche son `aspect-ratio`** (sinon il se
rétrécit en largeur) ; un dessin est borné par la hauteur d'écran et reçoit
la planche s'il est étroit.

**Le trait qui se trace est un état, pas un scrub.** Il suivait 700 px de
défilement ; à 551 de haut, il finissait hors du regard. Il est désormais
piloté par `data-revele` comme le trait de cote : replié sous `html.mouvement`
tant que le bloc n'est pas révélé, déroulé en `--ms-balayage` dès qu'il entre
à 62 %, fini sur place s'il est collé. **Et tracé par défaut** — la règle de
base laissait le trait replié depuis le 19/08 : sans script, en mouvement
réduit, aucun dessin n'était visible. Règle de fer n° 1, violée à la source,
jamais vue par une garde qui comptait les SVG sans regarder leur rendu. Un
test le garde désormais (`tests/mouvement.spec.ts`).

**Les marges d'en-tête s'animent à l'ouverture**, en animation CSS (la
garantie n° 2 de `revelations.ts` empêche toute transition au chargement).
L'interdiction « jamais d'animation sur l'élément LCP » ne vise que lui ; un
dessin ou un chiffre à côté du titre n'est pas le LCP.

**Les photos des travées de `/services` sont distinctes de celles du ruban**
de l'accueil — les mêmes fichiers étaient importés des deux côtés. L'accroche
et le détail ne montrent pas le même geste.


## Amendement du 23/08/2026, second — le fleuve : la navigation rejoint le défilement

**Renversement assumé, sur demande explicite du client** (23/08 au soir,
après son test Samsung) : le site devient un parcours continu. De l'accueil
à `/contact`, chaque page s'achève sur un bandeau de suite qui annonce la
page suivante et y navigue automatiquement quand le visiteur arrive au fond
— là où cet ADR tenait jusqu'ici que la navigation ne se déclenche jamais
d'elle-même au défilement. La transition entre pages est le « store » du
tutoriel Codrops signalé par le client (`Hiro-kiii/Scroll-Transition`,
MIT) : masque en bandes horizontales sur les View Transitions natives,
CSS pur (`@property --stores-part`), aucun routeur SPA — l'architecture
« chaque navigation est un document neuf » (ADR-001) tient.

Ce qui ne s'est PAS renversé : les stores découvrent sur place, rien ne
glisse (le diaporama reste refusé) ; sans JavaScript et en mouvement
réduit, aucune navigation automatique — le bandeau est un vrai lien, qui
EST la navigation ; le bouton retour reste fiable (le défilement se prouve
en delta de position, pas en événement scroll : la restauration du retour
arrière émet un scroll sans geste de l'usager) ; la mention de fiction
reste dans un `<footer>` sur chaque page, garde inchangée. `/contact`,
les fiches de pièce et les mentions légales gardent le pied complet.

Dans le même lot, le ruban des gestes scrubbe à toutes les largeurs
(seconde demande du client) : le mobile rejoint le régime desktop, la
bande au doigt ne subsiste que sans script ou en mouvement réduit.
