# HANDOFF — HackerPortfolio

Dernière mise à jour : 04/12/2026.

## 04/12/2026 (suite 4) : certifications alignées sur LinkedIn, défis et writeups en français, flèches réparées

- ISC2 CC : le propriétaire précise que **LinkedIn fait foi**, pas le README GitHub (pas à jour) → ISC2 « candidat »,
  badge de l'accueil remplacé par IBM Cybersecurity, entrée 2024 retirée (`eb6c108`, poussé). `HeroTerminal.tsx`,
  importé nulle part et qui affichait encore « (ISC)² CC Certified », supprimé.
- Les 13 défis et les 13 writeups en français (`6f8f056`, pas poussé) : `src/i18n/fr-challenges.ts` (environ 250
  entrées, dans le seul fichier de la page des défis), `useTrWith()` ; les journaux de commandes des writeups restent
  en anglais.
- Flèches abîmées par la réparation d'encodage d'avril : « → » rétabli dans les séquences, le code Konami
  (↑↑↓↓←→←→BA), « ↓ » pour le CV, « φ(n) » dans Crypto 101.
- Vérifié en local, en français : titres, difficultés, descriptions, défi Hash ouvert, résumés des writeups ;
  0 violation de CSP ; 0 débordement ; lint 0, types 0.
- Graphify 0.9.112 installé sur le Mac (empreinte vérifiée), graphe du projet dans `graphify-out/` (exclu de git).

## 04/12/2026 (suite 3) : page Audit & Sécurité, vrai firewall, français et anglais, orientation GRC

- Demande du propriétaire : les certificats obtenus, l'orientation audit et GRC, des animations cyber (chargement,
  filtres, firewall), et les 4 améliorations (vrai firewall, page « le site s'audite lui-même », méthode d'audit,
  site bilingue). ISC2 CC confirmée obtenue par le propriétaire (« oui »), comme sur son profil GitHub ; HTB retiré ;
  « plusieurs filiales » gardé ; adresse LinkedIn inchangée.
- Fait (`4265ada`, pas poussé) :
  - page Audit & Sécurité :
    - le navigateur relit les en-têtes du site en direct ;
    - animation du firewall selon les vraies règles, annoncée comme une illustration ;
    - résultats de scans datés ;
    - méthode d'audit en 8 phases, tirée du kit de mission du propriétaire (OWASP WSTG, regard GRC) ;
  - `vercel.json` :
    - une règle Vercel WAF (`routes` + `mitigate: deny`, documentée sur vercel.com, 3 règles sur l'offre Hobby) pour
      `/.env`, `/.git`, `/wp-admin`, `/phpmyadmin`, `*.bak`, `*.sql`… ;
    - CSP **bloquante** au lieu de Report-Only ;
  - français et anglais sur les pages principales :
    - langue du navigateur, bouton FR/EN, `lang` en stockage local, ajouté à `privacy.html` ;
    - versions françaises de `privacy.html`, `terms.html` et `404.html` ;
  - orientation GRC et audit SI : rôles, bio, centres d'intérêt, ISO/IEC 27001 « prévue » ;
  - filtres animés des projets, chargement « cyber », raccourci G S ;
  - le chatbot suit la langue du site et ouvre la page Audit.
- Vérifié en local (serveur qui imite Vercel, règle de refus comprise) :
  - lint 0, types 0, build OK ;
  - `/.env`, `/.git/config`, `/wp-admin/` et `/backup.sql` donnent 403 ; `/`, `security.txt` et `privacy.html` donnent 200 ;
  - CSP bloquante : 0 violation sur toutes les pages (contrôle positif : `fetch` vers example.com bloqué et signalé) ;
  - 0 défilement horizontal à 390 px ;
  - contraste : seul le point « · » décoratif des en-têtes était sous le seuil, maintenant masqué aux lecteurs d'écran ;
  - Lighthouse mobile 98 / 100 / 100 / 100 (CLS 0,087, dont un décalage de 0,075 sans élément identifié : à
    surveiller) ;
  - captures en français envoyées.
- Reste :
  - traduire les 13 défis, les writeups et les sorties du terminal (checklist 1, point 19, pas encore rempli) ;
  - prouver sur la preview que Vercel applique bien la règle de refus et la CSP bloquante.

## 04/12/2026 (suite 2) : contenu à jour (kit LinkedIn du propriétaire) et `security.txt`

- Source des faits : le kit de profil LinkedIn et le rapport de carrière du propriétaire (documents Claude du 01/12/2026).
  Rien de confidentiel d'un employeur : pas de chiffres, pas de noms de filiales (le kit demande l'accord du tuteur avant
  d'écrire « 17 filiales » en public : le site dit « plusieurs filiales »).
- Fait (`5f0b56c`, pas poussé) :
  - section Expérience (SUNU Re, Sanlam Alliance, Zephyr Pulse, outils et laboratoires) ;
  - certifications : ajout de Fortinet FCA, IBM SkillsBuild et Cisco. ISC2 CC passe de « Obtained » à « Candidate », comme
    le disent les notes du propriétaire (bon d'examen expiré, candidat jusqu'en avril 2027), et CompTIA Security+ de
    « In progress » à « Preparing » ;
  - frise : IUGB pour la licence, les deux stages, l'entrée ISC2 2024 retirée ; lieu Abidjan (ouvert à l'Afrique de
    l'Ouest et au télétravail) partout, page de confidentialité comprise ;
  - accueil : badge ISC2 remplacé par Fortinet FCA, ligne « LIVE » sans HTB Season 6 (introuvable dans les deux
    documents) ;
  - projets : `security-kit` en premier, projets de sécurité avant les autres ;
  - terminal : commandes `experience` et `ufw status` (les vrais en-têtes de `vercel.json`, CSP annoncée « monitor
    mode » tant qu'elle est en Report-Only) ;
  - `public/.well-known/security.txt` (RFC 9116 : contact LinkedIn, expire le 01/06/2027) ; descriptions pour les
    moteurs de recherche.
- Vérifié en local : lint 0, types 0, build OK ; `security.txt` 200 `text/plain` ; captures à 390 px (accueil,
  Expérience) sans débordement ; `ufw status` répond dans le terminal.
- À confirmer par le propriétaire : ISC2 CC (badge obtenu ou candidat) ; HTB Season 6 ; « 17 filiales » publiable ;
  dates de Zephyr Pulse ; nouvelle adresse LinkedIn (si elle a été raccourcie, tous les liens du site sont à changer).

## 04/12/2026 (suite) : Lighthouse, et ce qu'il a trouvé

- Lighthouse 13.6.0 (accord du propriétaire ; version épinglée du kit de sécurité, dépendances arrêtées au 2026-11-25,
  installé à part avec `--ignore-scripts` : 118 paquets, aucun script d'installation, `npm audit` 0), mobile, sur le
  build de `stg` servi en local avec les en-têtes de `vercel.json` et la compression gzip. Ce Mac n'est pas une machine
  neutre : la preuve finale reste PageSpeed Insights sur la preview.
  - Avant (`dd9862a`) : performance 65 et 86 (2 mesures), accessibilité 92, bonnes pratiques 100, SEO 100 ; CLS 0,135 à
    0,192. Site en ligne (`main`, ancienne version) : 89, 91, 100, 91 (`robots.txt` invalide, champ sans libellé, pas de
    zone `main`).
  - Corrigé (`6f86171`) : l'écran de démarrage et le terminal de l'accueil grandissaient pendant la frappe et
    déplaçaient tout l'écran centré (hauteur réservée dès le début) ; les pages sont dans un `<main>` ; le champ du
    terminal a un nom ; la pluie Matrix dessinait des caractères latins accentués (chaîne de katakana enregistrée en
    double encodage UTF-8 lu comme cp1252, restaurée sans perte).
  - Après : 100, 100, 100, 100 sur 5 mesures mobiles (CLS 0,025) et en mode ordinateur. Captures 360 px : l'écran de
    démarrage et l'accueil gardent la même apparence ; la pluie dessine des katakana (55 sur 175 caractères, aucun
    caractère abîmé).
- `6f86171` n'est pas poussé (accord du propriétaire demandé).

## 04/12/2026 : tout le lot de corrections sur `stg` (accord du propriétaire : « corrige tout et fais le nécessaire »)

- Fait (commits `dca431f..` sur `stg`) :
  - espacement : la remise à zéro hors couche est supprimée (Tailwind la fait déjà dans sa couche de base) ; toutes les
    classes d'espacement marchent ; la rangée de badges ne déborde plus sur téléphone ;
  - polices Fira Code et Inter servies par le site (`public/fonts`), préchargées ; plus aucune requête vers Google ;
  - formulaire de contact : identifiant par `VITE_FORMSPREE_ID`, validation avec messages clairs, longueurs maximales,
    champ piège `_gotcha`, libellés reliés, statut annoncé aux lecteurs d'écran ; sans identifiant, un lien LinkedIn
    remplace le formulaire (l'avertissement public a disparu) ;
  - CV : les deux liens et la réponse du chatbot n'apparaissent que si `public/resume.pdf` existe au build ;
  - compteur de visites `apollon_visits` supprimé ;
  - `public/privacy.html` et `public/terms.html` (brouillons à relire par le propriétaire), liens dans les pieds de
    page, ajoutées au sitemap ;
  - contrastes : tous les gris de texte relevés à 4,5:1 au moins (`#808080`, `#8f8f8f`, `#7d8590`) ;
  - accessibilité : en-têtes des défis utilisables au clavier ; le terminal de l'accueil ne fait plus défiler toute la
    page au chargement et ne prend plus le focus sur téléphone ; bouton du son nommé ;
  - performance : pages intérieures chargées à la demande (JS initial 155 → 116 ko gzip), préchargées en arrière-plan ;
    cache d'un an pour `/assets` et `/fonts` ;
  - icônes d'écran d'accueil (180, 192, 512 px), manifest, URL canonique, `og:image:alt`, `twitter:image` ;
  - code mort retiré (`App.css`, `src/assets`, `tailwind.config.js` ignoré par Tailwind v4, `public/icons.svg`) ;
  - `cross-spawn` 7.0.6 → 7.1.2 (vérifié avant, voir `RESOURCES.md`) ; `npm audit` : 0.
- Vérifié en local (serveur qui imite Vercel, navigateur) : lint 0, build OK ; codes et types de `/`, `/privacy.html`,
  `/terms.html`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, des polices et des icônes ; 404 pour
  `/resume.pdf` et une adresse inconnue ; 0 violation de CSP sur tout le parcours (contrôle positif fait) ; 0 texte sous
  4,5:1 sur les 5 pages, les 13 défis et le chatbot à 360 px ; 0 défilement horizontal à 360, 412 et 1280 px (hors les
  0,35 s du glissement d'entrée, masqué) ; formulaire testé avec un faux identifiant et l'envoi intercepté.
- Reste au propriétaire : créer le formulaire Formspree et mettre son identifiant dans Vercel ; déposer
  `public/resume.pdf` ; relire les textes de confidentialité et de conditions ; donner son accord pour la fusion vers
  `main` après les preuves sur la preview.


## 03/12/2026 (suite) : corrections qui n'attendent aucune décision, sur `stg`

- Fait (5 commits, D-1 étape 3) :
  - `public/robots.txt` et `public/sitemap.xml` ;
  - réécriture fourre-tout supprimée de `vercel.json` (la navigation est un état React, la seule adresse réelle est `/`),
    `public/404.html` (noindex, sans script ni police tierce) et un ErrorBoundary autour de l'application ;
  - lint de 6 erreurs à 0, sans changer le comportement ;
  - en-têtes `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, et CSP en Report-Only (autorise Google Fonts, Formspree,
    l'API GitHub et le worker `blob:` de canvas-confetti).
- Vérifié en local, avec un serveur qui imite Vercel (en-têtes de `vercel.json`, `404.html` pour une adresse inconnue) :
  - `/` 200, `/robots.txt` 200 `text/plain`, `/sitemap.xml` 200 `application/xml`, `/resume.pdf` et une adresse inconnue 404 ;
  - les 4 en-têtes présents ; aucune violation de la CSP en parcourant l'accueil, les projets (API GitHub), les défis,
    Hash Cracker et le chatbot ;
  - 404 et ErrorBoundary sans défilement horizontal à 360 px, boutons de 44 px au moins ; `npm run lint` 0, `npm run build` OK.
- À prouver sur la preview Vercel, après le push : les en-têtes réels, la 404 servie par Vercel, la redirection HTTP vers
  HTTPS, la console sans violation de CSP, Lighthouse.
- Trouvé : la remise à zéro `* { margin: 0; padding: 0 }` de `src/index.css` est hors de toute couche (`@layer`). Avec
  Tailwind v4, elle annule toutes les classes de marge et d'espacement : 23 éléments sur 24 de l'accueil sont à 0 px. Le site
  en ligne l'a aussi, depuis le 17/04/2026 ; sur un téléphone de 360 px, la rangée de badges est coupée à droite. La
  correction tient en une ligne (la mettre dans `@layer base`), mais elle change l'apparence de tout le site : décision du
  propriétaire (captures avant / après envoyées le 03/12/2026).
- Reste (décisions du propriétaire) : Formspree, `resume.pdf` (les liens donnent maintenant une vraie 404), le compteur de
  visites, la palette de gris, les textes de confidentialité et de conditions, l'espacement.

## 03/12/2026 : revue avant mise en production

- Revue `prod-web` du 02/12/2026 sur `stg` 9e67430 : **NO GO** pour la fusion vers `main` tant que le lot de corrections
  n'est pas prouvé sur une preview (`docs/agent/DECISIONS.md` D-1, plan en 7 étapes).
- Scan de l'historique (gitleaks, 31 commits, workflow Security du 01/12/2026) : aucun secret.
- En attente du propriétaire : l'identifiant Formspree, `resume.pdf` ou le retrait des liens, le sort du compteur de visites,
  la palette de gris, les textes de confidentialité et de conditions.
- Peut commencer sur `stg` sans ces décisions : `robots.txt`, `sitemap.xml`, page 404 et ErrorBoundary avec une réécriture
  limitée aux vraies routes, lint à 0 erreur, en-têtes de sécurité (CSP en Report-Only d'abord). La page 404 est une
  proposition : son apparence reste la décision du propriétaire.
- `main` (site en ligne) n'a pas changé : 2d1acef.

## Où on en est

- `stg` = la branche de production + `AGENTS.md` + le scan de sécurité commun (déploiement du kit du 01/12/2026, accord du
  propriétaire « Oui, déploie partout ») : `.github/workflows/security.yml` (kit `ApollonASM8977/security-kit`) et `.github/dependabot.yml` (npm `/`, actions `/` ; PR mensuelles vers `stg`).
  `stg` ne donne qu'une adresse d'aperçu Vercel ; le site en ligne vient de `main`.
- Rapport de sécurité : `docs/agent/SECURITY_REPORT.md` (dépôt public : compteurs seulement).

## Suite

- Le passage du lundi, Dependabot et CodeQL ne travaillent que sur la branche par défaut : ils verront `stg` après une fusion
  vers la branche de production, à faire avec l'accord du propriétaire.
- Corriger ce que le rapport signale.
