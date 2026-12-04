/* Results of the site's own security checks. Each one says when and how it was measured: update the date and the
   numbers when a check is run again (security-kit, Lighthouse), never by hand without a run. */
export const SCANS = [
  { tool: 'gitleaks (security-kit)', what: { en: 'secrets in the whole git history', fr: "secrets dans tout l'historique git" },
    result: { en: '0 found', fr: '0 trouvé' }, date: '2026-12-04', ok: true },
  { tool: 'OSV-Scanner (security-kit)', what: { en: 'known vulnerabilities in dependencies', fr: 'failles connues dans les dépendances' },
    result: { en: '0 found', fr: '0 trouvée' }, date: '2026-12-04', ok: true },
  { tool: 'npm audit', what: { en: 'npm advisories', fr: 'alertes npm' },
    result: { en: '0', fr: '0' }, date: '2026-12-04', ok: true },
  { tool: 'Lighthouse 13.6.0', what: { en: 'mobile: performance · accessibility · best practices · SEO (local build)', fr: 'mobile : performance · accessibilité · bonnes pratiques · SEO (build local)' },
    result: { en: '98 · 100 · 100 · 100', fr: '98 · 100 · 100 · 100' }, date: '2026-12-04', ok: true },
] as const;

/* The real rules of vercel.json, as an animation plays them. `allow` is what the rule does to that request. */
export const TRAFFIC = [
  { req: 'GET /', allow: true, rule: 'HTTPS · 200' },
  { req: 'GET /.env', allow: false, rule: 'WAF deny · attack path' },
  { req: 'GET /fonts/inter.woff2', allow: true, rule: 'self · cache 1y' },
  { req: 'GET /wp-admin/', allow: false, rule: 'WAF deny · attack path' },
  { req: 'http:// → https://', allow: true, rule: 'HSTS · redirect' },
  { req: '<iframe evil.example>', allow: false, rule: 'X-Frame-Options: DENY' },
  { req: '<script src=cdn.evil>', allow: false, rule: "CSP script-src 'self'" },
  { req: 'GET /.well-known/security.txt', allow: true, rule: 'RFC 9116' },
  { req: 'GET /.git/config', allow: false, rule: 'WAF deny · attack path' },
  { req: 'POST formspree.io', allow: true, rule: 'CSP form-action' },
  { req: 'GET /phpmyadmin/', allow: false, rule: 'WAF deny · attack path' },
  { req: 'fetch api.github.com', allow: true, rule: 'CSP connect-src' },
] as const;
