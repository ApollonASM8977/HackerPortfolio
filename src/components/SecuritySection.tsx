// © 2026 Aboubacar Sidick Meite (ApollonASM8977) — All Rights Reserved
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { GlitchText } from './GlitchText';
import { useLang, useT } from '../i18n/lang';
import { SCANS, TRAFFIC } from '../security-status';

const f = (d = 0) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: d } });

/* ── 1. Live check: the browser reads this site's own response headers (same origin, nothing sent elsewhere) ── */
const HEADER_CHECKS = [
  { key: 'strict-transport-security', name: 'Strict-Transport-Security', en: 'HTTPS only, even when someone types http://', fr: 'HTTPS seulement, même si on tape http://' },
  { key: 'content-security-policy', name: 'Content-Security-Policy', en: 'scripts, styles and fonts from this site only', fr: 'scripts, styles et polices de ce site uniquement' },
  { key: 'x-frame-options', name: 'X-Frame-Options', en: 'no other site can frame this one (clickjacking)', fr: "aucun autre site ne peut l'encadrer (clickjacking)" },
  { key: 'x-content-type-options', name: 'X-Content-Type-Options', en: 'files are never run as another type', fr: "un fichier n'est jamais exécuté comme un autre type" },
  { key: 'referrer-policy', name: 'Referrer-Policy', en: 'other sites only see the domain, not the page', fr: 'les autres sites ne voient que le domaine, pas la page' },
];

function LiveHeaders() {
  const t = useT();
  const [headers, setHeaders] = useState<Record<string, string> | null>(null);
  const [failed, setFailed] = useState(false);
  // Read once when the section opens: the page protocol, the cookies it holds, the other origins it has called.
  const [extra] = useState(() => ({
    https: location.protocol === 'https:',
    cookies: document.cookie.split(';').filter(c => c.trim()).length,
    thirdParty: [...new Set(performance.getEntriesByType('resource')
      .map(e => { try { return new URL(e.name).origin; } catch { return location.origin; } })
      .filter(o => o !== location.origin))],
  }));

  useEffect(() => {
    fetch('/', { method: 'HEAD', cache: 'no-store' })
      .then(r => {
        const h: Record<string, string> = {};
        r.headers.forEach((v, k) => { h[k] = v; });
        setHeaders(h);
      })
      .catch(() => setFailed(true));
  }, []);

  const csp = headers?.['content-security-policy'] ?? headers?.['content-security-policy-report-only'];
  const cspMode = headers?.['content-security-policy'] ? 'enforced' : headers?.['content-security-policy-report-only'] ? 'report-only' : null;

  return (
    <div className="hacker-panel p-5 w-full flex flex-col gap-3">
      <p className="mono text-[#808080] text-xs">$ curl -sI {typeof location !== 'undefined' ? location.host : ''} <span className="text-[#00ff41]">--live</span></p>
      {!headers && !failed && <p className="mono text-xs text-[#00d4ff]">{t('reading headers…', 'lecture des en-têtes…')}<span className="blink">█</span></p>}
      {failed && <p className="mono text-xs text-[#ff6b6b]">{t('Could not read the headers from this browser.', "Impossible de lire les en-têtes depuis ce navigateur.")}</p>}
      {headers && (
        <ul className="flex flex-col gap-2.5">
          {HEADER_CHECKS.map(c => {
            const value = c.key === 'content-security-policy' ? csp : headers[c.key];
            return (
              <li key={c.key} className="flex gap-3 items-start">
                <span className={`mono text-xs mt-0.5 shrink-0 ${value ? 'text-[#00ff41]' : 'text-[#ff6b6b]'}`} aria-hidden="true">{value ? '[✓]' : '[✗]'}</span>
                <div className="min-w-0">
                  <p className="mono text-xs text-[#c9d1d9]">
                    {c.name}
                    {c.key === 'content-security-policy' && cspMode && (
                      <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded ${cspMode === 'enforced' ? 'text-[#00ff41] border border-[#00ff4144]' : 'text-[#ffcc00] border border-[#ffcc0044]'}`}>
                        {cspMode === 'enforced' ? t('blocking', 'bloquante') : t('monitor mode', 'mode surveillance')}
                      </span>
                    )}
                    <span className="sr-only">{value ? t(': present', ' : présent') : t(': missing', ' : absent')}</span>
                  </p>
                  <p className="text-[#8f8f8f] text-[11px] leading-5">{t(c.en, c.fr)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <div className="flex flex-wrap gap-2 pt-1 mono text-[11px]">
        <span className={`px-2 py-0.5 rounded border ${extra.https ? 'text-[#00ff41] border-[#00ff4144]' : 'text-[#ffcc00] border-[#ffcc0044]'}`}>
          {extra.https ? 'TLS ✓' : t('TLS: not on this local copy', 'TLS : pas sur cette copie locale')}
        </span>
        <span className="px-2 py-0.5 rounded border text-[#00d4ff] border-[#00d4ff44]">cookies: {extra.cookies}</span>
        <span className="px-2 py-0.5 rounded border text-[#00d4ff] border-[#00d4ff44]">
          {t('third-party requests so far', 'requêtes tierces jusque-là')}: {extra.thirdParty.length ? extra.thirdParty.map(o => o.replace('https://', '')).join(', ') : '0'}
        </span>
      </div>
    </div>
  );
}

/* ── 2. Firewall animation: requests meet the site's real rules (an illustration of those rules, not live traffic) ── */
type Packet = { id: number; row: number; req: string; allow: boolean; rule: string };

function FirewallAnimation() {
  const t = useT();
  const [packets, setPackets] = useState<Packet[]>([]);
  const [log, setLog] = useState<Packet[]>([]);
  const [counts, setCounts] = useState({ allow: 0, deny: 0 });
  const [reduced] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const next = useRef(0);

  useEffect(() => {
    if (reduced) return;
    const spawn = () => {
      if (document.hidden) return;
      const i = next.current++;
      const tr = TRAFFIC[i % TRAFFIC.length];
      const p: Packet = { id: i, row: i % 3, req: tr.req, allow: tr.allow, rule: tr.rule };
      setPackets(ps => [...ps, p]);
      setTimeout(() => {
        setCounts(c => (p.allow ? { ...c, allow: c.allow + 1 } : { ...c, deny: c.deny + 1 }));
        setLog(l => [p, ...l].slice(0, 5));
      }, p.allow ? 2300 : 1300);
      setTimeout(() => setPackets(ps => ps.filter(x => x.id !== p.id)), 2700);
    };
    spawn();
    const timer = setInterval(spawn, 1100);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <div className="hacker-panel p-5 w-full flex flex-col gap-4">
      <div className="flex items-center justify-between mono text-[11px]">
        <span className="text-[#8f8f8f]">internet</span>
        <span className="text-[#00ff41]">ALLOW {counts.allow}</span>
        <span className="text-[#ff6b6b]">DENY {counts.deny}</span>
        <span className="text-[#8f8f8f]">apollon-portfolio</span>
      </div>
      {!reduced && (
        <div className="fw-lane relative h-28 rounded-lg border border-[#1a2332] bg-[#05080c] overflow-hidden" aria-hidden="true">
          <div className="fw-wall absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1.5 rounded-full" />
          <span className="absolute top-1 left-1/2 -translate-x-1/2 mono text-[9px] text-[#00ff41] bg-[#05080c] px-1 whitespace-nowrap">WAF · CSP · HSTS</span>
          {packets.map(p => (
            <span key={p.id}
              className={`fw-packet ${p.allow ? 'fw-pass' : 'fw-block'} absolute mono text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap`}
              style={{ top: 22 + p.row * 28 }}>
              {p.req}
            </span>
          ))}
        </div>
      )}
      <div className="mono text-[11px] flex flex-col gap-1 min-h-[96px]" aria-hidden="true">
        {log.map(p => (
          <p key={p.id} className={p.allow ? 'text-[#00ff41]' : 'text-[#ff6b6b]'}>
            [{p.allow ? 'ALLOW' : 'DENY '}] {p.req} <span className="text-[#8f8f8f]">— {p.rule}</span>
          </p>
        ))}
      </div>
      <p className="text-[#8f8f8f] text-[11px] leading-5">
        {t('An illustration of the real rules set in this site\'s vercel.json, not live traffic.',
           'Une illustration des vraies règles du fichier vercel.json de ce site, pas du trafic en direct.')}
      </p>
      <table className="w-full text-left text-[11px]">
        <caption className="sr-only">{t('Firewall rules of this site', 'Règles du firewall de ce site')}</caption>
        <thead><tr className="mono text-[#808080]"><th className="py-1 pr-2 font-normal">{t('Rule', 'Règle')}</th><th className="py-1 font-normal">{t('What it stops', "Ce qu'elle bloque")}</th></tr></thead>
        <tbody className="text-[#aaa]">
          <tr className="border-t border-[#1a2332]"><td className="py-1.5 pr-2 mono text-[#c9d1d9]">WAF deny</td><td>{t('probes for secrets and admin panels: /.env, /.git, /wp-admin, /phpmyadmin…', 'les sondes de secrets et de panneaux admin : /.env, /.git, /wp-admin, /phpmyadmin…')}</td></tr>
          <tr className="border-t border-[#1a2332]"><td className="py-1.5 pr-2 mono text-[#c9d1d9]">CSP</td><td>{t('injected scripts, foreign fonts and styles, forms posting elsewhere', "les scripts injectés, polices et styles étrangers, formulaires envoyés ailleurs")}</td></tr>
          <tr className="border-t border-[#1a2332]"><td className="py-1.5 pr-2 mono text-[#c9d1d9]">X-Frame-Options</td><td>{t('clickjacking through an invisible frame', 'le clickjacking par un cadre invisible')}</td></tr>
          <tr className="border-t border-[#1a2332]"><td className="py-1.5 pr-2 mono text-[#c9d1d9]">HSTS</td><td>{t('downgrade to plain HTTP', 'le retour au HTTP non chiffré')}</td></tr>
          <tr className="border-t border-[#1a2332]"><td className="py-1.5 pr-2 mono text-[#c9d1d9]">DDoS</td><td>{t("floods: Vercel's platform mitigation, on every plan", 'les inondations de requêtes : la protection de la plateforme Vercel, sur toutes les offres')}</td></tr>
        </tbody>
      </table>
    </div>
  );
}

/* ── 3. Audit method (from the owner's own engagement kit: 10 documents) ── */
const PHASES = [
  { en: ['Qualify', 'First contact, the real need, a signed NDA.'], fr: ['Qualifier', 'Premier contact, le vrai besoin, un accord de confidentialité signé.'] },
  { en: ['Propose', 'A written proposal and contract: scope, price, dates.'], fr: ['Proposer', 'Une proposition et un contrat écrits : périmètre, prix, dates.'] },
  { en: ['Scope', 'Rules of engagement and a signed authorization. No test without it.'], fr: ['Cadrer', "Règles d'engagement et autorisation signée. Aucun test sans elle."] },
  { en: ['Prepare', 'Kick-off, accounts, test windows, emergency contacts.'], fr: ['Préparer', "Lancement, comptes de test, créneaux, contacts d'urgence."] },
  { en: ['Test by hand', 'A test plan built on the OWASP Web Security Testing Guide.'], fr: ['Tester à la main', "Un plan de test bâti sur l'OWASP Web Security Testing Guide."] },
  { en: ['Test with AI', 'An AI-assisted pass, run under the same rules and logged.'], fr: ["Tester avec l'IA", 'Un passage assisté par IA, sous les mêmes règles, journalisé.'] },
  { en: ['Report', 'Each finding rated by risk, with its proof and its fix.'], fr: ['Rapporter', 'Chaque constat classé par risque, avec sa preuve et sa correction.'] },
  { en: ['Close', 'Debrief, retest of the fixes, destruction of the data.'], fr: ['Clore', 'Restitution, retest des corrections, destruction des données.'] },
];

function AuditMethod() {
  const { lang } = useLang();
  const t = useT();
  return (
    <div className="w-full flex flex-col gap-4">
      <ol className="relative flex flex-col gap-3 border-l border-[#1a2332] ml-2">
        {PHASES.map((p, i) => {
          const [title, text] = lang === 'fr' ? p.fr : p.en;
          return (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }} className="pl-5 relative">
              <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full border-2 border-[#00ff41] bg-[#070b10]" aria-hidden="true" />
              <p className="mono text-xs"><span className="text-[#00d4ff]">phase_{i}</span> <span className="text-white font-bold">{title}</span></p>
              <p className="text-[#aaa] text-xs leading-6">{text}</p>
            </motion.li>
          );
        })}
      </ol>
      <div className="hacker-panel p-4 text-xs text-[#aaa] leading-6">
        <p className="mono text-[#ffcc00] mb-1">{t('GRC lens', 'Regard GRC')}</p>
        <p>{t('Every engagement leaves a paper trail an auditor can follow: who authorized what, what was tested, what was found, what was fixed and retested. Frameworks I work from: OWASP WSTG and ASVS today, ISO/IEC 27001 next (Foundation, then Lead Auditor).',
              "Chaque mission laisse une trace qu'un auditeur peut suivre : qui a autorisé quoi, ce qui a été testé, trouvé, corrigé et retesté. Référentiels de travail : OWASP WSTG et ASVS aujourd'hui, ISO/IEC 27001 ensuite (Foundation, puis Lead Auditor).")}</p>
      </div>
    </div>
  );
}

export function SecuritySection() {
  const t = useT();
  const { lang } = useLang();
  return (
    <div className="flex flex-col items-center w-full px-6 pt-16 pb-32 gap-14">
      <motion.div {...f(0)} className="text-center flex flex-col items-center gap-3 max-w-2xl">
        <h2 className="text-4xl font-bold text-white">
          {t('Audit & ', 'Audit & ')}<GlitchText color="#ff0040">{t('Security', 'Sécurité')}</GlitchText>
        </h2>
        <p className="text-[#8f8f8f] text-sm leading-7">
          {t('This site audits itself: its protections are read live from your browser, its scans are dated, and its method is the one I use on authorized engagements.',
             "Ce site s'audite lui-même : ses protections sont lues en direct depuis ton navigateur, ses scans sont datés, et sa méthode est celle que j'applique en mission autorisée.")}
        </p>
      </motion.div>

      <motion.section {...f(0.1)} className="w-full max-w-2xl flex flex-col items-center gap-3" aria-labelledby="sec-live">
        <h3 id="sec-live" className="mono text-[#808080] text-xs">$ ./check_headers.sh</h3>
        <LiveHeaders />
      </motion.section>

      <motion.section {...f(0.15)} className="w-full max-w-2xl flex flex-col items-center gap-3" aria-labelledby="sec-fw">
        <h3 id="sec-fw" className="mono text-[#808080] text-xs">$ sudo ufw status verbose</h3>
        <FirewallAnimation />
      </motion.section>

      <motion.section {...f(0.2)} className="w-full max-w-2xl flex flex-col items-center gap-3" aria-labelledby="sec-scans">
        <h3 id="sec-scans" className="mono text-[#808080] text-xs">$ cat last_scans.log</h3>
        <ul className="w-full grid sm:grid-cols-2 gap-3">
          {SCANS.map(s => (
            <li key={s.tool} className="hacker-panel p-4 flex flex-col gap-1">
              <p className="mono text-xs text-[#c9d1d9]">{s.tool}</p>
              <p className="text-[#8f8f8f] text-[11px] leading-5">{s.what[lang]}</p>
              <p className="mono text-sm text-[#00ff41] font-bold">{s.result[lang]}</p>
              <p className="mono text-[10px] text-[#808080]">{t('measured on', 'mesuré le')} {s.date}</p>
            </li>
          ))}
        </ul>
        <a href="/.well-known/security.txt" className="mono text-xs text-[#ffcc00] hover:underline">
          {t('Found a vulnerability? Report it → security.txt', 'Une faille ? Signale-la → security.txt')}
        </a>
      </motion.section>

      <motion.section {...f(0.25)} className="w-full max-w-2xl flex flex-col items-center gap-3" aria-labelledby="sec-method">
        <h3 id="sec-method" className="mono text-[#808080] text-xs">$ cat audit_method.md</h3>
        <AuditMethod />
      </motion.section>
    </div>
  );
}
