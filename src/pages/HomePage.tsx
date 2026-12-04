// © 2026 Aboubacar Sidick Meite (ApollonASM8977) — All Rights Reserved
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Swords, FolderOpen, Mail, ArrowRight, ShieldAlert } from 'lucide-react';
import { LiveTerminal } from '../components/LiveTerminal';
import { GlitchText }  from '../components/GlitchText';
import { useLang, useT } from '../i18n/lang';
import type { Page } from '../App';

const ROLES = {
  en: ['Junior Cybersecurity & GRC Analyst', 'IT Audit · Risk · Compliance', 'Security Audits & Pentest Labs',
       'Python · SQL · Automation', 'Full-Stack Developer', 'TryHackMe WIZARD — Top 4%'],
  fr: ['Analyste cybersécurité & GRC junior', 'Audit SI · Risques · Conformité', 'Audits de sécurité & labs de pentest',
       'Python · SQL · Automatisation', 'Développeur full-stack', 'TryHackMe WIZARD — Top 4 %'],
};

const NAV_CARDS = [
  { page: 'about'      as Page, icon: <User className="w-5 h-5" />,        title: ['About Me', 'À propos'],          desc: ['Experience, skills & certifications', 'Expérience, compétences et certifications'], accent: '#00ff41', num: '01' },
  { page: 'challenges' as Page, icon: <Swords className="w-5 h-5" />,      title: ['Challenges', 'Défis'],           desc: ['13 CTF challenges — crypto, web, net', '13 défis CTF — crypto, web, réseau'],         accent: '#00d4ff', num: '02' },
  { page: 'projects'   as Page, icon: <FolderOpen className="w-5 h-5" />,  title: ['Projects', 'Projets'],           desc: ['Security tools & full-stack apps', 'Outils de sécurité et applications'],         accent: '#a855f7', num: '03' },
  { page: 'security'   as Page, icon: <ShieldAlert className="w-5 h-5" />, title: ['Audit & Security', 'Audit & Sécurité'], desc: ['Live firewall, scans & my audit method', "Firewall en direct, scans et méthode d'audit"], accent: '#ff0040', num: '04' },
  { page: 'contact'    as Page, icon: <Mail className="w-5 h-5" />,        title: ['Contact', 'Contact'],            desc: ['LinkedIn, GitHub, TryHackMe', 'LinkedIn, GitHub, TryHackMe'],                     accent: '#ffcc00', num: '05' },
];

export function HomePage({ navigate }: { navigate: (p: Page) => void }) {
  const [roleIdx, setRoleIdx]     = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting]   = useState(false);
  const [ready, setReady]         = useState(false);
  const { lang } = useLang();
  const t = useT();
  const roles = ROLES[lang];

  useEffect(() => { setTimeout(() => setReady(true), 200); }, []);

  useEffect(() => {
    const role = roles[roleIdx % roles.length];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < role.length)
      t = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 42);
    else if (!deleting && displayed.length === role.length)
      t = setTimeout(() => setDeleting(true), 2200);
    else if (deleting && displayed.length > 0)
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 20);
    else t = setTimeout(() => { setDeleting(false); setRoleIdx(i => (i + 1) % roles.length); }, 0);
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIdx, roles]);

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-10 pb-28 gap-7">

      {/* ── Identity ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : -20 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <div className="w-16 h-16 rounded-full border-2 border-[#00ff41] bg-[#0d1117]
                        flex items-center justify-center mx-auto mb-4
                        text-lg font-bold text-[#00ff41] mono glow-green">
          AM
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-1">
          Aboubacar <GlitchText color="#00ff41">Sidick</GlitchText> Meite
        </h1>
        <p className="mono text-[#808080] text-xs mb-3 tracking-widest">@ApollonASM8977</p>
        <div className="h-6 flex justify-center items-center mb-4">
          <span className="mono text-[#00d4ff] text-sm">
            {displayed}<span className="blink text-[#00ff41]">█</span>
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-3">
          {[[t('🎓 M.S. Cybersecurity', '🎓 Master Cybersécurité'),'#00ff41'],[t('🧩 IBM Cybersecurity', '🧩 IBM Cybersécurité'),'#a855f7'],['🔒 Fortinet FCA','#00d4ff'],[t('🏆 THM Top 4%', '🏆 THM Top 4 %'),'#ffcc00']].map(([l,c]) => (
            <span key={l} className="px-3 py-1 text-xs rounded-full mono"
              style={{ color: c, border:`1px solid ${c}44`, background:`${c}11` }}>{l}</span>
          ))}
        </div>

        {/* Currently learning live badge */}
        <motion.div initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }}
          transition={{ delay:0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neon-pulse-ring"
          style={{ border:'1px solid #00ff4133', background:'#00ff4108' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff0040] animate-pulse" />
          <span className="mono text-[10px] text-[#8f8f8f]">LIVE &nbsp;·&nbsp; </span>
          <span className="mono text-[10px] text-[#00d4ff]">{t('Intern @ SUNU Re', 'Stage @ SUNU Re')}</span>
          <span className="mono text-[10px] text-[#808080]"> &nbsp;·&nbsp; </span>
          <span className="mono text-[10px] text-[#00ff41]">{t('Security+ prep', 'Prépa Security+')}</span>
        </motion.div>
      </motion.div>

      {/* ── Live terminal ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: ready ? 1 : 0, scale: ready ? 1 : 0.97 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="w-full max-w-xl"
      >
        <LiveTerminal />
      </motion.div>

      {/* ── Nav cards ────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 20 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="w-full max-w-xl grid grid-cols-2 gap-3"
      >
        {NAV_CARDS.map((card, i) => (
          <motion.button
            key={card.page}
            onClick={() => navigate(card.page)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 + i * 0.08 }}
            className={`nav-card text-left group ${i === NAV_CARDS.length - 1 ? 'col-span-2' : ''}`}
            style={{ '--accent': card.accent } as React.CSSProperties}
          >
            <div className="mono text-xs mb-2" aria-hidden="true" style={{ color: card.accent + '55' }}>{card.num}</div>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span style={{ color: card.accent }}>{card.icon}</span>
                <span className="font-semibold text-white text-sm">{lang === 'fr' ? card.title[1] : card.title[0]}</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1"
                style={{ color: card.accent }} />
            </div>
            <p className="text-[#7d8590] text-xs leading-4">{lang === 'fr' ? card.desc[1] : card.desc[0]}</p>
          </motion.button>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="flex flex-col items-center gap-1">
        <p className="mono text-[#808080] text-xs">© 2026 Aboubacar Sidick Meite</p>
        <p className="mono text-[#808080] text-[10px]">
          <a href="/privacy.html" className="hover:text-[#00ff41] transition-colors">{t('privacy', 'confidentialité')}</a>
          &nbsp;·&nbsp;
          <a href="/terms.html" className="hover:text-[#00ff41] transition-colors">{t('terms', 'conditions')}</a>
          &nbsp;·&nbsp;{t('session active', 'session active')}
        </p>
      </motion.div>
    </div>
  );
}

