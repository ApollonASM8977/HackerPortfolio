// © 2026 Aboubacar Sidick Meite (ApollonASM8977) — All Rights Reserved
import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import type { Page } from '../App';
import { useLang } from '../i18n/lang';
import { RESUME_URL } from '../site';

type Msg = { role: 'user' | 'bot'; text: string; time: Date };

/* ── Helpers ─────────────────────────────────────────── */
function getGreeting() {
  const h = new Date().getHours();
  if (h < 6)  return "Still up? It's the middle of the night 🦉";
  if (h < 12) return "Good morning, hacker! ☀️";
  if (h < 18) return "Good afternoon! Ready to hack? 💻";
  return "Good evening! The best hacks happen at night 🌙";
}

/** First message of the chat, built once when the component mounts. */
function greetingMessage(lang: 'en' | 'fr'): Msg {
  const h = new Date().getHours();
  const hello = h < 6 ? 'Encore debout ? Il est tard 🦉' : h < 12 ? 'Bonjour, hacker ! ☀️' : h < 18 ? 'Bon après-midi ! Prêt à hacker ? 💻' : 'Bonsoir ! Les meilleurs hacks se font la nuit 🌙';
  return {
    role: 'bot',
    text: lang === 'fr'
      ? `${hello}\n\nJe suis ApolloBot 👾, l'assistant du portfolio d'Aboubacar. Pose-moi une question ou tape « aide ».\n\n💡 I speak English too!`
      : `${getGreeting()}\n\nI'm ApolloBot 👾 — Aboubacar's portfolio assistant. Ask me anything or say "help".\n\n💡 Je parle aussi français !`,
    time: new Date(),
  };
}

/** "Typing…" pause before a reply: 550 to 900 ms. Called from the send handler, never during render. */
function replyDelay() {
  return 550 + Math.random() * 350;
}

/* ── Knowledge base (EN + FR) ────────────────────────── */
function getBotResponse(
  input: string,
  userName: string | null,
  navigate?: (p: Page) => void,
  chatLang: 'en' | 'fr' = 'en',
): { text: string; newName?: string; navTo?: Page } {

  const i = input.toLowerCase().trim();
  // French when the message looks French, or when the chat is in French and the message does not look English.
  const isFR = /[àéèêëîïôùûü]|bonjour|salut|merci|oui|non|comment|qui|quoi|quel|projet|compéten|certif|contact|parle|disponib|où\b|tu\b/.test(i)
    || (chatLang === 'fr' && !/\b(what|who|how|where|your|you|the|hello|hi|hey|are|is|does|can)\b/.test(i));

  // ── Greetings
  if (/^(hello|hi\b|hey|yo\b|salut|bonjour|bonsoir|cc\b)/.test(i)) {
    const name = userName ? `, ${userName}` : '';
    return isFR
      ? { text: `Salut${name}! 👾 Je suis ApolloBot — l'assistant du portfolio d'Aboubacar. Pose-moi des questions sur ses compétences, projets, certifications ou comment le contacter !` }
      : { text: `Hey${name}! 👾 I'm ApolloBot — Aboubacar's portfolio assistant. Ask me about his skills, projects, certifications, or how to reach him!` };
  }

  // ── User introduces themselves
  const nameMatch = i.match(/(?:i(?:'m| am)|je(?:\s+m'appelle|\s+suis)|my name is)\s+([a-z]+)/i);
  if (nameMatch) {
    const name = nameMatch[1].charAt(0).toUpperCase() + nameMatch[1].slice(1);
    return isFR
      ? { text: `Enchanté, ${name}! 🤝 Comment puis-je t'aider ?`, newName: name }
      : { text: `Nice to meet you, ${name}! 🤝 How can I help you?`, newName: name };
  }

  // ── Navigation commands
  if (/\b(show|take|go to|open|voir|voir|aller|ouvrir)\b.*(about|profil|à propos)/i.test(i)) {
    navigate?.('about');
    return isFR
      ? { text: '📂 Je t\'ouvre la page About maintenant !', navTo: 'about' }
      : { text: '📂 Opening the About page for you!', navTo: 'about' };
  }
  if (/\b(show|take|go to|open|voir|aller|ouvrir)\b.*(project|projet)/i.test(i)) {
    navigate?.('projects');
    return isFR
      ? { text: '📂 Je t\'ouvre la page Projects maintenant !', navTo: 'projects' }
      : { text: '📂 Opening the Projects page for you!', navTo: 'projects' };
  }
  if (/\b(show|take|go to|open|voir|aller|ouvrir)\b.*(challenge|ctf|hack)/i.test(i)) {
    navigate?.('challenges');
    return isFR
      ? { text: '⚔️ Je t\'ouvre les Challenges CTF !', navTo: 'challenges' }
      : { text: '⚔️ Taking you to the CTF Challenges!', navTo: 'challenges' };
  }
  if (/\b(show|take|go to|open|voir|aller|ouvrir)\b.*(contact|reach|joindre)/i.test(i)) {
    navigate?.('contact');
    return isFR
      ? { text: '📬 Je t\'ouvre la page Contact !', navTo: 'contact' }
      : { text: '📬 Opening the Contact page!', navTo: 'contact' };
  }
  if (/\b(home|accueil|retour|back)\b/.test(i) && /\b(show|go|take|open|voir|aller)\b/.test(i)) {
    navigate?.('home');
    return { text: '🏠 Going home!' };
  }

  // ── Who / About
  if (/who|about|apollon|aboubacar|yourself|qui est|c'est qui|présente/.test(i))
    return isFR
      ? { text: 'Aboubacar Sidick Meite (alias ApollonASM8977) est analyste cybersécurité junior, basé à Abidjan 🇨🇮 : master en cybersécurité de Montclair State University (New Jersey, mai 2026), 15 mois de stages en assurance et réassurance (sécurité réseau, puis automatisation des données), top 4 % sur TryHackMe.' }
      : { text: 'Aboubacar Sidick Meite (aka ApollonASM8977) is a junior cybersecurity analyst based in Abidjan 🇨🇮: M.S. Cybersecurity from Montclair State University (New Jersey, May 2026), 15 months of internships in insurance and reinsurance (network security, then data automation), TryHackMe top 4%.' };

  // ── Skills
  if (/skill|technolog|compéten|outil|tools|stack/.test(i))
    return isFR
      ? { text: 'Compétences principales :\n• Linux/Bash — 90%\n• Python — 85%\n• Cryptographie — 82%\n• React/TypeScript — 75%\n• Sécurité réseau — 75%\n• Pentest — 70%\n\nOutils : Nmap, Metasploit, Burp Suite, Wireshark, Hashcat, SQLmap…' }
      : { text: 'Top skills:\n• Linux/Bash — 90%\n• Python — 85%\n• Cryptography — 82%\n• React/TypeScript — 75%\n• Network Security — 75%\n• Pentesting — 70%\n\nTools: Nmap, Metasploit, Burp Suite, Wireshark, Hashcat, SQLmap…' };

  // ── Projects
  if (/project|build|github|projet|application/.test(i))
    return isFR
      ? { text: 'Projets clés :\n🛡️ security-kit — scan des secrets, des dépendances et du code de tous mes dépôts (gitleaks, OSV, Semgrep)\n🔐 CipherLab — toolkit crypto complet (React + FastAPI)\n🔢 CryptoMath — RSA, DH from scratch en Python\n🔒 SecureShare — partage de fichiers E2E AES-256 + RSA\n🚕 CommuTaxi — app Flutter avec Firebase\n💰 Atlas Money — app mobile money sécurisée PHP\n\nTout sur : github.com/ApollonASM8977', navTo: 'projects' }
      : { text: 'Key projects:\n🛡️ security-kit — secret, dependency and code scanning for all my repositories (gitleaks, OSV, Semgrep)\n🔐 CipherLab — full crypto toolkit (React + FastAPI)\n🔢 CryptoMath — RSA, DH from scratch in Python\n🔒 SecureShare — AES-256 + RSA-2048 E2E file sharing\n🚕 CommuTaxi — Flutter ride app with Firebase\n💰 Atlas Money — secure PHP mobile money app\n\nAll at: github.com/ApollonASM8977', navTo: 'projects' };

  // ── Audit & security page
  if (/audit|grc|firewall|s[ée]curit[ée] du site|site security|headers|en-t[êe]tes|m[ée]thode/.test(i))
    return isFR
      ? { text: "🛡️ Je t'ouvre la page Audit & Sécurité : le firewall du site en direct, les scans datés et la méthode d'audit en 8 phases (OWASP WSTG, regard GRC).", navTo: 'security' }
      : { text: "🛡️ Opening the Audit & Security page: the site's live firewall, dated scans and the 8-phase audit method (OWASP WSTG, GRC lens).", navTo: 'security' };

  // ── Experience
  if (/exp[ée]rience|parcours|career|carri[èe]re|sunu|sanlam|zephyr|job|emploi|worked/.test(i))
    return isFR
      ? { text: 'Expérience (15 mois de stages) :\n🛡️ SUNU Re, Abidjan — stagiaire data engineer (depuis juin 2026) : automatisation d\'un pipeline de données comptables multi-pays (Python, PostgreSQL, Mage AI, Power BI)\n🔒 Sanlam Alliance, Abidjan — stagiaire support IT et sécurité réseau (juil. 2023 – mars 2024) : FortiGate, Cisco, Centreon, GLPI, 50+ utilisateurs\n🚀 Zephyr Pulse — co-fondateur : architecture des comptes et du déploiement', navTo: 'about' }
      : { text: 'Experience (15 months of internships):\n🛡️ SUNU Re, Abidjan — Data Engineering Intern (since Jun 2026): multi-country accounting data pipeline (Python, PostgreSQL, Mage AI, Power BI)\n🔒 Sanlam Alliance, Abidjan — IT Support & Network Security Intern (Jul 2023 – Mar 2024): FortiGate, Cisco, Centreon, GLPI, 50+ users\n🚀 Zephyr Pulse — Co-founder: accounts and deployment architecture', navTo: 'about' };

  // ── Contact
  if (/contact|email|reach|hire|work|embauche|joindre|recrut/.test(i))
    return isFR
      ? { text: 'Pour le contacter :\n• LinkedIn : linkedin.com/in/aboubacar-sidick-meite-b5b309276\n• GitHub : github.com/ApollonASM8977\n• TryHackMe : tryhackme.com/p/exterminator\n\nOuvert aux postes en cybersécurité junior et aux collaborations ! 📬', navTo: 'contact' }
      : { text: 'Best way to reach him:\n• LinkedIn: linkedin.com/in/aboubacar-sidick-meite-b5b309276\n• GitHub: github.com/ApollonASM8977\n• TryHackMe: tryhackme.com/p/exterminator\n\nOpen to junior cybersecurity roles & collaborations! 📬', navTo: 'contact' };

  // ── TryHackMe / CTF
  if (/tryhackme|thm|rank|ctf|challenge|wizard|hacking/.test(i))
    return isFR
      ? { text: 'Stats TryHackMe :\n🧙 Rang : [0xA] WIZARD\n🏆 Top 4% mondial\n🎖️ 21 badges gagnés\n✅ 98 salles complétées\n\nEssaie aussi les 13 challenges CTF interactifs du portfolio !' }
      : { text: 'TryHackMe stats:\n🧙 Rank: [0xA] WIZARD\n🏆 Top 4% worldwide\n🎖️ 21 badges earned\n✅ 98 rooms completed\n\nAlso try the 13 interactive CTF challenges on this portfolio!' };

  // ── Certifications
  if (/cert|certif/.test(i))
    return isFR
      ? { text: 'Certifications :\n✅ Fortinet FCA Cybersecurity\n✅ IBM SkillsBuild — cybersécurité (2026)\n✅ Cisco — Introduction to Cybersecurity (2026)\n✅ EC-Council CSCU\n✅ Fortinet NSE 2 Network Security\n🔄 ISC2 Certified in Cybersecurity — candidat\n🔄 CompTIA Security+ — en préparation' }
      : { text: 'Certifications:\n✅ Fortinet FCA Cybersecurity\n✅ IBM SkillsBuild — Cybersecurity (2026)\n✅ Cisco — Introduction to Cybersecurity (2026)\n✅ EC-Council CSCU\n✅ Fortinet NSE 2 Network Security\n🔄 ISC2 Certified in Cybersecurity — candidate\n🔄 CompTIA Security+ — preparing' };

  // ── Education
  if (/school|university|education|degree|study|étude|université|diplôme|master/.test(i))
    return isFR
      ? { text: 'Master en cybersécurité — Montclair State University, New Jersey 🇺🇸 (mai 2026)\nLicence en informatique — International University of Grand-Bassam (IUGB) 🇨🇮' }
      : { text: 'M.S. Cybersecurity — Montclair State University, New Jersey 🇺🇸 (May 2026)\nB.S. Computer Science — International University of Grand-Bassam (IUGB) 🇨🇮' };

  // ── Languages
  if (/french|français|speak|langue|language|parle/.test(i))
    return { text: 'Je parle français et anglais! 🇫🇷🇺🇸 French is my first language — originally from Côte d\'Ivoire. Feel free to chat in either language!' };

  // ── Location
  if (/location|where|country|ville|pays|habite/.test(i))
    return isFR
      ? { text: 'Basé à Abidjan, Côte d\'Ivoire 🇨🇮 — ouvert à l\'Afrique de l\'Ouest et au télétravail.' }
      : { text: 'Based in Abidjan, Côte d\'Ivoire 🇨🇮 — open to West Africa and remote roles.' };

  // ── Availability
  if (/available|opportunit|internship|open|disponib|stage/.test(i))
    return isFR
      ? { text: 'Oui ! Il cherche un premier poste d\'analyste cybersécurité junior, de consultant sécurité / GRC junior ou d\'ingénieur sécurité junior — Abidjan, Afrique de l\'Ouest ou télétravail. Contacte-le sur LinkedIn !' }
      : { text: 'Yes! He is looking for a first role as junior cybersecurity analyst, junior security / GRC consultant or junior security engineer — Abidjan, West Africa or remote. Reach out on LinkedIn!' };

  // ── Easter egg
  if (/flag|hack me|secret|password|mot de passe/.test(i))
    return { text: 'Nice try, hacker 😏 FLAG{n0_fr33_fl4gs_h3r3} — but head to the Challenges page to earn real flags! 🏁' };

  // ── Resume / CV
  if (/resume|cv|curriculum/.test(i))
    return RESUME_URL
      ? (isFR
        ? { text: 'Mon CV est disponible en téléchargement sur la page About ! 📄\nOu contacte directement sur LinkedIn pour le recevoir.' }
        : { text: 'My resume is available for download on the About page! 📄\nOr reach out directly on LinkedIn.' })
      : (isFR
        ? { text: 'Pour recevoir mon CV, contacte-moi sur LinkedIn : je te l\'envoie directement. 📄' }
        : { text: 'Message me on LinkedIn and I will send you my resume directly. 📄' });

  // ── Help
  if (/help|what can|command|aide|menu/.test(i))
    return isFR
      ? { text: 'Je peux t\'informer sur :\n• Bio et parcours\n• Compétences et outils\n• Projets\n• Certifications\n• Stats TryHackMe / CTF\n• Comment contacter Aboubacar\n\nJe peux aussi naviguer ! Dis "montre-moi les projets" 🚀' }
      : { text: 'I can tell you about:\n• Bio & background\n• Skills & tools\n• Projects\n• Certifications\n• TryHackMe / CTF stats\n• How to get in touch\n\nI can also navigate! Say "show me the projects" 🚀' };

  return isFR
    ? { text: 'Je n\'ai pas de réponse spécifique à ça. Explore les sections du portfolio, ou contacte directement sur LinkedIn ! 🔐' }
    : { text: "I don't have a specific answer for that. Check the portfolio sections, or reach out on LinkedIn for anything specific! 🔐" };
}

const QUICK_REPLIES_EN = ['Who are you?', 'Your skills?', 'Projects', 'CTF stats', 'Contact info'];
const QUICK_REPLIES_FR = ['Qui es-tu ?', 'Tes compétences ?', 'Projets', 'Stats CTF', 'Contact'];

export function ChatBot({ navigate }: { navigate: (p: Page) => void }) {
  const [open, setOpen]       = useState(false);
  const { lang: siteLang } = useLang();
  const [messages, setMessages] = useState<Msg[]>(() => [greetingMessage(siteLang)]);
  const [input, setInput]     = useState('');
  const [typing, setTyping]   = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const [lang, setLang]       = useState<'en' | 'fr'>(siteLang);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef  = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    // Detect language from input
    const isFR = /[àéèêëîïôùûü]|bonjour|salut|merci|oui|non|comment|qui\b|quoi\b|quel\b|projet|compéten|certif|contact|parle|disponib|où\b|tu\b/.test(trimmed.toLowerCase());
    if (isFR) setLang('fr');

    setMessages(prev => [...prev, { role: 'user', text: trimmed, time: new Date() }]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const result = getBotResponse(trimmed, userName, navigate, isFR ? 'fr' : lang);
      if (result.newName) setUserName(result.newName);
      setTyping(false);
      setMessages(prev => [...prev, { role: 'bot', text: result.text, time: new Date() }]);
    }, replyDelay());
  }

  function formatTime(d: Date) {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  const quickReplies = lang === 'fr' ? QUICK_REPLIES_FR : QUICK_REPLIES_EN;

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[9998]">
        <AnimatePresence>
          {!open && (
            <motion.button
              key="chat-btn"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setOpen(true)}
              className="relative flex items-center justify-center rounded-full"
              style={{ width: 56, height: 56, background: '#070b10', border: '2px solid #00ff41' }}
              aria-label="Open chat"
            >
              <span className="absolute inset-0 rounded-full animate-ping"
                style={{ background: '#00ff4122', animationDuration: '1.8s' }} />
              <MessageSquare size={22} color="#00ff41" />
              {/* language badge */}
              <span className="absolute -top-1 -right-1 text-[9px] mono bg-[#070b10] border border-[#00ff4144] text-[#00ff41] rounded px-1">
                {lang.toUpperCase()}
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {open && (
            <motion.div
              key="chat-panel"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="absolute bottom-0 right-0 w-80 rounded-2xl overflow-hidden flex flex-col"
              style={{ background: '#070b10', border: '1px solid #1a2332',
                boxShadow: '0 8px 40px #00ff4118', maxHeight: '540px' }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 px-4 py-3"
                style={{ background: '#0d1117', borderBottom: '1px solid #1a2332' }}>
                <div className="flex items-center justify-center rounded-full flex-shrink-0"
                  style={{ width: 34, height: 34, background: '#0a1a0a', border: '1px solid #00ff4166' }}>
                  <Bot size={17} color="#00ff41" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-mono font-semibold" style={{ color: '#00ff41' }}>
                    ApolloBot v2.0
                  </div>
                  <div className="text-[10px] mono text-[#808080]">
                    {userName ? `Chatting with ${userName}` : 'Ask me anything'}
                  </div>
                </div>
                {/* lang toggle */}
                <button
                  onClick={() => setLang(l => l === 'en' ? 'fr' : 'en')}
                  className="mono text-[10px] px-2 py-0.5 rounded border transition-colors"
                  style={{ borderColor: '#1a2332', color: '#8f8f8f' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#00ff41'; e.currentTarget.style.borderColor = '#00ff4144'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#8f8f8f'; e.currentTarget.style.borderColor = '#1a2332'; }}
                  title="Toggle language"
                >
                  {lang === 'en' ? '🇫🇷 FR' : '🇺🇸 EN'}
                </button>
                <span className="rounded-full flex-shrink-0"
                  style={{ width: 8, height: 8, background: '#00ff41', boxShadow: '0 0 6px #00ff41' }} />
                <button onClick={() => setOpen(false)} className="ml-1 flex-shrink-0 rounded p-0.5 transition-colors"
                  style={{ color: '#8f8f8f' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#00ff41')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#8f8f8f')}
                  aria-label="Close">
                  <X size={16} />
                </button>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex flex-col gap-3 px-4 py-3 overflow-y-auto"
                style={{ height: 280, scrollbarWidth: 'thin', scrollbarColor: '#1a2332 transparent' }}>
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className="rounded-lg px-3 py-2 text-xs font-mono max-w-[92%] whitespace-pre-wrap break-words"
                      style={msg.role === 'bot'
                        ? { background: '#0d1117', border: '1px solid #1a2332', color: '#ccc' }
                        : { background: '#00ff4122', border: '1px solid #00ff4133', color: '#00ff41' }}>
                      {msg.text}
                    </div>
                    <span className="font-mono mt-0.5" style={{ fontSize: 10, color: '#808080' }}>
                      {formatTime(msg.time)}
                    </span>
                  </div>
                ))}
                {typing && (
                  <div className="flex items-start">
                    <div className="rounded-lg px-3 py-2.5 flex gap-1 items-center"
                      style={{ background: '#0d1117', border: '1px solid #1a2332' }}>
                      {[0,1,2].map(n => (
                        <span key={n} className="rounded-full"
                          style={{ width:6, height:6, background:'#00ff41', display:'inline-block',
                            animation:`botBounce 1s infinite ${n * 0.15}s` }} />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Quick replies */}
              <div className="flex flex-wrap gap-1.5 px-4 pb-2">
                {quickReplies.map(chip => (
                  <button key={chip} onClick={() => sendMessage(chip)}
                    className="text-xs font-mono px-2 py-0.5 rounded-full transition-all"
                    style={{ border: '1px solid #1a2332', color: '#8f8f8f', background: 'transparent' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor='#00ff4166'; e.currentTarget.style.color='#00ff41'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor='#1a2332'; e.currentTarget.style.color='#8f8f8f'; }}>
                    {chip}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="flex items-center gap-2 px-3 pb-3"
                style={{ borderTop: '1px solid #1a2332', paddingTop: 8 }}>
                <span className="font-mono text-xs flex-shrink-0" style={{ color: '#00ff41' }}>$</span>
                <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                  placeholder={lang === 'fr' ? 'Pose une question...' : 'Ask me anything...'}
                  className="flex-1 bg-transparent text-xs font-mono outline-none placeholder:text-[#808080]"
                  style={{ color: '#00ff41', minWidth: 0 }} autoComplete="off" />
                <button onClick={() => sendMessage(input)} disabled={!input.trim()}
                  className="flex-shrink-0 rounded p-1 transition-all"
                  style={{ color: input.trim() ? '#00ff41' : '#333' }} aria-label="Send">
                  <Send size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @keyframes botBounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-5px); }
        }
      `}</style>
    </>
  );
}

