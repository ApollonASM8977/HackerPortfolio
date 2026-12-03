# HANDOFF — HackerPortfolio

Dernière mise à jour : 03/12/2026.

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
