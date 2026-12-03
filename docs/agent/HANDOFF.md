# HANDOFF — HackerPortfolio

Dernière mise à jour : 03/12/2026.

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
