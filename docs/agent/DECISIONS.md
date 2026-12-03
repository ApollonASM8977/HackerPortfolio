# Décisions — HackerPortfolio

Chaque décision qui compte : ce qui a été décidé, pourquoi, ce qui a été écarté, la confiance et la date où on la revoit. « Résultat constaté » se remplit quand on sait si la décision était la bonne.

### D-1 — 2026-12-02 — Fusion de `stg` (9e67430) vers `main` : NO GO tant que le lot de corrections n'est pas prouvé
- Conseil : formation `prod-web` (revue avant mise en production), conseil `web` ; membres `web.security`, `web.testing`, `web.speed`, `web.uat`, `web.release`, `numerique.cookies` ; niveau atteint : conseil `web`, sans montée au responsable sécurité (aucun constat grave) ; audit À RENFORCER (les faits ne sont pas datés dans le verdict, le décompte des inconnus est à revoir) ; outil Claude Code (Haiku, Sonnet, Opus).
- Faits du : 2026-12-02, code de `stg` 9e67430 ; les mesures curl et Lighthouse portent sur le site en ligne, qui vient de `main`.
- Décision : NO GO pour fusionner `stg` vers `main` aujourd'hui. GO quand les étapes 1 à 5 du plan sont prouvées sur une preview Vercel de `stg`, sorties collées, et que le propriétaire a donné son accord écrit.
- Raisons :
  1. Les deux tâches principales du visiteur échouent : le formulaire de contact n'est pas branché (le message « ⚠ Configure Formspree » est visible du public), et les deux liens « CV » pointent vers `resume.pdf`, absent de `public/`, donc ils livrent la page HTML.
  2. `vercel.json` renvoie toutes les adresses vers `index.html` : `/robots.txt`, `/sitemap.xml` et toute adresse inconnue répondent en HTML avec le code 200. Il n'y a ni page 404 ni ErrorBoundary.
  3. `npm run lint` signale 6 erreurs, alors que lint et build sont exigés avant chaque push ; il n'existe aucune suite de tests.
  4. Il n'y a ni politique de confidentialité ni conditions d'utilisation, alors que le formulaire envoie des données personnelles à un tiers ; le compteur `apollon_visits` est écrit dans le navigateur (localStorage) dès l'ouverture, sans choix du visiteur.
  5. Lighthouse mobile : médiane 92 sur 5 essais (plage 90 à 95), pour une cible de 96 ; 134 usages de gris sous le contraste de 4,5:1. En sécurité, aucun constat grave ; il manque la CSP, la protection contre l'affichage dans un cadre étranger, `nosniff` et Referrer-Policy (gravité moyenne).
- Options rejetées : GO avec conditions (position du membre sécurité : juste dans son périmètre, pas pour l'ensemble).
- Confiance : 50 % (Moyenne) = 18 vérifiés / 22 = 82 %, plafonné à 50 % parce que le résultat du scan de l'historique était inconnu au moment du verdict.
- Fait nouveau (2026-12-03, vérifié) : le workflow Security du 2026-12-01 sur `stg` 9e67430 a passé gitleaks sur tout l'historique (31 commits) sans trouver de secret. L'inconnu bloquant est levé ; le NO GO ne change pas, il repose sur les autres faits.
- Désaccord restant : le membre sécurité dit GO avec conditions ; les membres livraison, recette et tests disent NO GO. Le membre tests reste minoritaire : pour cette fusion, une preuve manuelle avec les sorties collées est acceptée, et des tests Playwright suivront, avec une date.
- Plan :
  1. Lire le résultat du scan de l'historique : fait (voir le fait nouveau).
  2. Le propriétaire fournit ou décide : l'identifiant Formspree ; `resume.pdf` ou le retrait des deux liens ; le compteur (suppression ou consentement) ; une palette de gris à 4,5:1 au moins, ou une exception datée ; les textes de confidentialité et de conditions (nommer Formspree et Google Fonts).
  3. Sur `stg` : l'identifiant Formspree dans une variable publique `VITE_…`, le champ `_gotcha` et `maxLength` ; `public/resume.pdf`, `robots.txt` et `sitemap.xml` ; une page 404 et un ErrorBoundary, avec une réécriture limitée aux vraies routes (ou un `noindex`) ; lint à 0 erreur ; le compteur corrigé ; les pages de confidentialité et de conditions. Dans le même lot : `nosniff`, protection contre l'affichage dans un cadre, Referrer-Policy, CSP en mode Report-Only.
  4. Sur la preview, sorties collées : redirection HTTP vers HTTPS ; type de contenu de `/robots.txt`, `/sitemap.xml` et `/resume.pdf` ; une adresse inconnue renvoie 404 ou porte un `noindex` ; un envoi réel du formulaire est reçu ; Lighthouse 5 fois (médiane) ; pas de défilement horizontal à 360 et 412 px ; retour arrière chronométré.
  5. Le propriétaire écrit ses décisions sur ce qui reste sous les checklists, puis donne son accord pour la fusion.
  6. Fusion, puis les tests de fumée de l'étape 4 sur la production.
  7. Ensuite, chacun avec une date : Playwright sur 3 parcours ; découpage du JS, polices servies par le site, cache `immutable`, décalage d'affichage du panneau BIOS ; CSP appliquée ; apple-touch-icon et manifest ; langue du chatbot.
- Conditions d'arrêt (après la fusion, revenir au déploiement précédent) : un test de fumée échoue ; page blanche, ErrorBoundary affiché au chargement ou CSP qui bloque l'affichage ; l'envoi de test du formulaire n'arrive pas, ou le message ⚠ est encore visible ; la médiane Lighthouse en production est plus de 5 points sous celle de la preview ; un stockage non inventorié ou un secret dans le JS servi.
- À revoir le : dès que les sorties de l'étape 4 sont collées, au plus tard le 2026-12-09.   Résultat constaté : (à remplir)
