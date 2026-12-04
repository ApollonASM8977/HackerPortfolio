# Ressources tierces — HackerPortfolio

| Nom | Source | Version | Licence | Pourquoi | Vérification |
|---|---|---|---|---|---|
| Fira Code et Inter (polices) | Google Fonts, `fonts.googleapis.com/css2?family=Fira+Code:wght@300..700&family=Inter:wght@300..700`, fichiers de `fonts.gstatic.com` | téléchargées le 04/12/2026, 14 fichiers woff2 (329 ko) | SIL Open Font License 1.1 | servies par le site lui-même (`public/fonts`) : plus de requête vers Google, plus de feuille de style bloquante d'une autre origine | fichiers woff2 vérifiés (`file`), mêmes sous-ensembles et `unicode-range` que Google |
| cross-spawn (dépendance d'eslint, développement seulement) | npm, `moxystudio/node-cross-spawn` | 7.1.2 (publiée le 29/11/2026) | MIT | corrige GHSA-ghv9-86vm-4v8m et GHSA-m6qr-m48x-3xhh (Windows) | 04/12/2026 : archives 7.0.6 et 7.1.2 comparées ; mêmes fichiers et même mainteneur, aucun script d'installation, aucun accès réseau ni nouvel accès à l'environnement, le diff ne fait que renforcer l'échappement de `cmd.exe` |
