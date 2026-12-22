# CLAUDE.md

Guidance for coding agents working on this repository: the portfolio site of Rimple Chaudhary.
See the [README](README.md) for the stack, structure and setup.

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Dev server on http://localhost:5173 |
| `npm run lint` | ESLint. Must be clean before every commit. |
| `npm run build` | Production build to `dist/`. Must pass before every commit. |
| `npm run preview` | Serve the build |
| `NODE_PATH=$(npm root -g) node resume/build.mjs` | Rebuild the résumé PDFs (needs Playwright and Chromium) |

Before opening a pull request, check the page at 1440, 768 and 390 px: no horizontal overflow, no
console errors, every `#anchor` link resolves, and the mobile menu closes after a tap.

## Git and pull requests

- Branch from `develop` and open pull requests against `develop`. `main` is production and is
  updated by a separate release pull request.
- Commit messages: a short imperative subject, then a body that says why.

## Content

- `src/content.js` is the single source of truth for site copy. Components hold no copy.
- Profile links also appear in `index.html` (canonical, Open Graph, JSON-LD). Change both together.
- Keep the résumé sources in `resume/` and `src/content.js` in step. Never edit a PDF by hand.

## Styling

- Dark theme only. Tokens are CSS custom properties in `src/assets/css/index.css`, exposed to
  Tailwind in `tailwind.config.js`.
- Use the shared classes (`section`, `shell`, `card`, `t-h2`, `t-h3`, `t-body`, `t-lead`,
  `t-eyebrow`) rather than one-off Tailwind sizes.
- Three runtime dependencies (`react`, `react-dom`, `lucide-react`). Don't add a router, animation
  or highlighting library.
- Respect `prefers-reduced-motion`, keep one `<h1>`, and keep visible focus rings.
