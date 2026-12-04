// © 2026 Aboubacar Sidick Meite (ApollonASM8977) — All Rights Reserved
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, GitFork, Shield, ShieldCheck, Key, Terminal, Smartphone, Globe, Lock } from 'lucide-react';
import { GlitchText } from './GlitchText';
import { useLang, useT } from '../i18n/lang';

const PROJECTS = [
  { icon: <ShieldCheck className="w-5 h-5" />, name: 'security-kit', color: '#00ff41',
    desc: 'The security checks behind all my repositories: one reusable GitHub workflow (gitleaks on the whole history, OSV-Scanner for dependencies, Semgrep for code) and a local scanner for projects, live websites and mobile apps, with plain-language reports.',
    descFr: 'Les contrôles de sécurité de tous mes dépôts : un workflow GitHub réutilisable (gitleaks sur tout l\'historique, OSV-Scanner pour les dépendances, Semgrep pour le code) et un scanner local pour les projets, les sites en ligne et les applis mobiles, avec des rapports en langage clair.', cat: 'security',
    tags: ['Python','GitHub Actions','gitleaks','Semgrep','OSV'], github: 'https://github.com/ApollonASM8977/security-kit' },
  { icon: <Lock className="w-5 h-5" />,       name: 'SecureShare', color: '#ff0040',
    desc: 'E2E encrypted file sharing over LAN. AES-256-CBC + RSA-2048 key exchange. PyQt6 GUI with bcrypt auth.',
    descFr: 'Partage de fichiers chiffré de bout en bout sur réseau local. AES-256-CBC et échange de clés RSA-2048. Interface PyQt6 avec authentification bcrypt.', cat: 'security',
    tags: ['Python','PyQt6','AES-256','RSA-2048'], github: 'https://github.com/ApollonASM8977/secure-file-sharing' },
  { icon: <Key className="w-5 h-5" />,        name: 'CipherLab',   color: '#a855f7',
    desc: 'Complete cryptography toolkit — AES, RSA, DES, Caesar, Vigenère, Base64. React + FastAPI with step-by-step encryption demos.',
    descFr: 'Boîte à outils cryptographique complète — AES, RSA, DES, César, Vigenère, Base64. React + FastAPI, avec des démonstrations de chiffrement pas à pas.', cat: 'crypto',
    tags: ['Python','React','FastAPI','Cryptography'], github: 'https://github.com/ApollonASM8977/CipherLab' },
  { icon: <Globe className="w-5 h-5" />,      name: 'Atlas Money',  color: '#60a5fa',
    desc: 'Mobile money web app — transfers, withdrawals, admin panel. Secured with prepared statements, bcrypt & CSRF.',
    descFr: 'Application web de mobile money — transferts, retraits, panneau d\'administration. Sécurisée par requêtes préparées, bcrypt et protection CSRF.', cat: 'security',
    tags: ['PHP','MySQL','Security','Web'], github: 'https://github.com/ApollonASM8977/bank.atlas.bk' },
  { icon: <Shield className="w-5 h-5" />,     name: 'CryptoMath',  color: '#00d4ff',
    desc: 'RSA, Diffie-Hellman, Miller-Rabin primality, Baby-step Giant-step discrete log — from scratch in pure Python.',
    descFr: 'RSA, Diffie-Hellman, test de primalité de Miller-Rabin, logarithme discret baby-step giant-step — codés de zéro en Python pur.', cat: 'crypto',
    tags: ['Pure Python','Number Theory','RSA','Math'], github: 'https://github.com/ApollonASM8977/CryptoMath' },
  { icon: <Smartphone className="w-5 h-5" />, name: 'CommuTaxi',   color: '#ffcc00',
    desc: 'Flutter ride-booking app — Firebase Auth, Google Maps, real-time tracking, fare estimation, trip history.',
    descFr: 'Application Flutter de réservation de taxi — Firebase Auth, Google Maps, suivi en temps réel, estimation du prix, historique des trajets.', cat: 'dev',
    tags: ['Flutter','Firebase','Google Maps','Dart'], github: 'https://github.com/ApollonASM8977/TaxiApp-Users' },
  { icon: <Terminal className="w-5 h-5" />,   name: 'AlgoToolkit', color: '#00ff41',
    desc: '8 sorting + 6 searching + 6 data structures + 5 graph algorithms. Each returns complexity analysis and benchmarks.',
    descFr: '8 tris, 6 recherches, 6 structures de données et 5 algorithmes de graphes. Chacun renvoie son analyse de complexité et ses mesures.', cat: 'dev',
    tags: ['Python','Java','Algorithms','CLI'], github: 'https://github.com/ApollonASM8977/AlgoToolkit' },
];

/* ── 3-D tilt card ───────────────────────────────────── */
function TiltCard({ p, i }: { p: typeof PROJECTS[0]; i: number }) {
  const { lang } = useLang();
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2, cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -10;
    const rotY = ((x - cx) / cx) *  10;
    el.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
    el.style.transition = 'transform 0.08s ease';
    el.style.boxShadow  = `0 20px 60px ${p.color}22, 0 0 0 1px ${p.color}22`;
  };

  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform  = 'perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)';
    el.style.transition = 'transform 0.45s ease, box-shadow 0.45s ease';
    el.style.boxShadow  = '';
  };

  return (
    <motion.div
      initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
      transition={{ delay: 0.1 + i * 0.08 }}
    >
      <div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="tilt-card hacker-panel p-6 flex flex-col gap-4 group relative overflow-hidden h-full"
        style={{ transformStyle:'preserve-3d' }}
      >
        {/* Shine overlay */}
        <div className="tilt-shine" />

        {/* Colored top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background:`linear-gradient(90deg, transparent, ${p.color}, transparent)` }} />

        <div className="flex items-start justify-between">
          <div className="p-2.5 rounded-lg border border-[#1a2332]"
            style={{ color: p.color, background: p.color + '11' }}>
            {p.icon}
          </div>
          <a href={p.github} target="_blank" rel="noopener noreferrer"
            className="text-[#808080] hover:text-[#aaa] transition-colors">
            <GitFork className="w-4 h-4" />
          </a>
        </div>

        <div className="flex-1">
          <h3 className="text-white font-semibold mb-2">{p.name}</h3>
          <p className="text-[#8f8f8f] text-xs leading-6">{lang === 'fr' ? p.descFr : p.desc}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {p.tags.map(t => (
            <span key={t} className="text-xs px-2 py-0.5 border border-[#1a2332] text-[#8f8f8f] rounded mono
                                     group-hover:border-[#2a3d55] transition-colors">{t}</span>
          ))}
        </div>

        <a href={p.github} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs mono hover:opacity-80 transition-opacity"
          style={{ color: p.color }}>
          <ExternalLink className="w-3 h-3" />
          View on GitHub
        </a>
      </div>
    </motion.div>
  );
}

/* ── GitHub live stats ───────────────────────────────── */

type GhStats = { repos: number; followers: number; stars: number };

/** Stats kept for this browser session, or null when absent or unreadable. */
function readCachedStats(): GhStats | null {
  try {
    const cached = sessionStorage.getItem('gh_stats');
    return cached ? JSON.parse(cached) : null;
  } catch {
    return null;
  }
}

function GitHubStats() {
  const t = useT();
  const [stats, setStats] = useState<GhStats | null>(readCachedStats);
  const [err, setErr]     = useState(false);

  useEffect(() => {
    if (readCachedStats()) return;

    Promise.all([
      fetch('https://api.github.com/users/ApollonASM8977'),
      fetch('https://api.github.com/users/ApollonASM8977/repos?per_page=100'),
    ])
      .then(([u, r]) => Promise.all([u.json(), r.json()]))
      .then(([user, repos]) => {
        const stars = Array.isArray(repos)
          ? repos.reduce((s: number, r: { stargazers_count: number }) => s + (r.stargazers_count || 0), 0)
          : 0;
        const s = { repos: user.public_repos || 0, followers: user.followers || 0, stars };
        setStats(s);
        sessionStorage.setItem('gh_stats', JSON.stringify(s));
      })
      .catch(() => setErr(true));
  }, []);

  if (err || !stats) return null;

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.5 }}
      className="flex items-center justify-center gap-6 hacker-panel px-8 py-4">
      {[
        { label: t('Public Repos', 'Dépôts publics'), value: stats.repos,     color: '#00ff41' },
        { label: t('Followers', 'Abonnés'),           value: stats.followers, color: '#00d4ff' },
        { label: t('Total Stars', 'Étoiles'),         value: stats.stars,     color: '#ffcc00' },
      ].map(s => (
        <div key={s.label} className="text-center">
          <div className="mono font-bold text-lg" style={{ color: s.color }}>{s.value}</div>
          <div className="mono text-[#808080] text-[10px]">{s.label}</div>
        </div>
      ))}
      <div className="text-[#808080] text-[10px] mono ml-2">live · github.com/ApollonASM8977</div>
    </motion.div>
  );
}

const FILTERS = [
  { id: 'all',      en: 'All',               fr: 'Tout' },
  { id: 'security', en: 'Security & audit',  fr: 'Sécurité & audit' },
  { id: 'crypto',   en: 'Cryptography',      fr: 'Cryptographie' },
  { id: 'dev',      en: 'Dev & apps',        fr: 'Dev & applis' },
] as const;

export function ProjectsSection() {
  const t = useT();
  const [filter, setFilter] = useState<typeof FILTERS[number]['id']>('all');
  const shown = PROJECTS.filter(p => filter === 'all' || p.cat === filter);
  return (
    <div className="flex flex-col items-center w-full px-6 pt-16 pb-32 gap-12">
      <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }}
        transition={{ duration:0.5 }} className="text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          {t('Featured ', 'Projets ')}<GlitchText color="#a855f7">{t('Projects', 'phares')}</GlitchText>
        </h2>
        <p className="text-[#8f8f8f] text-sm leading-7">
          {t('Real projects — built, secured, and pushed to GitHub.', 'De vrais projets — construits, sécurisés et publiés sur GitHub.')}
        </p>
      </motion.div>

      {/* GitHub live stats */}
      <GitHubStats />

      {/* Filters: grep the projects by field */}
      <div role="group" aria-label={t('Filter projects', 'Filtrer les projets')} className="flex flex-wrap justify-center gap-2">
        <span className="mono text-[#808080] text-xs self-center mr-1" aria-hidden="true">$ grep --type</span>
        {FILTERS.map(fl => (
          <button key={fl.id} type="button" onClick={() => setFilter(fl.id)} aria-pressed={filter === fl.id}
            className={`mono text-xs px-3 py-1.5 rounded-full border transition-all focus-visible:outline-2 focus-visible:outline-[#00d4ff] ${
              filter === fl.id ? 'border-[#a855f7] text-[#070b10] bg-[#a855f7] font-bold shadow-[0_0_14px_#a855f766]'
                               : 'border-[#1a2332] text-[#8f8f8f] hover:text-[#a855f7] hover:border-[#a855f755]'}`}>
            {t(fl.en, fl.fr)}
          </button>
        ))}
        <span className="mono text-[#808080] text-xs self-center ml-1" aria-live="polite">{shown.length} {t('match', 'résultat')}{shown.length > 1 ? (t('es', 's')) : ''}</span>
      </div>

      {/* 3D tilt grid */}
      <motion.div layout className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div key={p.name} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.25 }}>
              <TiltCard p={p} i={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.7 }}>
        <a href="https://github.com/ApollonASM8977" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3 border border-[#a855f755]
                     text-[#a855f7] rounded-lg mono text-sm hover:bg-[#a855f711] transition-all">
          <GitFork className="w-4 h-4" />
          {t('View all on GitHub', 'Tout voir sur GitHub')}
        </a>
      </motion.div>
    </div>
  );
}

