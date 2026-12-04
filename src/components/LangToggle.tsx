import { useLang } from '../i18n/lang';

/* FR | EN switch, next to the shortcuts button. */
export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language / Langue"
      className="fixed bottom-6 left-16 z-[9997] flex rounded-full border border-[#1a2332] bg-[#070b10cc] backdrop-blur-sm overflow-hidden mono text-xs">
      {(['fr', 'en'] as const).map(l => (
        <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}
          className={`px-2.5 h-8 transition-all focus-visible:outline-2 focus-visible:outline-[#00d4ff] ${
            lang === l ? 'text-[#070b10] bg-[#00ff41] font-bold' : 'text-[#8f8f8f] hover:text-[#00ff41]'}`}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
