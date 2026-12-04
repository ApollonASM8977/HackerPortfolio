// © 2026 Aboubacar Sidick Meite (ApollonASM8977) — All Rights Reserved
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitFork, Link, Shield, Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { FORMSPREE_ENDPOINT, LINKEDIN_URL, RESUME_URL } from '../site';
import { useT } from '../i18n/lang';

const LINKS = [
  { icon: <Link className="w-5 h-5" />,    label: 'LinkedIn',   value: 'Aboubacar Sidick Meite', sub: ['Professional network', 'Réseau professionnel'], href: LINKEDIN_URL, color: '#0077b5' },
  { icon: <GitFork className="w-5 h-5" />, label: 'GitHub',     value: '@ApollonASM8977',          sub: ['Open-source projects', 'Projets open source'],  href: 'https://github.com/ApollonASM8977',                          color: '#e2e8f0' },
  { icon: <Shield className="w-5 h-5" />, label: 'TryHackMe',  value: 'exterminator',            sub: ['[0xA] WIZARD — Top 4%', '[0xA] WIZARD — Top 4 %'], href: 'https://tryhackme.com/p/exterminator',                      color: '#00d4ff' },
  { icon: <Mail className="w-5 h-5" />,   label: 'Email',       value: 'Via LinkedIn',            sub: ['Send me a message', 'Écris-moi'],    href: LINKEDIN_URL, color: '#00ff41' },
];

type FormStatus = 'idle' | 'sending' | 'ok' | 'err';

// Limits checked in the browser; Formspree checks the email again on its side and filters spam.
const LIMITS = { name: 100, email: 254, message: 4000 } as const;
const MIN_MESSAGE = 10;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(name: string, email: string, message: string, t: (en: string, fr: string) => string): string | null {
  if (!name.trim()) return t('Please enter your name.', 'Indique ton nom.');
  if (!EMAIL_RE.test(email.trim())) return t('Please enter a valid email address.', 'Indique une adresse e-mail valide.');
  if (message.trim().length < MIN_MESSAGE) return t(`Your message needs at least ${MIN_MESSAGE} characters.`, `Ton message doit faire au moins ${MIN_MESSAGE} caractères.`);
  return null;
}

export function ContactSection() {
  const t = useT();
  const [name, setName]       = useState('');
  const [email, setEmail]     = useState('');
  const [message, setMessage] = useState('');
  const [trap, setTrap]       = useState('');
  const [status, setStatus]   = useState<FormStatus>('idle');
  const [error, setError]     = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!FORMSPREE_ENDPOINT || status === 'sending') return;
    const problem = validate(name, email, message, t);
    setError(problem);
    if (problem) return;
    // A bot filled the hidden field: pretend it worked, send nothing.
    if (trap) { setStatus('ok'); return; }
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim(), _gotcha: trap }),
      });
      if (res.ok) {
        setStatus('ok');
        setName(''); setEmail(''); setMessage('');
      } else {
        setStatus('err');
      }
    } catch {
      setStatus('err');
    }
    setTimeout(() => setStatus('idle'), 6000);
  };

  const inputCls = `w-full bg-transparent border border-[#1a2332] rounded-lg px-4 py-3
                    mono text-xs text-[#e2e8f0] outline-none placeholder:text-[#808080]
                    focus:border-[#00ff4155] focus-visible:ring-1 focus-visible:ring-[#00ff4166]
                    transition-colors`;

  return (
    <div className="flex flex-col items-center w-full px-6 pt-16 pb-32 gap-16">

      {/* ── Title */}
      <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }}
        transition={{ duration:0.5 }} className="text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          {t('Get In ', 'Me ')}<span className="text-[#00ff41]">{t('Touch', 'contacter')}</span>
        </h2>
        <p className="text-[#8f8f8f] text-sm leading-7 max-w-xs mx-auto">
          {t('Open to junior GRC, IT audit and cybersecurity roles, security missions and collaborations — Abidjan or remote.',
             "Ouvert aux postes juniors en GRC, audit SI et cybersécurité, aux missions et aux collaborations — Abidjan ou télétravail.")}
        </p>
      </motion.div>

      {/* ── Two-column layout */}
      <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Left — Links */}
        <motion.div initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }}
          transition={{ delay:0.15 }} className="flex flex-col gap-3">
          <p className="mono text-[#808080] text-xs mb-1">$ cat links.txt</p>
          {LINKS.map((item, i) => (
            <motion.a key={i} href={item.href} target="_blank" rel="noopener noreferrer"
              initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
              transition={{ delay: 0.2 + i * 0.08 }} whileHover={{ scale:1.02 }}
              className="hacker-panel p-4 flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl border border-[#1a2332] flex items-center
                              justify-center shrink-0 transition-colors"
                style={{ color: item.color, background: item.color + '15' }}>
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="mono text-[#808080] text-xs mb-0.5">{item.label}</div>
                <div className="text-white text-sm font-medium">{item.value}</div>
                <div className="text-[#808080] text-xs mt-0.5">{t(item.sub[0], item.sub[1])}</div>
              </div>
              <svg className="w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: item.color }} fill="none" viewBox="0 0 24 24"
                stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </motion.a>
          ))}

          {/* CV download (only when public/resume.pdf exists) */}
          {RESUME_URL && <motion.a href={RESUME_URL} download
            initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.6 }}
            className="mt-2 flex items-center justify-center gap-2 py-3 border border-[#00ff4155]
                       rounded-lg mono text-xs text-[#00ff41] hover:bg-[#00ff4111] transition-all">
            ↑ {t('Download Resume (PDF)', 'Télécharger mon CV (PDF)')}
          </motion.a>}
        </motion.div>

        {/* Right — Form */}
        <motion.div initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }}
          transition={{ delay:0.2 }} className="flex flex-col gap-4">
          <p className="mono text-[#808080] text-xs mb-1">$ send_message.sh</p>
          {FORMSPREE_ENDPOINT ? (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3" aria-describedby="form-privacy">
            <div>
              <label htmlFor="contact-name" className="mono text-[#8f8f8f] text-xs block mb-1">{t('Name', 'Nom')}</label>
              <input id="contact-name" name="name" autoComplete="name" value={name}
                onChange={e => setName(e.target.value)} maxLength={LIMITS.name}
                placeholder={t('Your name', 'Ton nom')} className={inputCls} required />
            </div>
            <div>
              <label htmlFor="contact-email" className="mono text-[#8f8f8f] text-xs block mb-1">Email</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" value={email}
                onChange={e => setEmail(e.target.value)} maxLength={LIMITS.email}
                placeholder={t('your@email.com', 'ton@email.com')} className={inputCls} required />
            </div>
            <div>
              <label htmlFor="contact-message" className="mono text-[#8f8f8f] text-xs block mb-1">Message</label>
              <textarea id="contact-message" name="message" value={message}
                onChange={e => setMessage(e.target.value)} maxLength={LIMITS.message} minLength={MIN_MESSAGE}
                placeholder={t("What's on your mind?", 'Ton message')} rows={5}
                className={inputCls + ' resize-none'} required />
              <div className="mono text-[#808080] text-[10px] text-right mt-1" aria-hidden="true">
                {message.length}/{LIMITS.message}
              </div>
            </div>

            {/* Honeypot: hidden from people and screen readers, bots fill it in */}
            <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" name="_gotcha" tabIndex={-1} autoComplete="off"
                value={trap} onChange={e => setTrap(e.target.value)} />
            </div>

            <div role="status" aria-live="polite" className="min-h-0">
              {error && (
                <p className="flex items-center gap-2 text-[#ff6b6b] mono text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" /> {error}
                </p>
              )}
            </div>

            <AnimatePresence mode="wait">
              {status === 'ok' ? (
                <motion.div key="ok" role="status" initial={{ opacity:0, y:4 }} animate={{ opacity:1, y:0 }}
                  exit={{ opacity:0 }} className="flex items-center gap-2 text-[#00ff41] mono text-xs">
                  <CheckCircle className="w-4 h-4" />
                  {t("Message sent! I'll get back to you soon.", 'Message envoyé ! Je te réponds vite.')}
                </motion.div>
              ) : status === 'err' ? (
                <motion.div key="err" role="alert" initial={{ opacity:0, y:4 }} animate={{ opacity:1, y:0 }}
                  exit={{ opacity:0 }} className="flex items-center gap-2 text-[#ff6b6b] mono text-xs">
                  <AlertCircle className="w-4 h-4" />
                  {t('Something went wrong — try LinkedIn instead.', 'Un problème est survenu — passe plutôt par LinkedIn.')}
                </motion.div>
              ) : (
                <motion.button key="btn" type="submit" disabled={status === 'sending'}
                  initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 py-3 border border-[#00ff4155]
                             rounded-lg mono text-xs text-[#00ff41] hover:bg-[#00ff4111]
                             transition-all disabled:opacity-50">
                  {status === 'sending'
                    ? <><span className="animate-pulse">{t('Sending', 'Envoi')}</span><span className="blink">▌</span></>
                    : <><Send className="w-3.5 h-3.5" /> {t('Send Message', 'Envoyer')}</>}
                </motion.button>
              )}
            </AnimatePresence>

            <p id="form-privacy" className="mono text-[#808080] text-[10px] leading-5">
              {t('Sent through Formspree. Your name, email and message are used only to reply to you.', 'Envoyé par Formspree. Ton nom, ton e-mail et ton message servent seulement à te répondre.')}{' '}
              <a href="/privacy.html" className="underline hover:text-[#00ff41]">{t('Privacy', 'Confidentialité')}</a>
            </p>
          </form>
          ) : (
            <div className="hacker-panel p-6 flex flex-col gap-4">
              <p className="text-[#c9d1d9] text-sm leading-7">
                {t('The message form is not open yet. LinkedIn is the fastest way to reach me: I read every message.', "Le formulaire n'est pas encore ouvert. LinkedIn est le plus rapide pour me joindre : je lis chaque message.")}
              </p>
              <motion.a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 py-3 border border-[#00ff4155]
                           rounded-lg mono text-xs text-[#00ff41] hover:bg-[#00ff4111] transition-all">
                <Send className="w-3.5 h-3.5" /> {t('Message me on LinkedIn', 'Écris-moi sur LinkedIn')}
              </motion.a>
            </div>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <div className="w-full max-w-3xl pt-8 border-t border-[#0f1923] text-center flex flex-col gap-2">
        <p className="mono text-[#808080] text-xs">
          © 2026 Aboubacar Sidick Meite (ApollonASM8977) — {t('All Rights Reserved', 'Tous droits réservés')}
        </p>
        <p className="mono text-[#808080] text-xs">
          <a href="/privacy.html" className="hover:text-[#00ff41] transition-colors">{t('Privacy', 'Confidentialité')}</a>
          &nbsp;·&nbsp;
          <a href="/terms.html" className="hover:text-[#00ff41] transition-colors">{t('Terms', 'Conditions')}</a>
        </p>
      </div>
    </div>
  );
}

