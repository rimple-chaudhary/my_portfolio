# CLAUDE.md

Guidance for Claude Code when working in this repository: the portfolio site and résumé of
**Rimple Chaudhary**, Full-Stack Software Engineer (React, Next.js, TypeScript, Node.js).

- Live site: https://www.rimple-chaudhary.dev/ (Vercel; production builds from `main`).
- Day-to-day work lands on `develop` through pull requests; `develop` is promoted to `main` in a
  separate release PR.

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Dev server on http://localhost:5173 |
| `npm run lint` | ESLint. Must be clean (0 problems) before every commit. |
| `npm run build` | Production build to `dist/`. Must pass before every commit. |
| `npm run preview` | Serve the build. Use `--host 127.0.0.1` in cloud sessions. |
| `NODE_PATH=$(npm root -g) node resume/build.mjs` | Rebuild both résumé PDFs (needs Playwright + Chromium) |

Before opening a PR, also check the page in headless Chromium at 1440, 768 and 390 px: no
horizontal overflow, no console errors, every `#anchor` link resolves, the mobile menu closes after
a tap, and the résumé PDF is served with status 200.

## Git and pull requests

- Branch from `develop`; open the PR against `develop` as a draft.
- Commit messages: a short imperative subject ("Align site content with the updated résumé"), then a
  body that says why. Follow the style already in `git log`.
- PR descriptions: why, a table of what changed, how it was tested, and anything left as is on
  purpose for the reviewer to check.
- GitHub access is REST only (`gh api`). Mark a draft ready with
  `gh api -X POST repos/rimple-chaudhary/my_portfolio/pulls/{n}/ccr/ready_for_review`.

## Profile links and résumé

| What | Value |
|---|---|
| Email | rimplechaudhary1@gmail.com |
| LinkedIn | https://www.linkedin.com/in/rimplechaudhary/ |
| GitHub | https://github.com/rimple-chaudhary |
| Site résumé | `/files/Rimple_Chaudhary_Resume.pdf` (the old `/files/resume.pdf` redirects to it in `vercel.json`) |

All of these live in `profile` in `src/content.js`, and in `index.html` (canonical, Open Graph,
JSON-LD). Change both together.

### The résumé

- Sources are HTML in `resume/`, one per version, each a one-page A4 document:
  - `Rimple_Chaudhary_Full_Stack.html`: for full-stack roles. The site serves this one.
  - `Rimple_Chaudhary_Frontend.html`: for frontend / React roles.
- `resume/build.mjs` renders each to a PDF beside it and copies the full-stack PDF to
  `public/files/Rimple_Chaudhary_Resume.pdf`. Never edit a PDF by hand.
- Both versions state the same facts. Only the headline, summary, skills order and which details
  are emphasised differ. A fact changed in one changes in the other and in `src/content.js`.

### ATS rules for the résumé (keep these when editing)

- Single column. No tables, no images, no text in a `<header>`/`<footer>`.
- Fonts: Arial / Liberation Sans only.
- Plain ASCII punctuation in the text: `-` in date ranges, `|` as separator, straight apostrophes.
  No em or en dashes and no non-breaking spaces.
- Bullets are a real `•` character in the text (`<span class="dot">•</span>`), not a CSS list
  marker. Otherwise parsers split each wrapped line into its own bullet.
- Section headings are bold capitals: `SUMMARY`, `SKILLS`, `WORK EXPERIENCE`, `EDUCATION`,
  `CERTIFICATIONS AND LANGUAGES`.
- Each role is a bold title with its date on one line, then the company in bold on the next line,
  with nothing else on that line. Client names go at the start of a bullet as a bold label
  ("**EMAAR India:** …"), never as a separate heading or context line.
- Keep `.entry` spacing (12px) between roles; with less, OpenResume merges a role into the one above.
- Must stay on one page. Check with `pdfinfo <file> | grep Pages`.

### Checking the résumé

Run all of these after any résumé change, on both versions:

1. **career-ops** (`career-ops-hq/career-ops`), structural score:
   `node verify-ats.mjs resume/<file>.html --keywords "<comma list>"`. Target 99+ (A) with no
   issues. The last point is a bonus for a "Projects" heading, which this résumé deliberately
   doesn't have.
2. **career-ops voice check**: `voiceIssues(newText, oldText)` from `cv-voice.mjs`. Must report no
   dashes, no banned phrases and no `invented-number` (every number must exist in the previous
   version).
3. **OpenResume** (`xitanggg/open-resume`) parser page at `/resume-parser`: all 3 roles with
   company, title and date, 13 bullets, both degrees. It only recognises US phone and location
   formats, so those two fields are expected to be blank or partial.
4. **pdfminer.six** and **Apache Tika**: text extracts cleanly with no glued words.

## Content rules

- `src/content.js` is the single source of truth for site copy. Components hold no copy.
- Only facts the résumé backs up. Never invent numbers, scale or keywords. Keywords like Docker,
  Kubernetes, GraphQL or PostgreSQL are added only if Rimple confirms she has used them.
- Current state: Technogetic employment ended in **Oct 2026**. No role or project says "Present".
- Senior role (Mar 2026 - Oct 2026) clients: TechEx and EMAAR India. Max Life Insurance belongs to
  the Junior role (project Nov 2023 - Oct 2024).
- Write "Max Life Insurance" (two words); the insurer is now Axis Max Life Insurance.
- EMAAR and Max Life portals sit behind customer login: show an access line, not a link. TechEx is
  the one live link.
- Metrics need to be defensible in an interview. The "20% faster feature development" claim was
  dropped because it had no measurement behind it; re-add only with a stated method.
- Mentoring wording: "Mentored two junior developers and ran code reviews on their pull requests".
- No filler phrasing ("trusted with", "focused on measurable results", "high standards of code
  quality"). Say what was built and what changed.

## Styling notes

- Dark theme only. Tokens are CSS custom properties in `src/assets/css/index.css` (`--bg`,
  `--bg-raised`, `--text`, `--text-muted`, `--accent`, `--award`, …), exposed to Tailwind in
  `tailwind.config.js` as `ink`, `ink-raised`, `body`, `muted`, `accent`, `award`, `hairline`.
- Use the shared classes (`section`, `shell`, `card`, `t-h2`, `t-h3`, `t-body`, `t-lead`,
  `t-eyebrow`) rather than one-off Tailwind sizes.
- Sections alternate `bg-ink-raised` and the base background; keep the alternation when adding
  or removing a section.
- Three runtime dependencies (`react`, `react-dom`, `lucide-react`). Don't add a router, animation
  or highlighting library; the reveal, role rotator and code highlighting are in-repo.
- Respect `prefers-reduced-motion`, keep one `<h1>`, and keep visible focus rings.
