# Plan de contenu — Atelier Bréande, site vitrine de démonstration (5 pages)

Rôle : Product Manager. Livrable = contrat de contenu pour le rédacteur, pas de prose finale.
Date : 2026-08-19. Site actuel constaté : 3 pages, ~5,5 Ko de texte.

> **État livré (clôture du 24/08/2026)** — le site compte finalement
> **six pages** (les cinq du plan + `/mentions-legales`), reliées en
> **parcours continu** (« le fleuve », demande client du 23/08) : chaque bas
> de page annonce la page suivante et y navigue de lui-même, transition en
> stores sur View Transitions natives ; le ruban des gestes de l'accueil se
> traverse au déroulement vertical à toutes les largeurs (défilement natif
> piloté sur mobile). Notes PSI au plancher (3 tirages) : 99, l'accueil et
> le contact à 100. Le détail des décisions vit dans `decisions/ADR-002`
> (amendée deux fois le 23/08) et le journal de recette.
Nom arrêté par le client ce jour : **Atelier Bréande** (remplace « Atelier Lumen »).

---

## 0. Journal de vérification des noms propres

Règle appliquée : **aucun nom propre n'entre dans ce document sans avoir été cherché sur le web dans son contexte métier.** Le verdict, la requête et la date sont consignés. C'est ce contrôle qui a fait tomber « Lumen ».

### 0.1 Nom de l'atelier — retenu : Atelier Bréande

Recherches du 2026-08-19 : `"Bréande"` · `"Breande" France entreprise` · `"Atelier Bréande" OR "atelier-breande" OR "atelierbreande"`.

- Au singulier, « Bréande » ne désigne **aucune entreprise, aucune marque, aucun modèle**. Rien en éclairage, rien à Lyon.
- **Réserve à signaler, faible mais réelle** : au pluriel, « Les Bréandes » est un lieu-dit réel de Perrigny (Yonne, 89) — zone d'activités, club de football, clinique vétérinaire. Et surtout **« Les ateliers des Bréandes »** y désigne des ateliers de loisirs créatifs (peinture, cartonnage, meubles en carton), animés par une personne nommée.
- Analyse : secteur différent (loisirs créatifs, pas éclairage), région différente (Yonne, à 350 km de Lyon), forme différente (singulier, sans article ni complément). Le risque de confusion est sans commune mesure avec celui de « Lumen » (même ville, même métier, même clientèle). **Verdict : nom retenable.** Le client tranche en connaissance de cause.
- **Contrôles restants avant mise en ligne** (non faisables par recherche web) : `data.inpi.fr/recherche_avancee/marques` pour « BRÉANDE » en classes 11 (appareils d'éclairage) et 35 ; disponibilité du domaine `atelier-breande.fr` au whois ; disponibilité du sous-domaine Vercel.

**Consigne de rédaction associée** : le mot « lumen » est brûlé. Il ne doit plus apparaître nulle part — ni dans le nom, ni en jeu de mots, ni comme unité de mesure dans une fiche technique. Voir §2.4 : l'intensité lumineuse s'exprime désormais en **équivalent d'ampoule incandescente en watts**. Bénéfice collatéral : c'est ainsi qu'un artisan parle à un client, et cela supprime un tell de précision robotique.

Écartés en cours de route, et pourquoi :
| Candidat | Verdict | Motif |
|---|---|---|
| **Lumen** | écarté | PROLUM ATELIER LUMEN, SIREN 847 633 195, Genas (69), commerce de gros de matériel d'éclairage, `atelierlumen.fr` — même métier, même agglomération, même clientèle déclarée |
| **Falot** | écarté | aucun conflit trouvé, mais « falot » comme adjectif signifie terne, insignifiant. Rédhibitoire pour une maison de lumière |
| **Mirandole** | écarté | voisinage gênant : « Atelier de Mirandol » (restauration de peintures), « La Mirandole » (brocante) |
| **Rouve** | écarté | propre mais sans caractère, n'évoque ni la matière ni le geste |

### 0.2 Nom du fondateur

Recherches du 2026-08-19 : `"Julien Bréande" OR "Julien Breande"` · `"Marc Vernier" luminaire OR éclairage OR artisan Lyon` · `"Antoine Ferrière" luminaire OR éclairage OR ferronnier Lyon` · `"Denis Berthaud" éclairage OR luminaire OR artisan`.

| Candidat | Verdict | Motif |
|---|---|---|
| **Julien Bréande** | **écarté** | trop proche de **Julien Bréan**, chanteur lyrique réel (Opéra national de Bordeaux, fiches Ôlyrix et ResMusica) et d'un dirigeant d'entreprise du même nom. Le fondateur ne doit donc **pas** porter le nom de l'atelier |
| **Marc Vernier** | **retenu** | aucun acteur du luminaire ou de l'éclairage à Lyon ni ailleurs ; aucune personnalité publique notable remontée sur ce couple prénom/nom |
| Antoine Ferrière | réserve | rien dans le métier, mais homonymie graphique avec Claude-Marie Ferrier, photographe lyonnais du XIXe. Utilisable en repli |
| Denis Berthaud | réserve | rien dans le métier, mais le patronyme porte deux personnalités publiques (Lise Berthaud, altiste ; Michel Berthaud, photographe). Utilisable en repli |

**Recommandation** : **Marc Vernier**, fondateur, cité une à deux fois sur tout le site (page L'atelier, et rien de plus). L'atelier parle au « nous » partout ailleurs.

**Option à trancher, plus sûre encore** : ne nommer personne. Le site fonctionne parfaitement avec « l'atelier » et « nous » ; un artisan qui ne se met pas en avant est crédible. Nommer un fondateur ajoute du liant humain, mais aussi un nom de personne inventé de plus à défendre.

**Point lié, à décider en même temps** : dès qu'un fondateur est nommé, la tentation d'un portrait suit. **Aucune photographie de personne réelle** ne peut figurer sur ce site. Recommandation : des mains au travail, un dos penché sur l'établi, jamais un visage identifiable — cela évite de fabriquer le portrait d'une personne qui n'existe pas.

### 0.3 Noms des neuf pièces

Retenus après recherche individuelle (requête type : `luminaire "<nom>" suspension OR applique OR lampe modèle`) :
**Traboule · Imposte · Cerce · Larmier · Meneau · Doucine · Encorbellement · Vasistas**, plus une pièce de restauration volontairement sans nom de modèle. Détail au §4.2.

Écartés :
| Candidat | Motif |
|---|---|
| **Coursive** | modèle réel : lampe murale de paquebot « Coursive » chez un éditeur français, et déclinaison « Ardle-Coursive » chez un fabricant irlandais |
| **Grand Voile** | plusieurs suspensions « Voile » commercialisées en France (papier washi, voiles de bateau recyclées) |
| **Cordelière** | désigne une pièce détachée réelle de lustrerie (suspension en passementerie). Confusion technique garantie |
| **Éclisse** | écarté sans test : nom d'un luminaire d'éditeur italien parfaitement connu |
| **Oculus, Navette** | écartés sans test : mots trop courants dans le design pour survivre à une vérification |

Réserve honnête : la recherche web réduit fortement le risque, elle ne l'annule pas (catalogues non indexés, éditeurs confidentiels). **Cerce** est le nom le plus proche d'un existant sans être identique (« Cercle & Trait » chez un fabricant français). En cas de doute à la relecture, le remplacer par un autre terme de charpente ou de menuiserie, et refaire le contrôle.

### 0.4 Autres noms propres du document
- **Aucun nom de rue.** Localisation au niveau de l'arrondissement seulement : Lyon 7e, rive gauche du Rhône. Les arrondissements et les communes sont des toponymes génériques, admis.
- **Communes de la zone d'intervention** : Villeurbanne, Caluire-et-Cuire, Écully, Tassin, Sainte-Foy-lès-Lyon, Bron, Oullins, Vienne, Villefranche-sur-Saône, Bourgoin-Jallieu, Ambérieu-en-Bugey. Ce sont des communes réelles, citées comme territoire, jamais comme adresse d'établissement.
- **Aucun fournisseur nommé.** Le verrier est « un verrier de la vallée du Rhône », l'applicateur de thermolaquage « un atelier de l'est lyonnais ». Le local d'origine est « un ancien local d'imprimerie », sans enseigne.
- **Téléphone** : `04 65 71 08 42`, dans la plage `04 65 71 XX XX` réservée par l'ARCEP aux œuvres de fiction (vérifié le 19/08).
- **Aucune adresse e-mail affichée** — cela éviterait d'exposer une adresse sur un domaine tiers.

---

## 1. Cadre éditorial commun aux 5 pages

### 1.1 Double lecture
Chaque bloc sert d'abord le client de l'atelier (particulier en rénovation, architecte d'intérieur). Il sert le prospect réel d'Arnaud **par sa seule qualité de structure** : jamais d'adresse au second lecteur, aucun clin d'œil méta, aucune auto-promotion dans le corps du site. Seule mention d'auteur : le pied de page.

### 1.2 Mention de fiction — emplacements imposés, et nulle part ailleurs
1. Pied de page des 5 pages : « Site fictif de démonstration — conçu et réalisé par Arnaud Porcel. »
2. Bandeau du formulaire, page Contact, **avant** le formulaire.
3. Page Mentions légales : explication complète et honnête (§7).

**À supprimer du site actuel** : la note « les trois pièces présentées sont illustratives — l'atelier est fictif » sous les cartes de réalisations de l'accueil. Elle viole la règle « une démonstration se montre, elle ne se commente pas », et c'est la deuxième chose qu'on lit sur la page.

### 1.3 Dettes de voix humaine constatées sur le site actuel, à ne pas reconduire
- Services : « **Ce que cela vous apporte :** » répété trois fois au mot près — tell (c) formule répétée + (f) symétrie mécanique. Ce moule est interdit.
- Contact : la mention « formulaire de démonstration » figure deux fois, dont une avec justification de méthode (« sur un site livré, la délivrance des messages est vérifiée avant la remise ») — tell (a) méta-honnêteté + (d) auto-référence technique. Une seule mention, avant le formulaire, sans commentaire de méthode.
- Accueil : le triptyque « crée, restaure et met en scène » passe une fois ; il ne doit pas devenir un gabarit ternaire de page en page.

### 1.4 Interdits durs
- Aucun témoignage, avis, note, étoile, logo de client, « ils nous font confiance », ni compteur de clients.
- Aucune qualification officielle inventée : **jamais** « Artisan d'art », « Entreprise du Patrimoine Vivant », « Meilleur Ouvrier de France », « labellisé », « certifié ». Ce sont des titres d'État réels.
- Aucune marque de composant, de fournisseur, de verrier, de transporteur, d'applicateur.
- Aucune adresse postale, aucune carte à épingle.
- Aucune photographie de personne réelle, aucun visage identifiable.
- **Le mot « lumen » nulle part**, y compris comme unité.

### 1.5 Volumes cibles
| Page | Mots (hors navigation et pied de page) |
|---|---|
| Accueil | 600 – 750 |
| L'atelier | 950 – 1 150 |
| Collections — index | 280 – 350 |
| Collections — 9 fiches | 9 × 200 – 260 = 1 800 – 2 340 |
| Services (FAQ de 8 questions comprise) | 1 400 – 1 650 |
| Contact (4 questions comprises) | 650 – 800 |
| **Total** | **5 680 – 7 040 mots**, soit 10 à 12 fois le contenu actuel |

---

## 2. Données inventées — référentiel unique

Toute valeur ci-dessous est définie **à un seul endroit**. Le rédacteur n'en réinvente aucune en cours de route.

### 2.1 Identité et logistique
| Donnée | Valeur |
|---|---|
| Nom | **Atelier Bréande** |
| Fondateur | **Marc Vernier** (ou personne nommée — cf. §0.2) |
| Création | 2011 |
| Effectif | trois personnes, une seule nommée au plus |
| Lieu | Lyon 7e, rive gauche du Rhône — ancien local d'imprimerie, 70 m², trois établis |
| Horaires | mardi à vendredi 9 h – 12 h 30 / 14 h – 18 h ; samedi matin sur rendez-vous ; fermé trois semaines en août |
| Réception | sur rendez-vous, pas de showroom |
| Téléphone | 04 65 71 08 42 (plage ARCEP réservée à la fiction) |
| E-mail | aucun affiché |
| Délai de réponse | deux jours ouvrés |
| Zone incluse | Lyon, Villeurbanne, Caluire-et-Cuire, Écully, Tassin, Sainte-Foy-lès-Lyon, Bron, Oullins |
| Zone étendue | jusqu'à 60 km : Vienne, Villefranche-sur-Saône, Bourgoin-Jallieu, Ambérieu-en-Bugey |
| Au-delà | sur devis (Grenoble, Saint-Étienne, Chambéry) ; expédition partout en France |
| Déplacement | inclus dans la métropole ; 0,60 €/km au-delà de 30 km, ou forfait 90 € |

### 2.2 Matières
- **Laiton et cuivre** : laiton brossé verni mat, laiton poli, laiton patiné brun à la cire, laiton étamé pour l'intérieur des réflecteurs, cuivre rosé, bronze d'ornement (restauration seulement).
- **Verre** : soufflé bouche clair, ambré, fumé gris, opalin blanc ; verre strié ; verre sablé ; verre gravé à l'acide ; opaline ancienne (restauration) ; albâtre pour les pièces d'exception.
- **Bois** : noyer huilé, chêne massif brossé, frêne olivier, hêtre étuvé pour le cintrage, érable sycomore.
- **Acier et finitions** : acier thermolaqué noir texturé (RAL 9005), blanc cassé (RAL 9010), vert profond (RAL 6009) ; fonte pour les bases de lampadaire.
- **Souple** : câble textile coton torsadé (noir, écru, bordeaux, vert bouteille), cordelière de suspension, abat-jour lin lavé écru ou coton gratté.
- Comportements à faire dire dans le texte : le laiton non verni fonce en six mois ; le verre soufflé n'est jamais deux fois identique ; le noyer travaille avec l'hygrométrie.

### 2.3 Procédés, dans l'ordre réel
1. Dessin à l'échelle 1 sur papier kraft, gabarit carton.
2. Débit du laiton à la cisaille et à la scie à ruban métal.
3. Cintrage sur gabarit, roulage du tube et du plat.
4. Repoussage au tour pour les réflecteurs.
5. Brasure à l'argent ; soudure TIG sur l'acier.
6. Satinage à la toile abrasive (grain 240 puis 320) ou polissage au touret.
7. Patine chimique au foie de soufre, puis cire microcristalline.
8. Câblage : H05VV-F 3G0,75, douille porcelaine ou thermoplastique, mise à la terre, serre-câble.
9. Essai en charge pendant vingt-quatre heures avant le départ.
10. Emballage en caisse bois sur mesure pour les grandes pièces.

Sous-traité, à dire franchement : le soufflage du verre, chez un verrier de la vallée du Rhône ; le thermolaquage, chez un applicateur de l'est lyonnais.

### 2.4 Lumière — kelvins et équivalents-watts (aucun « lumen »)
L'intensité s'exprime en **équivalent d'ampoule incandescente**, comme un artisan le dit à un client.

| Pièce du logement | Température | Intensité par point |
|---|---|---|
| Salon | 2 400 – 2 700 K | équivalent d'une ampoule de 40 à 50 W |
| Salle à manger | 2 700 K | équivalent 50 W |
| Cuisine, plan de travail | 3 000 K | équivalent 60 à 75 W |
| Couloir | 2 700 K | équivalent 25 W |
| Chambre | 2 200 – 2 400 K | équivalent 25 à 40 W |
| Miroir de salle de bains | 3 000 K, IRC 95 | équivalent 40 W |
| Bureau | 3 000 – 4 000 K | équivalent 60 W |
| Escalier | 2 700 K | équivalent 40 W par niveau |

Indice de rendu des couleurs (IRC) ≥ 90 par défaut, 95 sur demande. Culots E27, E14, G9, GU10, ou module LED **remplaçable** — jamais de LED noyée dans la pièce, argument de réparabilité. Variation : variateur mural compatible, sources dimmables, dim-to-warm de 2 700 vers 2 200 K.

### 2.5 Délais
| Prestation | Délai |
|---|---|
| Devis après visite | 5 à 10 jours ouvrés |
| Création sur mesure | 6 à 10 semaines (+3 si verre soufflé) |
| Série de 3 à 8 appliques | 8 à 12 semaines |
| Restauration — remise aux normes | 2 à 3 semaines |
| Restauration complète | 6 à 12 semaines |
| Conseil éclairage (plan) | 2 à 3 semaines après relevé |
| Verre de remplacement | 2 à 4 semaines |
| Retouche, service après-vente | sous 10 jours |

### 2.6 Prix (TTC)
| Prestation | Fourchette |
|---|---|
| Applique sur mesure | 380 – 900 € |
| Série de 6 appliques identiques | 2 200 € |
| Suspension simple (laiton et verre soufflé) | 750 – 1 800 € |
| Grande suspension d'escalier | 2 400 – 6 500 € |
| Lampe à poser | 450 – 1 100 € |
| Lampadaire, liseuse | 900 – 2 200 € |
| Plafonnier | 650 – 1 100 € |
| Restauration — remise aux normes seule | 180 – 350 € |
| Restauration complète | 450 – 2 500 € |
| Visite et relevé (conseil) | 180 €, déduits en cas de commande |
| Plan d'éclairage d'un logement | 650 – 1 400 € |
| Pose sur point existant | 120 € par point |
| Acompte | 40 % à la commande, solde à la livraison |

### 2.7 Garanties et normes
- Deux ans sur la partie électrique, cinq ans sur la structure et les finitions ; usure normale et patine d'usage exclues.
- Pièces détachées tenues disponibles dix ans : verres, douilles, câbles, molettes.
- Un passage de réglage sous trois mois après la pose, sans frais dans la métropole.
- Fabrication conforme à la NF C 15-100, composants marqués CE, classe I ou II selon la pièce ; IP20 en intérieur sec, IP44 en volume 2 de salle de bains, IP65 en extérieur abrité.
- Le câblage textile d'origine d'une pièce ancienne n'est jamais conservé — point de sécurité à écrire noir sur blanc.

---

## 3. Page par page

### 3.1 ACCUEIL — 600 à 750 mots

**Intention.** En partant, le visiteur sait qu'il existe à Lyon un atelier qui dessine et fabrique lui-même ses luminaires, il a vu des pièces réelles avec leur prix et leur délai, et il sait comment engager la conversation.

| # | Bloc | Rôle | Type | Mots | Matière à couvrir |
|---|---|---|---|---|---|
| A1 | Hero | situer en trois secondes | H1 + 1 phrase + 2 boutons + image pleine largeur (pièce allumée, le soir) | 30 – 45 | le lieu, le geste (dessiné et fabriqué à l'établi), la promesse (une pièce faite pour un endroit précis) |
| A2 | Repères | crédibilité chiffrée non promotionnelle | 4 items courts | 25 – 40 | atelier depuis 2011 ; fabrication à Lyon 7e ; délai courant de 6 à 10 semaines ; devis sous 10 jours ouvrés |
| A3 | Trois entrées de métier | orienter | 3 blocs titrés + lien « en détail » | 3 × 45 – 60 | création, restauration, conseil : ce que c'est, ce que ça change concrètement. **Trois amorces de phrase différentes** |
| A4 | Trois pièces récentes | prouver par l'objet | 3 cartes : image, nom, typologie, 2 matières, 1 ligne de contexte | 90 – 120 | Imposte, Larmier, la pièce restaurée. Aucune légende auto-justificative |
| A5 | Un chantier raconté | démontrer la méthode | texte long + image avant / image après | 130 – 170 | la demande (salle à manger sombre, 3,10 m sous plafond) ; la contrainte (point lumineux décentré de 40 cm) ; ce qui a été fait (déport et cercle de laiton) ; le résultat (huit points à 2 400 K, équivalent 25 W chacun, sur variateur) ; lien vers la fiche Cerce |
| A6 | La matière, l'établi | donner envie de la page atelier | texte court + 2 images de détail | 70 – 90 | copeaux de laiton, brasure, le tour à repousser ; lien « Voir l'atelier » |
| A7 | Où, et à quel rythme | qualifier le visiteur | texte court + liste de communes | 45 – 60 | métropole incluse, 60 km au-delà, réception sur rendez-vous, délai du moment |
| A8 | Appel final | convertir | 1 phrase + bouton + téléphone | 30 – 40 | « Parler de votre projet » → /contact |

**Critères d'acceptation**
- Étant donné la page d'accueil, quand on mesure le contenu rédactionnel hors navigation et pied de page, alors il compte entre 600 et 750 mots.
- Étant donné le premier écran, quand on le lit sans faire défiler, alors on y trouve la ville, le métier et un bouton de contact, et **aucune** mention de démonstration ou de fiction.
- Étant donné les trois entrées de métier, quand on compare leurs premières phrases, alors aucune n'emploie la même amorce ni la même construction.
- Étant donné le bloc des pièces récentes, quand on cherche une légende justifiant le caractère illustratif des visuels, alors il n'y en a aucune.
- Étant donné le bloc « un chantier raconté », quand on le lit, alors il énonce une contrainte concrète et la manière dont elle a été réglée, et il renvoie à la fiche de la pièce.
- Étant donné tout chiffre affiché, quand on le compare au référentiel du §2, alors il est identique.

---

### 3.2 L'ATELIER — 950 à 1 150 mots

**Intention.** Le visiteur comprend comment une pièce naît, avec quelles matières, par quels gestes, et pourquoi cela prend des semaines — il repart avec le sentiment d'avoir vu quelqu'un travailler.

| # | Bloc | Rôle | Type | Mots | Matière à couvrir |
|---|---|---|---|---|---|
| B1 | Titre + chapô | annoncer | H1 + 2 phrases | 30 – 45 | le lieu, l'année, ce qu'on y fait un mardi ordinaire |
| B2 | L'atelier | incarner | texte long + 1 image large | 180 – 220 | installation en 2011 dans un ancien local d'imprimerie ; 70 m², trois établis ; le tour à repousser acheté d'occasion en 2016 et remis en état ; ce qui n'est pas fait sur place et pourquoi. **C'est ici, et une seule fois, que le fondateur est nommé.** **Une aspérité obligatoire** : un ratage assumé — une série de patines refusée puis refaite — sans morale ni leçon |
| B3 | Les matières | rassurer sur la qualité | 4 familles titrées, texte court + 1 image de détail chacune | 200 – 260 | laiton et cuivre ; verre ; bois ; acier et finitions. Pour chacune, comment la matière se comporte dans le temps (§2.2) |
| B4 | Les procédés | montrer le savoir-faire | liste ordonnée de 8 étapes | 180 – 240 | §2.3, 20 à 30 mots par étape, vocabulaire de métier assumé : brasure à l'argent, repoussage, foie de soufre |
| B5 | La lumière | démontrer la compétence technique | texte + tableau 3 colonnes | 140 – 180 | pourquoi 2 700 K par défaut, quand descendre, quand monter ; l'IRC ; le choix de sources remplaçables plutôt qu'une LED noyée dans la pièce ; tableau §2.4, **en équivalents-watts** |
| B6 | Ce qui se fait ailleurs | honnêteté et cadrage | texte court, **en phrases pleines** | 70 – 100 | l'électricité de bâtiment relève d'un électricien ; la dorure à la feuille est confiée ; au-delà d'une vingtaine de pièces identiques, ce n'est plus le bon atelier. Interdiction d'écrire ce bloc en triade « ni… ni… ni… » |
| B7 | Où, et quand | pratique | texte court | 60 – 80 | Lyon 7e, sur rendez-vous, horaires, fermeture d'août, ce qu'on voit en venant : des pièces en cours, pas une boutique |
| B8 | Appel | enchaîner | 1 phrase + bouton | 25 – 35 | « Voir les pièces sorties d'ici » → /collections |

**Critères d'acceptation**
- Étant donné la page L'atelier, quand on mesure le contenu rédactionnel, alors il compte entre 950 et 1 150 mots.
- Étant donné le bloc B2, quand on le lit, alors il contient au moins un fait qui n'embellit pas l'atelier — un ratage, une limite, un achat d'occasion — énoncé sans justification ni leçon.
- Étant donné le site entier, quand on compte les occurrences du nom du fondateur, alors il n'apparaît qu'une fois, dans le bloc B2.
- Étant donné le bloc B4, quand on compte les étapes, alors elles sont huit, ordonnées, et emploient au moins six termes techniques du métier.
- Étant donné le tableau B5, quand on le compare au §2.4, alors les valeurs sont identiques et aucune n'est exprimée en lumens.
- Étant donné le bloc B6, quand on cherche une énumération ternaire négative ou une antithèse « X, pas Y », alors on n'en trouve aucune.
- Étant donné toute la page, quand on cherche le nom d'un fournisseur, d'un verrier ou d'un applicateur, alors aucun n'est nommé — seuls le métier et la région le sont.

---

### 3.3 COLLECTIONS — index 280 à 350 mots + 9 fiches de 200 à 260 mots

**Intention de l'index.** Le visiteur mesure l'étendue de ce que l'atelier sait faire et trouve vite la pièce qui ressemble à son besoin.
**Intention de la fiche.** Le visiteur sait exactement ce qu'est la pièce, ce qu'elle coûte, en combien de temps elle se refait, et dans quelle situation elle a été posée.

| # | Bloc de l'index | Type | Mots | Matière |
|---|---|---|---|---|
| C1 | Titre + chapô | H1 + 2 phrases | 35 – 50 | ces pièces ont toutes été faites pour un endroit précis ; elles se refont, jamais tout à fait à l'identique |
| C2 | Entrées par typologie | 5 libellés cliquables | 15 – 25 | suspensions · appliques · lampes et lampadaires · plafonniers · restaurations |
| C3 | Grille | 9 cartes : image, nom, typologie, 2 matières, prix « à partir de », délai | 9 × 20 – 30 | cf. §4.2 |
| C4 | Vous ne trouvez pas | texte court + bouton | 40 – 60 | tout part d'un dessin ; décrire l'endroit plutôt que l'objet |
| C5 | Passerelle Services | bandeau | 25 – 35 | comment se passe une commande → /services |

**Critères d'acceptation**
- Étant donné l'index Collections, quand on compte les pièces publiées, alors il y en a neuf, dont au moins une restauration, et chaque carte porte un prix et un délai.
- Étant donné une carte de l'index, quand on la compare à sa fiche, alors le nom, le prix de départ et le délai sont identiques.
- Étant donné une fiche quelconque, quand on la confronte au gabarit du §4.1, alors les dix-sept champs sont renseignés, sans champ vide ni « à venir ».
- Étant donné chaque nom de pièce, quand on le recherche sur le web accompagné de « luminaire », alors aucun résultat ne désigne un modèle réellement commercialisé, et la requête, sa date et son verdict sont consignés.
- Étant donné la prose d'une fiche, quand on la compare aux huit autres, alors elle n'emploie ni la même phrase d'ouverture ni le même moule de conclusion.
- Étant donné le délai affiché sur les neuf fiches, quand on le modifie dans le référentiel, alors une seule valeur est à changer.

---

### 3.4 SERVICES — 1 400 à 1 650 mots, FAQ de 8 questions comprise

**Intention.** Le visiteur sait laquelle des trois prestations le concerne, ce qu'elle coûte, combien de temps elle prend, ce qui est inclus, et ce qu'on attend de lui.

| # | Bloc | Rôle | Type | Mots | Matière |
|---|---|---|---|---|---|
| D1 | Titre + chapô | annoncer | H1 + 2 phrases | 30 – 45 | trois manières d'entrer dans l'atelier, **sans triade rhétorique** |
| D2 | Création sur mesure | vendre | texte long + liste inclus / non inclus + 2 vignettes de pièces | 200 – 250 | pour qui ; inclus : relevé, croquis coté, choix des matières, essai d'ampoules à domicile, fabrication, essai de 24 h, pose ou expédition, réglage à trois mois ; non inclus : les travaux électriques ; fourchettes §2.6 ; délai ; ce qu'il faut préparer (photos de jour, hauteur sous plafond, position des points) |
| D3 | Restauration | vendre et rassurer | texte long + 1 avant/après | 200 – 250 | ce qui se restaure ; ce qui ne se restaure pas (verre sur mesure introuvable, transformateur d'origine) ; le câblage textile n'est jamais conservé ; patine d'origine respectée, éclats stabilisés et non repeints ; prix et délais §2.5-2.6 ; photos à envoyer : le dessus, la douille, le câble, les marques éventuelles |
| D4 | Conseil éclairage | vendre l'immatériel | texte long + extrait de plan | 180 – 230 | pour un particulier en rénovation et pour un architecte d'intérieur ; livrable : un plan pièce par pièce (implantation, températures, intensités, variateurs, type de sources) ; visite 180 € déductibles ; plan 650 – 1 400 € ; ce qu'on regarde : orientation, couleur des murs, usages du soir |
| D5 | Comment ça se passe | lever l'inconnu | liste ordonnée de 8 étapes | 110 – 175 | premier contact → visite et relevé → croquis et devis sous 10 jours → acompte de 40 % → dessin d'exécution validé par écrit → fabrication et essai de 24 h → pose ou expédition → réglage sous trois mois |
| D6 | Délais et tarifs | trancher la question du prix | **tableau** 3 colonnes, 8 lignes | 60 + tableau | extrait des §2.5 et 2.6 |
| D7 | Garanties | rassurer après l'achat | texte court | 90 – 120 | §2.7, en phrases, sans énumération mécanique |
| D8 | Travailler avec un architecte | capter le prescripteur | texte court | 80 – 110 | dessin coté et fiche technique par pièce, planning calé sur le chantier, livraison groupée, facturation directe ou via l'agence, échantillons de finition prêtés |
| D9 | Questions fréquentes | lever les freins | 8 questions, réponses de 45 à 70 mots | 400 – 560 | questions 1 à 8 du §5 |
| D10 | Appel final | convertir | 1 phrase + bouton | 25 – 35 | « Prendre rendez-vous » → /contact |

**Critères d'acceptation**
- Étant donné la page Services, quand on mesure le contenu rédactionnel, alors il compte entre 1 400 et 1 650 mots.
- Étant donné les trois blocs de prestation, quand on lit leurs intertitres et leurs dernières phrases, alors aucun gabarit n'est reconduit d'un bloc à l'autre — en particulier « Ce que cela vous apporte » n'apparaît nulle part.
- Étant donné chaque prestation, quand on la lit, alors elle affiche une fourchette de prix, un délai, ce qui est inclus et au moins une chose qui ne l'est pas.
- Étant donné le tableau D6, quand on le compare aux §2.5 et 2.6, alors aucune valeur ne diverge.
- Étant donné la FAQ, quand on compte les questions, alors il y en a huit, formulées à la première personne du client, et aucune ne duplique une question de la page Contact.
- Étant donné le bloc D3, quand on cherche l'information de sécurité sur le câblage d'origine, alors elle est présente et affirmative.

---

### 3.5 CONTACT — 650 à 800 mots, 4 questions logistiques comprises

**Intention.** Le visiteur sait comment joindre l'atelier, ce qu'il doit préparer, ce qui se passera ensuite — et il comprend avant tout clic que le formulaire de démonstration n'envoie rien.

| # | Bloc | Rôle | Type | Mots | Matière |
|---|---|---|---|---|---|
| E1 | Titre + chapô | accueillir | H1 + 2 phrases | 30 – 45 | décrire l'endroit plutôt que l'objet ; une photo prise de jour vaut mieux qu'un long texte |
| E2 | Bandeau formulaire désactivé | honnêteté, **avant** le formulaire | encadré visible sans défilement | 25 – 35 | l'envoi est désactivé sur cette démonstration, aucun message n'est transmis. Une seule fois, sans commentaire de méthode |
| E3 | Formulaire, désactivé | démontrer la qualification du besoin | 10 champs + aides d'une ligne + bouton désactivé libellé « Envoi désactivé » | 90 – 130 | nom ; e-mail ; téléphone (facultatif) ; type de projet (création, restauration, conseil, autre) ; pièce concernée ; hauteur sous plafond (facultatif) ; budget envisagé, par fourchettes ; échéance souhaitée ; message ; photos (désactivé) ; consentement |
| E4 | Autres moyens | joindre autrement | texte court | 60 – 80 | téléphone §2.1, créneaux d'appel, réponse sous deux jours ouvrés, rendez-vous à l'atelier |
| E5 | Ce qui se passe ensuite | rassurer | 4 étapes courtes | 60 – 90 | accusé de réception, questions de cadrage, visite ou échange téléphonique, croquis et devis sous dix jours |
| E6 | Venir à l'atelier | pratique | texte court | 60 – 80 | Lyon 7e rive gauche, sur rendez-vous, pas de showroom, ce qu'on peut voir. **Ni adresse postale, ni carte à épingle** |
| E7 | Zone d'intervention | qualifier | texte + liste | 50 – 70 | §2.1 |
| E8 | Quatre questions logistiques | lever les derniers freins | 4 questions, 40 à 55 mots | 160 – 220 | questions 9 à 12 du §5 |

**Critères d'acceptation**
- Étant donné la page Contact affichée sur un mobile de 360 px de large, quand on la charge sans faire défiler, alors la mention de formulaire désactivé est déjà lisible.
- Étant donné le formulaire, quand on tente de le soumettre, alors rien n'est envoyé, le bouton est inopérant et libellé sans ambiguïté, et aucune donnée saisie ne quitte le navigateur.
- Étant donné la page, quand on compte les mentions du caractère désactivé du formulaire, alors il y en a exactement une dans le corps de page, plus la ligne du pied de page.
- Étant donné la page, quand on cherche une adresse postale, un numéro de rue ou une carte interactive, alors il n'y en a aucune.
- Étant donné le numéro de téléphone affiché, quand on vérifie son préfixe, alors il appartient à la plage `04 65 71 XX XX` réservée à la fiction.
- Étant donné les quatre questions de E8, quand on les compare aux huit de Services, alors aucune n'est redondante.

---

## 4. La fiche de pièce

### 4.1 Gabarit — 17 champs, tous obligatoires
1. `nom`
2. `typologie` — suspension | applique | lampe à poser | lampadaire | plafonnier | restauration
3. `annee` — 2022 à 2026
4. `photos` — 1 principale + 3 à 5 secondaires : éteinte de jour, allumée le soir, un détail de fabrication, la pièce en situation
5. `chapo` — 35 à 55 mots : d'où vient la demande, pour quel endroit
6. `matieres` — 3 à 6 entrées
7. `finition` — une ligne
8. `dimensions` — Ø ou L × H, hauteur de suspension réglable, poids
9. `lumiere` — nombre de sources, culot, **intensité en équivalent-watt par point**, température en K, IRC, variation possible ou non
10. `fabrication` — durée en semaines + 45 à 70 mots sur les gestes marquants
11. `contexte_de_pose` — 45 à 70 mots : type de pièce, hauteur sous plafond, contrainte rencontrée et solution
12. `prix` — fourchette + ce qui la fait varier
13. `declinaisons` — finitions, tailles, nombre de points
14. `delai_actuel` — valeur unique, gérée au référentiel
15. `pieces_voisines` — 2 liens
16. `service_lie` — 1 lien
17. `cta` — « Demander une pièce approchante » → /contact

### 4.2 Les neuf pièces

| # | Nom | Typologie | Matières | Dimensions | Lumière | Fabrication | Prix | Contexte de pose |
|---|---|---|---|---|---|---|---|---|
| 1 | **Traboule** | suspension d'escalier | laiton patiné brun, 5 verres soufflés opalins, câble textile coton noir, contrepoids acier | H réglable 2,80 m, Ø 32 cm par verre, 9,4 kg | 5 × E14, 2 700 K, équivalent 40 W par point, IRC 92, variable | 9 semaines, dont 3 chez le verrier | 3 900 – 5 200 € | cage d'escalier d'un immeuble ancien, 6,40 m sous plafond ; fixation sur solive avec platine de reprise, pose au treuil à deux |
| 2 | **Imposte** | suspension linéaire de table | laiton brossé verni mat, réflecteur repoussé, verre strié clair | L 96 cm, H 18 cm, suspension 65 – 120 cm, 4,2 kg | 3 × E27, 2 700 K, équivalent 50 W par point, IRC 90, variateur | 7 semaines | 1 450 – 1 900 € | table de 200 cm, plafond à 2,55 m, boîte de sortie décentrée : tige de déport de 40 cm |
| 3 | **Cerce** | suspension circulaire | laiton poli, cercle roulé Ø 90 cm, 8 tiges, verres coniques ambrés | Ø 90 cm, H 24 cm, 7,8 kg | 8 × G9, 2 400 K, équivalent 25 W par point, IRC 90 | 10 semaines | 3 200 – 4 100 € | salle à manger sous verrière, 3,10 m ; triple point de fixation, un cercle ne pardonne pas le faux-plomb |
| 4 | **Larmier** | applique à casquette | acier thermolaqué noir texturé, intérieur laiton étamé | L 22 cm, P 11 cm, H 14 cm, 1,3 kg | 1 × E14, 2 700 K, équivalent 25 W, IRC 90, lumière rasante | 5 semaines ; 8 pour une série de 6 | 420 – 560 € l'unité ; 2 200 € les six | couloir d'appartement, boîtiers existants à 1,90 m, gabarit de perçage fourni |
| 5 | **Meneau** | applique verticale | laiton brossé, diffuseur verre sablé | H 62 cm, l 6 cm, P 8 cm, 1,9 kg | module LED remplaçable, 2 700 K, équivalent 40 W, IRC 95, IP44 | 6 semaines | 590 – 780 € | de part et d'autre d'un miroir de salle de bains ; alimentation sortant sous le carrelage, platine de rattrapage |
| 6 | **Doucine** | lampe à poser | globe soufflé fumé gris, socle noyer huilé tourné, tige laiton, câble textile écru, interrupteur à pied | H 44 cm, Ø 24 cm, 2,6 kg | 1 × E27, 2 400 K, équivalent 40 W, IRC 92 | 6 semaines | 680 – 890 € | bout de canapé ; prise éloignée de 2,20 m, câble de 3 m posé le long de la plinthe |
| 7 | **Encorbellement** | lampadaire liseuse | acier noir mat, bras laiton, réflecteur repoussé, base fonte de 6 kg | H 168 cm, déport 78 cm, 9,1 kg | 1 × E27, 2 700 K, équivalent 60 W, IRC 90, variateur au pied | 8 semaines | 1 250 – 1 650 € | coin lecture, le bras passe au-dessus du dossier d'un fauteuil |
| 8 | **Vasistas** | plafonnier plat | cadre laiton brossé, verre opalin, joint feutre | Ø 38 cm, H 9 cm, 2,8 kg | module LED remplaçable, 3 000 K, équivalent 75 W, IRC 90 | 6 semaines | 740 – 950 € | couloir sous combles, 2,10 m sous plafond, pose au ras |
| 9 | **Suspension d'atelier des années 1930, remise en lumière** | restauration, sans nom de modèle ni marque | tôle émaillée blanche à l'intérieur, verte à l'extérieur ; potence acier | Ø 40 cm, H 22 cm | 1 × E27, 2 700 K, équivalent 60 W | 3 semaines | 320 € l'intervention | dépose complète du câblage textile, douille porcelaine neuve, mise à la terre, redressage de la collerette, molette refaite au tour, éclats d'émail stabilisés et non repeints |

---

## 5. FAQ — 12 questions, réparties

**Sur Services (D9), 8 questions**
1. **Combien de temps avant d'avoir ma pièce ?** Six à dix semaines, trois de plus si le verre est soufflé. Ce qui allonge vraiment : l'hésitation sur le verre, les séries, un devis validé tard.
2. **Quel budget prévoir ?** Fourchettes par typologie ; ce qui fait bouger le prix : le verre, le nombre de points, la finition, la hauteur de suspension.
3. **Comment se passe une commande ?** Les huit étapes, du premier appel au réglage à trois mois. Acompte de 40 %.
4. **Est-ce aux normes, et qui raccorde ?** Fabrication conforme, classe I ou II, IP adapté à la pièce ; le luminaire est posé sur un point existant, tout le reste relève d'un électricien.
5. **Peut-on choisir la couleur de la lumière ?** De 2 200 à 3 000 K en habitat, IRC 90 au minimum ; des ampoules d'essai sont prêtées avant validation.
6. **Peut-on faire varier l'intensité ?** Oui, avec un variateur compatible et des sources dimmables ; les vieux variateurs à triac et les LED premier prix posent problème.
7. **Mon ancien luminaire est-il récupérable ?** Le plus souvent oui. Restent irrécupérables un verre sur mesure introuvable et certains transformateurs d'origine. Le câblage textile n'est jamais conservé.
8. **Et si quelque chose casse ?** Deux ans sur l'électrique, cinq ans sur la structure, pièces détachées tenues dix ans, verre refait en deux à quatre semaines.

**Sur Contact (E8), 4 questions**
9. **Vous déplacez-vous chez moi ?** Métropole incluse, jusqu'à 60 km, au-delà sur devis. Ce qu'on regarde pendant la visite : hauteur, points existants, orientation, couleur des murs.
10. **Livrez-vous hors région ?** Oui, en caisse bois sur mesure par transporteur ; la pose revient à un électricien local, le plan de fixation est fourni.
11. **J'ai une échéance serrée, c'est possible ?** Parfois, en jouant sur une pièce déjà dessinée ou une finition disponible ; l'atelier le dit franchement quand ce n'est pas tenable.
12. **Peut-on se voir un samedi ?** Le samedi matin sur rendez-vous, hors fermeture d'août.

**Critères d'acceptation**
- Étant donné les douze questions, quand on les lit, alors chacune est formulée comme un client la poserait, à la première personne, et non comme un intertitre marketing.
- Étant donné chaque réponse, quand on la lit, alors elle contient au moins une donnée concrète — durée, prix, norme, matière — issue du §2.
- Étant donné l'ensemble des réponses, quand on cherche une formule d'ouverture répétée, alors aucune n'apparaît deux fois.
- Étant donné au moins deux réponses, quand on les lit, alors elles énoncent franchement une limite ou un refus, sans compensation immédiate.

---

## 6. Maillage et appels à l'action

**En-tête** : Accueil · L'atelier · Collections · Services · Contact, plus un bouton persistant « Prendre rendez-vous ».
**Pied de page des 5 pages** : plan du site ; zone d'intervention et horaires ; téléphone ; liens Mentions légales et Confidentialité ; ligne d'auteur unique « Site fictif de démonstration — conçu et réalisé par Arnaud Porcel ».

| Page | Liens sortants | Appel principal | Appel secondaire |
|---|---|---|---|
| Accueil | 3 fiches, /latelier, /collections, /services, /contact | « Parler de votre projet » → /contact | « Voir les pièces » → /collections |
| L'atelier | /collections, /services, /contact | « Voir les pièces sorties d'ici » → /collections | « Prendre rendez-vous » → /contact |
| Collections (index) | 9 fiches, /services | « Demander une pièce approchante » → /contact | « Comment se passe une commande » → /services#etapes |
| Fiche de pièce | 2 pièces voisines, le service lié, /services#etapes, /collections | « Demander une pièce approchante » → /contact | « Voir toutes les pièces » → /collections |
| Services | 2 fiches par prestation, /latelier, /contact | « Prendre rendez-vous » → /contact | « Voir les pièces » → /collections |
| Contact | /collections, /services#faq | le formulaire, désactivé | le téléphone |

Règles : chaque fiche est atteignable en deux clics depuis l'accueil ; aucune page n'est un cul-de-sac ; un même libellé de bouton ne désigne jamais deux destinations ; les liens contextuels sont écrits dans la phrase, jamais en « cliquez ici ».

---

## 7. Ce qui manque à la liste des 5 pages — dit franchement

**Indispensable et absent, à ajouter hors des 5 pages, en lien de pied de page**
1. **Mentions légales.** Obligation légale française pour tout site public (LCEN, article 6-III). Elles nomment l'éditeur **réel** — Arnaud Porcel — et l'hébergeur, et disent en toutes lettres que l'atelier présenté est une création destinée à démontrer un savoir-faire. C'est là, et nulle part ailleurs, que la fiction s'explique. Sans cette page, le site est en défaut, et un prospect qui le remarque en tire exactement la mauvaise conclusion.
2. **Politique de confidentialité.** Dès qu'un formulaire affiche des champs nom, e-mail et photos, il faut dire ce qui serait collecté, pourquoi, combien de temps et comment s'y opposer — même si l'envoi est désactivé. Y ajouter la mention de mesure d'audience si un outil est branché.
3. **Page 404 tenue.** Un lien mort sur une démonstration de vitrine se paie cash.

**Recommandé, à arbitrer**
4. **Un journal d'atelier**, trois à cinq billets courts : une pièce en cours, un problème de patine, un chantier. C'est le seul substitut honnête aux témoignages interdits pour donner de la fraîcheur et du référencement local. Coût : de la rédaction récurrente.
5. **Une page par zone d'intervention**, classique en référencement local d'artisan. Aujourd'hui traité en bloc dans Accueil et Contact, ce qui suffit à la démonstration.

**Vigilances que la liste ne couvre pas**
6. **La preuve sans témoignage.** Les avis étant interdits, la réassurance repose entièrement sur les chantiers datés et racontés avec leurs contraintes, les matières nommées, les procédés détaillés, les garanties écrites, les prix affichés, les délais annoncés. Le plan les répartit exprès sur les cinq pages. Le rédacteur ne doit surtout pas compenser l'absence d'avis par des superlatifs.
7. **La production visuelle.** Ce plan appelle **45 à 55 visuels** : neuf fiches à quatre ou six images, plus une douzaine pour Accueil, L'atelier et Services. Sans eux, les pages seront des murs de texte et la démonstration se retournera contre son auteur. C'est le vrai poste de charge, et un arbitrage à poser avant d'écrire une ligne.
8. **Aucun label officiel.** « Artisan d'art », « Entreprise du Patrimoine Vivant », « Meilleur Ouvrier de France » sont des titres réels et protégés. Interdits, même en décor.
9. **Le portrait du fondateur.** Si Marc Vernier est nommé, aucune photo de visage ne doit apparaître (cf. §0.2).

---

## 8. Critères d'acceptation transverses

- Étant donné le corpus complet, quand on recherche « lumen », « Lumen » ou l'unité « lm », alors on obtient **zéro occurrence**, y compris dans les fiches techniques et les attributs d'images.
- Étant donné le corpus complet, quand on recherche « ce que cela vous apporte », alors on obtient zéro occurrence.
- Étant donné les cinq pages, quand on additionne le contenu rédactionnel, alors le total est compris entre 5 680 et 7 040 mots.
- Étant donné le corpus complet, quand on cherche une phrase de plus de six mots répétée à l'identique dans deux pages différentes, alors on n'en trouve aucune.
- Étant donné le corpus complet, quand on cherche des énumérations ternaires négatives et des antithèses en moule, alors on en compte au plus deux sur l'ensemble du site.
- Étant donné le corpus complet, quand on cherche une phrase qui commente le site, sa méthode de fabrication ou son statut de démonstration ailleurs qu'au pied de page, dans le bandeau du formulaire et dans les mentions légales, alors on n'en trouve aucune.
- Étant donné le corpus complet, quand on cherche le nom d'Arnaud Porcel, alors il n'apparaît que dans le pied de page et les mentions légales.
- Étant donné **chaque nom propre inventé** — atelier, fondateur, pièces — quand on ouvre le journal du §0, alors on y trouve sa requête, sa date et son verdict, et aucun ne désigne une entreprise, une marque, un modèle ou une personne identifiable dans le métier.
- Étant donné les données chiffrées, quand on les compare entre deux pages, alors elles sont strictement cohérentes, et chacune n'est définie qu'à un seul endroit.
- Étant donné le site, quand on cherche un témoignage, un avis, une note, une étoile, un logo de client ou un compteur de clients, alors on n'en trouve aucun.
- Étant donné le site, quand on cherche une adresse postale, une carte à épingle, un numéro hors plage de fiction ou une photographie de visage, alors on n'en trouve aucun.
- Étant donné une lecture à voix haute d'une page au hasard, quand on écoute, alors on entend un artisan qui parle de son travail, avec au moins une aspérité par page : un refus, une limite, un ratage, une préférence non justifiée.

---

## 9. Ordre de production conseillé

1. Décisions à prendre par le client : fondateur nommé ou non (§0.2), volume de visuels (§7.7).
2. Contrôles restants sur le nom : INPI classes 11 et 35, whois du domaine, sous-domaine Vercel (§0.1).
3. Gel du référentiel §2 — une seule source, tenue à part.
4. Rédaction des neuf fiches : le plus long, le plus structurant, et ce qui alimente toutes les autres pages.
5. Services, puis L'atelier.
6. Accueil en dernier : c'est une vitrine des quatre autres, elle s'écrit une fois le fond posé.
7. Contact, puis les pages légales.
8. Relecture « oreille » sur les tells, contrôle des critères transverses (§8), recherche finale de « lumen » sur tout le dépôt.
