// © 2026 Aboubacar Sidick Meite (ApollonASM8977) — All Rights Reserved
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { GlitchText } from './GlitchText';
import { RESUME_URL } from '../site';
import { useLang, useT } from '../i18n/lang';

/* ── Animated counter hook ───────────────────────────── */
function useAnimatedCounter(target: number, duration = 1400) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          setCount(Math.round(target * ease));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);

  return { count, ref };
}

/* ── Hash identifier ─────────────────────────────────── */
function identifyHash(h: string): { type: string; bits: number | null; color: string } {
  const s = h.trim();
  if (!s) return { type: '', bits: null, color: '#808080' };
  if (/^\$2[aby]\$/.test(s)) return { type: 'bcrypt', bits: null, color: '#a855f7' };
  if (/^\$1\$/.test(s))      return { type: 'MD5-crypt', bits: null, color: '#ffcc00' };
  if (/^\$6\$/.test(s))      return { type: 'SHA-512-crypt', bits: null, color: '#ff0040' };
  if (/^\$5\$/.test(s))      return { type: 'SHA-256-crypt', bits: null, color: '#ffcc00' };
  const hex = /^[0-9a-fA-F]+$/.test(s);
  if (hex) {
    const map: Record<number, [string, number, string]> = {
      32:  ['MD5',     128, '#ffcc00'],
      40:  ['SHA-1',   160, '#ff6b6b'],
      56:  ['SHA-224', 224, '#00d4ff'],
      64:  ['SHA-256', 256, '#00ff41'],
      96:  ['SHA-384', 384, '#00d4ff'],
      128: ['SHA-512', 512, '#a855f7'],
    };
    const m = map[s.length];
    if (m) return { type: m[0], bits: m[1], color: m[2] };
  }
  if (/^[A-Za-z0-9+/=]+$/.test(s)) {
    const b64map: Record<number, [string, number, string]> = {
      24: ['MD5 (Base64)',     128, '#ffcc00'],
      28: ['SHA-1 (Base64)',   160, '#ff6b6b'],
      44: ['SHA-256 (Base64)', 256, '#00ff41'],
      88: ['SHA-512 (Base64)', 512, '#a855f7'],
    };
    const m = b64map[s.length];
    if (m) return { type: m[0], bits: m[1], color: m[2] };
    return { type: 'Possible Base64 / unknown', bits: null, color: '#808080' };
  }
  return { type: `Unknown (${s.length} chars)`, bits: null, color: '#808080' };
}

function HashIdentifier() {
  const t = useT();
  const [input, setInput] = useState('');
  const result = identifyHash(input);

  return (
    <div className="hacker-panel p-5 w-full flex flex-col gap-3">
      <div className="mono text-[#808080] text-xs">$ hash-identifier — {t('paste any hash', 'colle un hash')}</div>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="5f4dcc3b5aa765d61d8327deb882cf99"
        className="bg-transparent border border-[#1a2332] rounded px-3 py-2 mono text-xs
                   text-[#e2e8f0] outline-none focus:border-[#00ff4155] transition-colors placeholder:text-[#808080]"
      />
      {input && (
        <motion.div initial={{ opacity:0, y:4 }} animate={{ opacity:1, y:0 }}
          className="flex items-center gap-3">
          <span className="mono font-bold text-sm" style={{ color: result.color }}>{result.type}</span>
          {result.bits && <span className="mono text-[#808080] text-xs">({result.bits}-bit)</span>}
        </motion.div>
      )}
      <div className="flex flex-wrap gap-1.5">
        {[
          ['MD5 sample',    '5f4dcc3b5aa765d61d8327deb882cf99'],
          ['SHA-256 sample','5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8'],
          ['bcrypt sample', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW'],
        ].map(([label, val]) => (
          <button key={label} onClick={() => setInput(val)}
            className="mono text-[10px] px-2 py-0.5 rounded border border-[#1a2332] text-[#808080]
                       hover:text-[#00ff41] hover:border-[#00ff4144] transition-colors">
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────── DATA ────────────────────────── */
const QUOTES = [
  { text: 'The quieter you become, the more you are able to hear.', fr: 'Plus tu te fais discret, plus tu entends.', author: 'Kali Linux' },
  { text: 'Security is not a product, but a process.', fr: 'La sécurité n\'est pas un produit, c\'est un processus.', author: 'Bruce Schneier' },
  { text: 'The only truly secure system is one that is powered off.', fr: 'Le seul système vraiment sûr est un système éteint.', author: 'Gene Spafford' },
  { text: 'To catch a hacker, you must think like a hacker.', fr: 'Pour attraper un hacker, il faut penser comme un hacker.', author: 'Unknown', authorFr: 'Anonyme' },
  { text: 'Given enough eyeballs, all bugs are shallow.', fr: 'Avec assez de regards, tous les bugs sont visibles.', author: "Linus's Law" },
  { text: 'There are only two types of companies: those that have been hacked, and those that will be.', fr: 'Il n\'y a que deux types d\'entreprises : celles qui ont été piratées, et celles qui le seront.', author: 'Robert Mueller' },
  { text: 'Privacy is not for the paranoid — it is for the prepared.', fr: 'La vie privée n\'est pas pour les paranoïaques, mais pour ceux qui se préparent.', author: 'Unknown', authorFr: 'Anonyme' },
  { text: 'In cybersecurity, offense informs defense.', fr: 'En cybersécurité, l\'attaque nourrit la défense.', author: 'Unknown', authorFr: 'Anonyme' },
  { text: 'Hackers are the immune system of the information age.', fr: 'Les hackers sont le système immunitaire de l\'ère de l\'information.', author: 'Ralph Nader' },
  { text: 'The art of war is to subdue the enemy without fighting.', fr: 'L\'art de la guerre, c\'est de soumettre l\'ennemi sans combattre.', author: 'Sun Tzu' },
];

const STATS = [
  { label: 'TryHackMe Rank',  fr: 'Rang TryHackMe',    value: '[0xA] WIZARD', color: '#00d4ff' },
  { label: 'Global Position', fr: 'Position mondiale', value: 'Top 4%',        color: '#ffcc00' },
  { label: 'Badges Earned',   fr: 'Badges gagnés',     value: '21',            color: '#00ff41' },
  { label: 'Rooms Completed', fr: 'Salles terminées',  value: '98',            color: '#ff6b6b' },
];

const SKILLS = [
  { name: 'Linux / Bash',        pct: 90, color: '#00ff41' },
  { name: 'Python',              pct: 85, color: '#4B8BBE' },
  { name: 'Cryptography', fr: 'Cryptographie', pct: 82, color: '#ffcc00' },
  { name: 'React / TypeScript',  pct: 75, color: '#61DAFB' },
  { name: 'Network Security', fr: 'Sécurité réseau', pct: 75, color: '#00d4ff' },
  { name: 'PHP / MySQL',         pct: 70, color: '#777BB4' },
  { name: 'Penetration Testing', fr: 'Tests d\'intrusion', pct: 70, color: '#ff0040' },
  { name: 'Flutter / Dart',      pct: 65, color: '#54C5F8' },
];

const RADAR_SKILLS = [
  { label: 'Linux', value: 90 },
  { label: 'Python', value: 85 },
  { label: 'Crypto', value: 82 },
  { label: 'React/TS', value: 75 },
  { label: 'Network', fr: 'Réseau', value: 75 },
  { label: 'Pentest', value: 70 },
];

const TOOLS = [
  'Nmap','Wireshark','Metasploit','Burp Suite',
  'Hydra','Nessus','Nikto','John the Ripper',
  'Hashcat','SQLmap','Netcat','Aircrack-ng',
];

const CERTS = [
  { name: 'ISC2 Certified in Cybersecurity (CC)',    icon: '🛡️', status: ['Obtained', 'Obtenue'],                       color: '#00ff41' },
  { name: 'Fortinet Certified Associate (FCA) — Cybersecurity', icon: '🔒', status: ['Valid to 2028', "Valide jusqu'en 2028"], color: '#00ff41' },
  { name: 'EC-Council — CSCU',                       icon: '🔐', status: ['Obtained', 'Obtenue'],                       color: '#00ff41' },
  { name: 'Fortinet — NSE 2 Network Security',       icon: '🌐', status: ['Obtained', 'Obtenue'],                       color: '#00ff41' },
  { name: 'IBM SkillsBuild — Cybersecurity',         icon: '🧩', status: ['Obtained 2026', 'Obtenue 2026'],             color: '#00ff41' },
  { name: 'Cisco — Introduction to Cybersecurity',   icon: '📶', status: ['Obtained 2026', 'Obtenue 2026'],             color: '#00ff41' },
  { name: 'TryHackMe — Intro to Cybersecurity Path', icon: '🧠', status: ['Aug 24 2024', '24 août 2024'],               color: '#00d4ff' },
  { name: 'TryHackMe — Pre Security Path',           icon: '🔑', status: ['Sep 8 2024', '8 sept. 2024'],                color: '#00d4ff' },
  { name: 'CompTIA Security+',                       icon: '📡', status: ['Preparing', 'En préparation'],               color: '#ffcc00' },
  { name: 'ISO/IEC 27001 Foundation',                icon: '📋', status: ['Planned', 'Prévue'],                         color: '#ffcc00' },
];

/* Work experience: facts from the owner's own profile kit (2026-12-01). Nothing confidential about an employer:
   no figures, no subsidiary names, no screenshots. */
const EXPERIENCE = [
  { role: 'Data Engineering Intern', roleFr: 'Stagiaire data engineer', org: 'SUNU Re (SUNU Réassurance)', place: 'Abidjan', dates: 'Jun 2026 – present', datesFr: 'juin 2026 – aujourd\'hui', color: '#00d4ff',
    pointsFr: ['Automatisation d\'un pipeline de données comptables multi-pays pour plusieurs filiales : collecte, nettoyage, rapprochement, restitution dans Power BI.',
               'Python et SQL sur PostgreSQL, orchestration avec Mage AI, modélisation avec Power Query.',
               'Contrôles de cohérence entre les données sources et les tableaux de bord avant chaque rapport.'],
    points: ['Automated a multi-country accounting data pipeline for several subsidiaries: ingestion, cleaning, reconciliation, Power BI reporting.',
             'Python and SQL on PostgreSQL, orchestration with Mage AI, modelling with Power Query.',
             'Consistency checks between source data and dashboards before every report.'],
    tags: ['Python', 'PostgreSQL', 'SQL', 'Mage AI', 'Power BI', 'ETL'] },
  { role: 'IT Support & Network Security Intern', roleFr: 'Stagiaire support IT et sécurité réseau', org: 'Sanlam Alliance', place: 'Abidjan', dates: 'Jul 2023 – Mar 2024 · 9 months', datesFr: 'juil. 2023 – mars 2024 · 9 mois', color: '#00ff41',
    pointsFr: ['Support niveau 1 et 2 pour plus de 50 utilisateurs, tickets suivis dans GLPI.',
               'Supervision du réseau et détection d\'incidents avec Centreon.',
               'Configuration d\'équipements Fortinet FortiGate et Cisco ; comptes utilisateurs et contrôle d\'accès.',
               'Procédures informatiques et documentation technique.'],
    points: ['Level 1 and 2 helpdesk for 50+ users, tickets tracked in GLPI.',
             'Network monitoring and incident detection with Centreon.',
             'Configuration of Fortinet FortiGate and Cisco equipment; user accounts and access control.',
             'IT procedures and technical documentation.'],
    tags: ['Fortinet FortiGate', 'Cisco', 'Centreon', 'GLPI', 'Access control'] },
  { role: 'Co-founder', roleFr: 'Co-fondateur', org: 'Zephyr Pulse', place: '', dates: '', datesFr: '', color: '#a855f7',
    pointsFr: ['Mise en place de l\'architecture des comptes et du déploiement (GitHub, Cloudflare, Supabase, Firebase, Vercel, Stripe) et de Google Workspace.',
               'Rédaction de guides d\'exploitation structurés pour l\'équipe.'],
    points: ['Set up the accounts and deployment architecture (GitHub, Cloudflare, Supabase, Firebase, Vercel, Stripe) and Google Workspace.',
             'Wrote structured operations guides for the team.'],
    tags: ['GitHub', 'Cloudflare', 'Supabase', 'Vercel'] },
  { role: 'Security tooling & labs', roleFr: 'Outils de sécurité et labos', org: 'Independent', place: '', dates: 'ongoing', datesFr: 'en continu', color: '#ffcc00',
    pointsFr: ['security-kit : un workflow réutilisable (gitleaks, OSV-Scanner, Semgrep) qui scanne chacun de mes dépôts, et un scanner local pour les projets, les sites en ligne et les applis mobiles.',
               'Labo de tests d\'intrusion isolé : découverte, scan, analyse et rapport, jamais sur de vraies cibles.',
               'TryHackMe [0xA] WIZARD : top 4 % mondial, 98 salles.'],
    points: ['security-kit: one reusable workflow (gitleaks, OSV-Scanner, Semgrep) that scans every one of my repositories, plus a local scanner for projects, live sites and mobile apps.',
             'Isolated penetration testing lab: discovery, scanning, analysis and reporting, never against real targets.',
             'TryHackMe [0xA] WIZARD: top 4% worldwide, 98 rooms.'],
    tags: ['Python', 'gitleaks', 'Semgrep', 'OSV', 'Nmap', 'Burp Suite'] },
];

const INTERESTS = [
  ['📋 GRC, IT audit & compliance (ISO/IEC 27001)', '📋 GRC, audit SI et conformité (ISO/IEC 27001)'],
  ['🔐 Cryptography & Information Security', "🔐 Cryptographie et sécurité de l'information"],
  ['🧠 Ethical Hacking & CTF Challenges', '🧠 Hacking éthique et défis CTF'],
  ['📡 Network Security & Vulnerability Assessment', '📡 Sécurité réseau et analyse de vulnérabilités'],
  ['⚙️  Security automation (Python, SQL)', '⚙️  Automatisation de la sécurité (Python, SQL)'],
  ['💻 Full-Stack Web Development', '💻 Développement web full-stack'],
];

const TIMELINE = [
  { year: '2019', title: ['B.S. Computer Science — Started', 'Licence en informatique — début'], place: ['International University of Grand-Bassam (IUGB) 🇨🇮', 'International University of Grand-Bassam (IUGB) 🇨🇮'], color: '#00ff41' },
  { year: '2023', title: ['TryHackMe — First room', 'TryHackMe — première salle'], place: ['Started ethical hacking journey · 589 events Y1', 'Début du hacking éthique · 589 activités la 1re année'], color: '#00d4ff' },
  { year: '2023', title: ['TryHackMe WIZARD rank [0xA]', 'Rang TryHackMe WIZARD [0xA]'], place: ['Top 4% worldwide — 21 badges earned', 'Top 4 % mondial — 21 badges gagnés'], color: '#ffcc00' },
  { year: '2023', title: ['IT Support & Network Security Intern', 'Stagiaire support IT et sécurité réseau'], place: ['Sanlam Alliance, Abidjan · Jul 2023 – Mar 2024', 'Sanlam Alliance, Abidjan · juil. 2023 – mars 2024'], color: '#00ff41' },
  { year: '2024', title: ['M.S. Cybersecurity — Started', 'Master en cybersécurité — début'], place: ['Montclair State University, NJ 🇺🇸', 'Montclair State University, New Jersey 🇺🇸'], color: '#a855f7' },
  { year: '2024', title: ['ISC2 Certified in Cybersecurity (CC)', 'ISC2 Certified in Cybersecurity (CC)'], place: ['Security principles, access control, network security, operations, continuity', 'Principes de sécurité, contrôle d\'accès, sécurité réseau, opérations, continuité'], color: '#00ff41' },
  { year: '2025', title: ['98+ Rooms · 13 CTF challenges built', '98+ salles · 13 défis CTF créés'], place: ['TryHackMe | Portfolio launch', 'TryHackMe | lancement du portfolio'], color: '#ff6b6b' },
  { year: '2026', title: ['M.S. Cybersecurity — Graduated 🎓', 'Master en cybersécurité — diplômé 🎓'], place: ['Montclair State University · May 12, 2026', 'Montclair State University · 12 mai 2026'], color: '#00d4ff' },
  { year: '2026', title: ['Data Engineering Intern', 'Stagiaire data engineer'], place: ['SUNU Re, Abidjan · Jun 2026 – present', 'SUNU Re, Abidjan · juin 2026 – aujourd\'hui'], color: '#a855f7' },
];

const BADGES: { name: string; rarity: 'Legendary' | 'Epic' | 'Rare' | 'Uncommon' | 'Common' | 'Seasonal'; color: string; icon: string }[] = [
  { name: '365-Day Streak',       rarity: 'Legendary', color: '#ffcc00', icon: '🔥' },
  { name: '180-Day Streak',       rarity: 'Epic',      color: '#a855f7', icon: '🔥' },
  { name: 'Mr. Robot',            rarity: 'Rare',      color: '#00d4ff', icon: '🤖' },
  { name: 'Throwback',            rarity: 'Rare',      color: '#00d4ff', icon: '🪟' },
  { name: 'cat',                  rarity: 'Rare',      color: '#00d4ff', icon: '🐱' },
  { name: '90-Day Streak',        rarity: 'Uncommon',  color: '#00d4ff', icon: '🔥' },
  { name: 'Blue',                 rarity: 'Uncommon',  color: '#00d4ff', icon: '💙' },
  { name: 'Metasploitable',       rarity: 'Uncommon',  color: '#00ff41', icon: '💻' },
  { name: 'World Wide Web',       rarity: 'Uncommon',  color: '#00ff41', icon: '🌐' },
  { name: 'Pre Security',         rarity: 'Uncommon',  color: '#00d4ff', icon: '🛡️' },
  { name: 'Intro to Cyber',       rarity: 'Uncommon',  color: '#00d4ff', icon: '🧠' },
  { name: 'Web Fundamentals',     rarity: 'Uncommon',  color: '#00ff41', icon: '🕸️' },
  { name: 'Hash Cracker',         rarity: 'Common',    color: '#aaa',    icon: '#️⃣' },
  { name: '30-Day Streak',        rarity: 'Common',    color: '#aaa',    icon: '🔥' },
  { name: '7-Day Streak',         rarity: 'Common',    color: '#aaa',    icon: '🔥' },
  { name: 'Networking Nerd',      rarity: 'Common',    color: '#aaa',    icon: '📡' },
  { name: 'Linux Fundamentals',   rarity: 'Common',    color: '#aaa',    icon: '🐧' },
  { name: 'OG',                   rarity: 'Common',    color: '#aaa',    icon: '👾' },
  { name: 'Advent of Cyber 2024', rarity: 'Seasonal',  color: '#ff6b6b', icon: '🎄' },
  { name: 'Advent of Cyber 2023', rarity: 'Seasonal',  color: '#ff6b6b', icon: '🎄' },
  { name: 'Advent of Cyber 2022', rarity: 'Seasonal',  color: '#ff6b6b', icon: '🎄' },
];

/* ───────────────────── HELPERS ─────────────────────── */
const f = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay: d },
});

/* ───────────────────── SUB-COMPONENTS ──────────────── */
function QuoteRotator() {
  const { lang } = useLang();
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const iv = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setIdx(i => (i + 1) % QUOTES.length); setVisible(true); }, 500);
    }, 5000);
    return () => clearInterval(iv);
  }, []);
  const q = QUOTES[idx];
  return (
    <div className="hacker-panel px-6 py-5 w-full text-center min-h-[96px] flex flex-col items-center justify-center gap-2">
      <div className="mono text-[#808080] text-xs mb-1">$ cat quotes.txt</div>
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div key={idx} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-8 }} transition={{ duration:0.4 }}
            className="flex flex-col items-center gap-1">
            <p className="text-[#aaa] text-sm italic leading-6 max-w-lg">« {lang === 'fr' ? q.fr : q.text} »</p>
            <span className="text-[#00ff41] text-xs mono">— {lang === 'fr' && 'authorFr' in q ? q.authorFr : q.author}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RadarChart() {
  const { lang } = useLang();
  const cx = 130, cy = 130, r = 95;
  const n = RADAR_SKILLS.length;
  const angle = (i: number) => (i * (2 * Math.PI / n)) - Math.PI / 2;
  const pt = (i: number, s: number) => ({
    x: cx + r * s * Math.cos(angle(i)),
    y: cy + r * s * Math.sin(angle(i)),
  });
  const polygon = (level: number) =>
    RADAR_SKILLS.map((_, i) => pt(i, level))
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ' Z';

  const dataPath = RADAR_SKILLS.map((s, i) => pt(i, s.value / 100))
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ' Z';

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="mono text-[#808080] text-xs">$ skill_radar.py</p>
      <svg viewBox="0 0 260 260" className="w-56 h-56">
        {/* Grid */}
        {[0.2, 0.4, 0.6, 0.8, 1.0].map(l => (
          <path key={l} d={polygon(l)} fill="none" stroke="#1a2332" strokeWidth="1" />
        ))}
        {/* Axes */}
        {RADAR_SKILLS.map((_, i) => {
          const p = pt(i, 1);
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#1a2332" strokeWidth="1" />;
        })}
        {/* Data fill */}
        <path d={dataPath} fill="#00ff4118" stroke="#00ff41" strokeWidth="2" />
        {/* Data dots */}
        {RADAR_SKILLS.map((s, i) => {
          const p = pt(i, s.value / 100);
          return <circle key={i} cx={p.x} cy={p.y} r="4" fill="#00ff41" />;
        })}
        {/* Labels */}
        {RADAR_SKILLS.map((s, i) => {
          const p = pt(i, 1.24);
          return (
            <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
              fill="#aaa" fontSize="9.5" fontFamily="Fira Code, monospace">
              {lang === 'fr' && 'fr' in s ? s.fr : s.label}
            </text>
          );
        })}
        {/* % labels on outer ring */}
        {[20,40,60,80,100].map(pct => {
          const p = pt(2, pct / 100);
          return (
            <text key={pct} x={p.x + 5} y={p.y} fill="#333" fontSize="7.5"
              fontFamily="Fira Code, monospace">{pct}%</text>
          );
        })}
      </svg>
    </div>
  );
}

const RARITY_ORDER: Record<string, number> = { Legendary: 0, Epic: 1, Rare: 2, Uncommon: 3, Common: 4, Seasonal: 5 };

function BadgesShowcase() {
  const t = useT();
  const sorted = [...BADGES].sort((a, b) => RARITY_ORDER[a.rarity] - RARITY_ORDER[b.rarity]);
  return (
    <div className="hacker-panel p-6 w-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="mono text-[#808080] text-xs">$ ls ~/.thm/badges/ &nbsp;·&nbsp; {BADGES.length} {t('earned', 'gagnés')}</div>
        <a href="https://tryhackme.com/p/exterminator" target="_blank" rel="noopener noreferrer"
          className="mono text-[10px] text-[#00d4ff] hover:underline">tryhackme.com/p/exterminator ↗</a>
      </div>
      {/* Legend */}
      <div className="flex flex-wrap gap-2 text-[10px] mono">
        {(['Legendary','Epic','Rare','Uncommon','Common','Seasonal'] as const).map(r => {
          const c = BADGES.find(b => b.rarity === r)?.color ?? '#aaa';
          return (
            <span key={r} className="px-2 py-0.5 rounded"
              style={{ color: c, background: c + '0d', border: `1px solid ${c}33` }}>{r}</span>
          );
        })}
      </div>
      {/* Badge grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2">
        {sorted.map((b, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 + i * 0.025 }}
            title={`${b.name} — ${b.rarity}`}
            className="flex flex-col items-center gap-1 p-2 rounded-lg border cursor-default
                       hover:scale-105 transition-transform"
            style={{ background: b.color + '08', borderColor: b.color + '25' }}>
            <span className="text-xl leading-none">{b.icon}</span>
            <span className="mono text-[8px] text-center leading-tight text-[#8f8f8f]">{b.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Timeline() {
  const { lang } = useLang();
  return (
    <div className="flex flex-col gap-0 w-full max-w-lg relative">
      <p className="mono text-[#808080] text-xs mb-6 text-center">$ git log --oneline career</p>
      {/* vertical line */}
      <div className="absolute left-[52px] top-8 bottom-2 w-px bg-[#1a2332]" />
      {TIMELINE.map((item, i) => (
        <motion.div key={i}
          initial={{ opacity:0, x:-16 }} animate={{ opacity:1, x:0 }}
          transition={{ delay: 0.1 + i * 0.1 }}
          className="flex items-start gap-4 pb-6 relative"
        >
          {/* Year */}
          <div className="w-12 shrink-0 mono text-xs text-right pt-0.5" style={{ color: item.color }}>
            {item.year}
          </div>
          {/* Dot */}
          <div className="relative z-10 mt-1 shrink-0">
            <div className="w-3 h-3 rounded-full border-2 flex-shrink-0"
              style={{ borderColor: item.color, background: '#070b10',
                boxShadow: `0 0 8px ${item.color}66` }} />
          </div>
          {/* Content */}
          <div className="flex-1 hacker-panel px-4 py-2.5">
            <div className="text-white text-xs font-semibold">{item.title[lang === 'fr' ? 1 : 0]}</div>
            <div className="text-[#8f8f8f] text-xs mt-0.5">{item.place[lang === 'fr' ? 1 : 0]}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ── Animated stat card ──────────────────────────────── */
function AnimatedStatCard({ stat, delay }: { stat: typeof STATS[0]; delay: number }) {
  const { lang } = useLang();
  // Parse numeric value (e.g. "98", "21", "Top 4%")
  const numeric = parseInt(stat.value.replace(/\D/g, ''));
  const isNumeric = !isNaN(numeric) && String(numeric).length > 0 && /^\d/.test(stat.value.replace(/\D/, ''));
  const { count, ref } = useAnimatedCounter(isNumeric ? numeric : 0);
  const display = isNumeric ? stat.value.replace(String(numeric), String(count)) : stat.value;

  return (
    <motion.div ref={ref} initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
      transition={{ delay }} className="hacker-panel p-5 flex flex-col items-center gap-1">
      <div className="text-xl font-bold mono"
        style={{ color: stat.color, textShadow:`0 0 10px ${stat.color}88` }}>
        {display}
      </div>
      <div className="text-[#808080] text-xs text-center">{lang === 'fr' ? stat.fr : stat.label}</div>
    </motion.div>
  );
}

/* ───────────────────── MAIN ────────────────────────── */
export function AboutSection() {
  const { lang } = useLang();
  const t = useT();
  return (
    <div className="flex flex-col items-center w-full px-6 pt-16 pb-32 gap-20">

      {/* Title + CV */}
      <motion.div {...f(0)} className="text-center flex flex-col items-center gap-4">
        <h2 className="text-4xl font-bold text-white mb-1">
          {t('About ', 'À ')}<GlitchText color="#00ff41">{t('Me', 'propos')}</GlitchText>
        </h2>
        <p className="text-[#8f8f8f] text-sm leading-7">
          {t('Junior cybersecurity & GRC analyst · IT audit, security testing & automation — Abidjan, open to remote',
             'Analyste cybersécurité & GRC junior · audit SI, tests de sécurité et automatisation — Abidjan, ouvert au télétravail')}
        </p>
        {RESUME_URL && (
          <a href={RESUME_URL} download
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#00ff4155]
                       rounded-lg mono text-xs text-[#00ff41] hover:bg-[#00ff4111] transition-all">
            ↑ {t('Download Resume (PDF)', 'Télécharger mon CV (PDF)')}
          </a>
        )}
      </motion.div>

      {/* Bio */}
      <motion.div {...f(0.1)} className="flex flex-col items-center gap-5 w-full max-w-2xl text-center">
        {lang === 'fr' ? (<>
        <p className="text-[#aaa] leading-8 text-sm">
          Je suis{' '}
          <span className="text-[#00ff41]">analyste cybersécurité junior</span>, titulaire d'un master en cybersécurité de
          Montclair State University (mai 2026), avec{' '}
          <span className="text-[#00d4ff]">15 mois de stages</span> en assurance et réassurance à Abidjan.
          Je me dirige vers la <span className="text-[#ffcc00]">GRC et l'audit des systèmes d'information</span> : analyser les
          risques, tester les contrôles, documenter des preuves qu'un auditeur peut suivre. Mes tests de sécurité en labo et
          mes propres outils me donnent le regard technique derrière chaque contrôle.
        </p>
        <p className="text-[#aaa] leading-8 text-sm">
          Sur TryHackMe, j'ai le rang{' '}
          <span className="text-[#00d4ff] font-bold">[0xA] WIZARD</span>, dans le{' '}
          <span className="text-[#ffcc00]">top 4 %</span> mondial, avec 21 badges et 98 salles.
        </p>
        </>) : (<>
        <p className="text-[#aaa] leading-8 text-sm">
          I'm a{' '}
          <span className="text-[#00ff41]">junior cybersecurity analyst</span>{' '}
          with an M.S. in Cybersecurity from Montclair State University (May 2026) and{' '}
          <span className="text-[#00d4ff]">15 months of internships</span> in insurance and reinsurance in Abidjan.
          I'm heading toward <span className="text-[#ffcc00]">GRC and IT audit</span>: assessing risk, testing controls and
          documenting evidence an auditor can follow. My lab security testing and my own tooling give me the technical
          view behind every control.
        </p>
        <p className="text-[#aaa] leading-8 text-sm">
          On TryHackMe I hold the rank{' '}
          <span className="text-[#00d4ff] font-bold">[0xA] WIZARD</span>, placing me in the{' '}
          <span className="text-[#ffcc00]">top 4%</span> worldwide with 21 badges and 98 rooms.
        </p>
        </>)}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <div className="hacker-panel px-5 py-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
            <span className="mono text-[#00ff41] text-xs">{t('Open to opportunities', 'Ouvert aux opportunités')}</span>
          </div>
          <div className="hacker-panel px-5 py-3 mono text-[#aaa] text-xs">
            🇨🇮 Abidjan &nbsp;·&nbsp; {t('open to West Africa & remote', "ouvert à l'Afrique de l'Ouest et au télétravail")}
          </div>
        </div>
      </motion.div>

      {/* Quote rotator */}
      <motion.div {...f(0.13)} className="w-full max-w-2xl">
        <QuoteRotator />
      </motion.div>

      {/* Experience */}
      <motion.div {...f(0.14)} className="w-full max-w-2xl flex flex-col items-center gap-4">
        <p className="mono text-[#808080] text-xs">$ cat experience.log</p>
        <div className="w-full flex flex-col gap-4">
          {EXPERIENCE.map(e => (
            <article key={e.org + e.role} className="hacker-panel p-5 text-left" style={{ borderLeft: `3px solid ${e.color}` }}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-white text-sm font-bold">{lang === 'fr' ? e.roleFr : e.role} <span style={{ color: e.color }}>@ {e.org === 'Independent' && lang === 'fr' ? 'Indépendant' : e.org}</span></h3>
                {(e.dates || e.place) && (
                  <span className="mono text-[#8f8f8f] text-[11px]">{[lang === 'fr' ? e.datesFr : e.dates, e.place].filter(Boolean).join(' · ')}</span>
                )}
              </div>
              <ul className="mt-3 flex flex-col gap-1.5">
                {(lang === 'fr' ? e.pointsFr : e.points).map(p => (
                  <li key={p} className="text-[#aaa] text-xs leading-6 flex gap-2">
                    <span aria-hidden="true" style={{ color: e.color }}>▸</span><span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {e.tags.map(t => (
                  <span key={t} className="mono text-[10px] px-2 py-0.5 rounded"
                    style={{ color: e.color, border: `1px solid ${e.color}44`, background: `${e.color}0d` }}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </motion.div>

      {/* Stats — animated counters */}
      <motion.div {...f(0.15)} className="w-full max-w-2xl">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATS.map((s, i) => <AnimatedStatCard key={i} stat={s} delay={0.2 + i * 0.08} />)}
        </div>
      </motion.div>

      {/* TryHackMe Badges */}
      <motion.div {...f(0.17)} className="w-full max-w-2xl flex flex-col items-center gap-3">
        <p className="mono text-[#808080] text-xs text-center">$ cat ~/.thm/badges.log</p>
        <BadgesShowcase />
      </motion.div>

      {/* Timeline */}
      <motion.div {...f(0.18)} className="w-full max-w-2xl flex flex-col items-center">
        <Timeline />
      </motion.div>

      {/* Skills — bars + radar */}
      <motion.div {...f(0.25)} className="w-full max-w-2xl flex flex-col gap-8">
        <p className="mono text-[#808080] text-xs text-center">$ cat /etc/skills</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Bars */}
          <div className="flex flex-col gap-5">
            {SKILLS.map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between mono text-xs mb-2">
                  <span className="text-[#bbb]">{lang === 'fr' && 'fr' in skill ? skill.fr : skill.name}</span>
                  <span style={{ color: skill.color }}>{skill.pct}%</span>
                </div>
                <div className="skill-bar">
                  <motion.div className="skill-bar-fill" initial={{ width:0 }}
                    animate={{ width:`${skill.pct}%` }}
                    transition={{ duration:1.2, delay: 0.3 + i * 0.07, ease:'easeOut' }}
                    style={{ background:`linear-gradient(90deg, ${skill.color}55, ${skill.color})` }}
                  />
                </div>
              </div>
            ))}
          </div>
          {/* Radar */}
          <RadarChart />
        </div>
      </motion.div>

      {/* Interests */}
      <motion.div {...f(0.2)} className="w-full max-w-lg">
        <div className="hacker-panel p-6">
          <div className="mono text-xs text-[#808080] mb-4 text-center">$ cat interests.txt</div>
          <ul className="flex flex-col gap-3">
            {INTERESTS.map(item => (
              <li key={item[0]} className="flex items-center justify-center gap-3 text-[#aaa] text-xs">
                <span className="text-[#00ff41]">›</span>
                {item[lang === 'fr' ? 1 : 0]}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Hash Identifier mini-tool */}
      <motion.div {...f(0.28)} className="w-full max-w-2xl flex flex-col gap-3">
        <p className="mono text-[#808080] text-xs text-center">$ hash-identifier — live tool</p>
        <HashIdentifier />
      </motion.div>

      {/* Tools */}
      <motion.div {...f(0.3)} className="w-full max-w-2xl flex flex-col items-center gap-4">
        <p className="mono text-[#808080] text-xs">$ ls /usr/share/tools/</p>
        <div className="hacker-panel p-6 w-full">
          <div className="flex flex-wrap justify-center gap-2">
            {TOOLS.map(t => (
              <span key={t}
                className="px-3 py-1 text-xs border border-[#1a2332] text-[#00d4ff]
                           rounded-md hover:border-[#00d4ff55] transition-colors cursor-default mono">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Certs */}
      <motion.div {...f(0.35)} className="w-full max-w-2xl flex flex-col items-center gap-4">
        <p className="mono text-[#808080] text-xs">$ cat certifications.txt</p>
        <div className="hacker-panel p-6 w-full flex flex-col gap-4">
          {CERTS.map((c, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-lg shrink-0">{c.icon}</span>
              <span className="flex-1 text-[#bbb] text-xs">{c.name}</span>
              <span className="text-xs px-2 py-0.5 rounded mono shrink-0"
                style={{ color:c.color, background:c.color+'18', border:`1px solid ${c.color}44` }}>
                {lang === 'fr' ? c.status[1] : c.status[0]}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

    </div>
  );
}

