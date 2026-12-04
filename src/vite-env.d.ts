/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Formspree form ID (public by design: it only lets visitors post to the form). */
  readonly VITE_FORMSPREE_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
