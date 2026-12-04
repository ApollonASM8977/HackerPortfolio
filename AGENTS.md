# AGENTS.md — HackerPortfolio

**Read first.** The owner's rules for every project (mandatory checklists, synchronisation at the start and end of every session, standing rules) are in `AGENTS-master.md`, in the owner's private repository `agents-rules`, cloned at `~/agents-rules` on each of the owner's computers and loaded automatically by the global `~/.claude/CLAUDE.md`. Apply them before anything else. If they are not in your context, read `~/agents-rules/AGENTS-master.md` first; if you cannot, ask the owner before working. This file only holds what is specific to this project.

## This project

- **What it is**: The owner's cybersecurity portfolio: CTF challenges, live terminal, animations (live site on Vercel).
- **Category**: Personnel; public repository: nothing private may be written in it (no secret, no private matter).
- **Stack**: React + TypeScript + Vite, Tailwind CSS, Framer Motion, Vercel (`vercel.json`).
- **Install, run, test**:
  - `npm install --ignore-scripts`, `npm run dev`; before pushing: `npm run lint` and `npm run build`.
- **Branches**: work and test on `stg`; `main` is production and only receives work the owner has validated, merged from `stg` on the owner's OK. A push to `main` deploys: Vercel publishes the live site (other branches such as `stg` only get a Vercel preview address).
- **Security scan**: `.github/workflows/security.yml` calls the shared kit `ApollonASM8977/security-kit` (gitleaks on the whole history, OSV-Scanner, Semgrep; read-only, pinned by commit) on every push to `stg` and `main`, every pull request, by hand, and on Mondays once the file is on the default branch; it fails when a secret is found. `.github/dependabot.yml` opens monthly update pull requests to `stg` (active only from the default branch). Report: `docs/agent/SECURITY_REPORT.md`, regenerated with `python security_report.py --only HackerPortfolio` from the security-kit folder.
- **Settings outside the code** (nothing secret):
  - contact form: `VITE_FORMSPREE_ID` = the form ID from formspree.io, set in the Vercel project settings for Production and Preview, then redeploy. Without it the form is replaced by a LinkedIn link.
  - resume: put the file at `public/resume.pdf`; the download links appear at the next build (they stay hidden while the file is absent).
- **Folder**: mini-PC `D:\My Project\Personnel\HackerPortfolio`; on another computer, `~/agents-rules/sync-all.cmd` clones it in the same place under that computer's root.
- **Where we are**: `docs/agent/HANDOFF.md`; decisions in `docs/agent/DECISIONS.md`.
- **Rules learned on this project**:
  - Tailwind v4 puts utilities in cascade layers: any CSS written outside a layer beats them. Never add a global reset or element rule outside `@layer base` (a `* { margin: 0; padding: 0 }` once cancelled every spacing class of the site, from April to December 2026).
  - Text colours on the dark background: at least `#808080` for grey text (4.5:1); check with a contrast measure, not by eye.
  - Fonts are served from `public/fonts` (SIL OFL 1.1); do not bring back Google Fonts or any other third-party request without updating `public/privacy.html` and the CSP in `vercel.json`.
  - A scrolling box inside the page scrolls itself (`el.scrollTo`), never with `scrollIntoView`, which drags the whole page.

## Rules learned (2026-12-04)

- Texts are bilingual with `useT()` from `src/i18n/lang.ts`: `t('English', 'Français')` next to each other in the component; data arrays carry `[en, fr]` pairs. A new text without its French twin breaks checklist 1 point 19.
- The firewall lives in `vercel.json`: `routes` with `mitigate: { action: 'deny' }` (Vercel WAF, Hobby plan: 3 custom rules) next to `headers`; the CSP is enforced. Run the local check (all pages, `securitypolicyviolation` listener, positive control) before changing either.
- `src/security-status.ts` holds dated measures shown on the Audit page: change a number only after running the check again.
