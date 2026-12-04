import { createContext, useContext } from 'react';

/* The site speaks English and French. The visitor's choice is kept in localStorage under `lang`
   (listed in privacy.html); the first visit follows the browser's language. */
export type Lang = 'en' | 'fr';
export const LANG_KEY = 'lang';

export function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'fr') return saved;
  } catch { /* storage blocked: follow the browser */ }
  return (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

export const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} });

export const useLang = () => useContext(LangContext);

/** t('English text', 'Texte français'): both languages sit next to each other in the component. */
export function useT() {
  const { lang } = useLang();
  return (en: string, fr: string) => (lang === 'fr' ? fr : en);
}

/** For long English texts kept in data (challenges, write-ups): tr('English') gives the French from a dictionary
    that ships with the page that needs it, or the English when no translation exists yet. */
export function useTrWith(dict: Record<string, string>) {
  const { lang } = useLang();
  return (en: string) => (lang === 'fr' ? dict[en] ?? en : en);
}
