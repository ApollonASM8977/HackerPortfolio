// © 2026 Aboubacar Sidick Meite (ApollonASM8977) — All Rights Reserved
/**
 * Site settings that depend on files or on the hosting configuration.
 *
 * - The resume: drop the file at public/resume.pdf and rebuild; the download links appear on their own.
 * - The contact form: set VITE_FORMSPREE_ID (the form ID from formspree.io, e.g. "xyzabcde") in the Vercel
 *   project settings, for Production and Preview, then redeploy. Until then, the form is replaced by a
 *   LinkedIn link, so a visitor never meets a form that cannot send.
 */
declare const __RESUME_AVAILABLE__: boolean;

export const RESUME_URL: string | null = __RESUME_AVAILABLE__ ? '/resume.pdf' : null;

const formspreeId = (import.meta.env.VITE_FORMSPREE_ID ?? '').trim();
export const FORMSPREE_ENDPOINT: string | null =
  /^[A-Za-z0-9]{4,32}$/.test(formspreeId) ? `https://formspree.io/f/${formspreeId}` : null;

export const LINKEDIN_URL = 'https://linkedin.com/in/aboubacar-sidick-meite-b5b309276';
