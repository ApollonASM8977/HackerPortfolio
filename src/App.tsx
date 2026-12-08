// © 2026 Aboubacar Sidick Meite (ApollonASM8977) — All Rights Reserved
import './index.css';
import { useState, useEffect, useTransition, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MatrixRain }          from './components/MatrixRain';
import { ChatBot }             from './components/ChatBot';
import { CursorGlow }          from './components/CursorGlow';
import { LoadingScreen }       from './components/LoadingScreen';
import { KeyboardShortcuts }   from './components/KeyboardShortcuts';
import { HomePage }            from './pages/HomePage';
import { LangToggle }          from './components/LangToggle';
import { useT }                from './i18n/lang';

/* The home page ships in the first file; the other pages load on their own, then are fetched in the
   background once the home page is shown, so changing page stays instant. */
const loadAbout      = () => import('./pages/AboutPage');
const loadChallenges = () => import('./pages/ChallengesPage');
const loadProjects   = () => import('./pages/ProjectsPage');
const loadContact    = () => import('./pages/ContactPage');
const loadSecurity   = () => import('./pages/SecurityPage');
const AboutPage      = lazy(() => loadAbout().then(m => ({ default: m.AboutPage })));
const ChallengesPage = lazy(() => loadChallenges().then(m => ({ default: m.ChallengesPage })));
const ProjectsPage   = lazy(() => loadProjects().then(m => ({ default: m.ProjectsPage })));
const ContactPage    = lazy(() => loadContact().then(m => ({ default: m.ContactPage })));
const SecurityPage   = lazy(() => loadSecurity().then(m => ({ default: m.SecurityPage })));

/* Shown only on a slow network, while a page is still downloading */
function PageLoading() {
  const t = useT();
  return (
    <>
      <div className="cyber-loadbar fixed top-0 left-0 right-0 h-0.5 z-[9999]" aria-hidden="true" />
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[9998] px-3 py-1.5 rounded-full border border-[#00ff4133]
                      bg-[#0d1117] mono text-[#00ff41] text-xs flex items-center gap-2 shadow-[0_0_16px_#00ff4133]" role="status" aria-live="polite">
        <span className="cyber-spinner" aria-hidden="true" />
        {t('decrypting', 'déchiffrement')}<span className="cyber-hex" aria-hidden="true" /><span className="blink">█</span>
      </div>
    </>
  );
}

export type Page = 'home' | 'about' | 'challenges' | 'projects' | 'contact' | 'security';

const PAGE_ORDER: Record<Page, number> = {
  home: 0, about: 1, challenges: 2, projects: 3, contact: 4, security: 5,
};

/* URL ↔ page, so every view is shareable and Back/Forward work */
const PATH_BY_PAGE: Record<Page, string> = {
  home: '/', about: '/about', challenges: '/challenges',
  projects: '/projects', contact: '/contact', security: '/security',
};
function pageFromPath(pathname: string): Page {
  const p = pathname.replace(/\/+$/, '') || '/';
  return (Object.keys(PATH_BY_PAGE) as Page[]).find(k => PATH_BY_PAGE[k] === p) ?? 'home';
}

function getTransitionClasses(from: Page, to: Page) {
  const f = PAGE_ORDER[from], t = PAGE_ORDER[to];
  if (f === t) return { exit: 'page-exit',       enter: 'page-enter'       };
  if (t > f)   return { exit: 'page-exit-left',  enter: 'page-enter-right' };
               return { exit: 'page-exit-right', enter: 'page-enter-left'  };
}

/* ── Konami overlay ──────────────────────────────────── */
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown',
                'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

function KonamiOverlay({ onDone }: { onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 4500); return () => clearTimeout(t); }, [onDone]);
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center gap-6"
      style={{ background:'rgba(0,0,0,0.96)' }} onClick={onDone}>
      <motion.div initial={{ scale:0.5, opacity:0 }} animate={{ scale:1, opacity:1 }}
        transition={{ type:'spring', stiffness:200, damping:15 }} className="text-center">
        <div className="mono text-[#ff0040] text-xs mb-3 tracking-widest animate-pulse">
          ██████ SYSTEM BREACH DETECTED ██████
        </div>
        <div className="mono font-bold text-[#00ff41] text-4xl sm:text-6xl glow-green mb-4">ROOT ACCESS</div>
        <div className="mono text-[#00ff41] text-xl glow-green mb-6">GRANTED</div>
        <pre className="mono text-[#00ff41] text-xs text-left inline-block opacity-70 leading-6">
{`[*] Exploiting CVE-2026-KONAMI...
[+] Privilege escalation: user → root
[+] uid=0(root) gid=0(root)
[!] FLAG{k0n4m1_m4st3r_h4ck3r}`}
        </pre>
        <div className="mt-6 mono text-[#808080] text-xs">↑↑↓↓←→←→BA — classic 🎮</div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  /* ── Show loading screen once per session */
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('booted'));

  const [page, setPage]           = useState<Page>(() => pageFromPath(window.location.pathname));
  const [animClass, setAnim]      = useState('page-enter');
  const [konamiOn, setKonamiOn]   = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [pagePending, startPageTransition] = useTransition();

  const goTo = (to: Page, push: boolean) => {
    const { exit, enter } = getTransitionClasses(page, to);
    setAnim(exit);
    if (push && to !== page) history.pushState({ page: to }, '', PATH_BY_PAGE[to]);
    // A transition keeps the current screen until the next page's code is ready: no blank flash
    setTimeout(() => startPageTransition(() => { setPage(to); setAnim(enter); }), 220);
  };
  const navigate = (to: Page) => goTo(to, true);

  const handleBootDone = () => {
    sessionStorage.setItem('booted', '1');
    setLoading(false);
  };

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  /* Normalise the URL once on load (so a direct /projects hit gets a clean history entry) */
  useEffect(() => {
    history.replaceState({ page }, '', PATH_BY_PAGE[page]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Back / Forward: follow the URL without pushing a new entry */
  useEffect(() => {
    const onPop = () => goTo(pageFromPath(window.location.pathname), false);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  /* Fetch the other pages in the background once the first screen is done */
  useEffect(() => {
    if (loading) return;
    const t = setTimeout(() => { loadAbout(); loadChallenges(); loadProjects(); loadContact(); loadSecurity(); }, 1500);
    return () => clearTimeout(t);
  }, [loading]);

  /* Konami code */
  useEffect(() => {
    let idx = 0;
    const h = (e: KeyboardEvent) => {
      if (e.key === KONAMI[idx]) { idx++; if (idx === KONAMI.length) { setKonamiOn(true); idx = 0; } }
      else { idx = e.key === KONAMI[0] ? 1 : 0; }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  /* ? key → shortcuts modal */
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === '?' && (e.target as HTMLElement).tagName !== 'INPUT'
                        && (e.target as HTMLElement).tagName !== 'TEXTAREA') {
        setShortcutsOpen(s => !s);
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  const pageProps = { navigate };

  return (
    <>
      {/* Loading screen — rendered outside main div to cover everything */}
      <AnimatePresence>{loading && <LoadingScreen onDone={handleBootDone} />}</AnimatePresence>

      <div className={`scanlines hex-grid relative min-h-screen bg-[#070b10] ${loading ? 'overflow-hidden h-screen' : ''}`}>
        <MatrixRain />
        <CursorGlow />
        <ChatBot navigate={navigate} />

        <KeyboardShortcuts open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} navigate={navigate} />

        <AnimatePresence>{konamiOn && <KonamiOverlay onDone={() => setKonamiOn(false)} />}</AnimatePresence>

        {/* ? button hint */}
        {!loading && (
          <button
            onClick={() => setShortcutsOpen(s => !s)}
            className="fixed bottom-6 left-6 z-[9997] w-8 h-8 rounded-full border border-[#1a2332]
                       mono text-[#808080] text-sm flex items-center justify-center
                       hover:border-[#00ff4166] hover:text-[#00ff41] transition-all"
            title="Keyboard shortcuts (?)"
          >?</button>
        )}
        {!loading && <LangToggle />}

        {pagePending && <PageLoading />}
        <Suspense fallback={<PageLoading />}>
          <main className={animClass} key={page}>
            {page === 'home'       && <HomePage       {...pageProps} />}
            {page === 'about'      && <AboutPage      {...pageProps} />}
            {page === 'challenges' && <ChallengesPage {...pageProps} />}
            {page === 'projects'   && <ProjectsPage   {...pageProps} />}
            {page === 'contact'    && <ContactPage    {...pageProps} />}
            {page === 'security'   && <SecurityPage   {...pageProps} />}
          </main>
        </Suspense>
      </div>
    </>
  );
}

