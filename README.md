# Rimple Chaudhary — Portfolio

Personal portfolio of **Rimple Chaudhary**, Full-Stack Software Engineer. A single
scrolling page covering work, experience, skills, education and contact details.

**Live:** <https://www.rimple-chaudhary.dev/>

---

## Stack

| | |
|---|---|
| Framework | React 18 |
| Build | Vite 6 |
| Styling | Tailwind CSS 3 + CSS custom properties |
| Icons | lucide-react |
| Typeface | Inter Variable, self-hosted (latin subset) |
| Forms | Web3Forms |
| Tests | Vitest, React Testing Library |
| Hosting | Vercel |

Three runtime dependencies in total. There is no router, no animation library and no
syntax-highlighting library — the scroll reveal, role rotator, grid backdrop and code
highlighting are all handled in-repo.

## Lighthouse

Measured against the production build served with gzip.

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile | 99 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

Mobile timings, median of five throttled runs in Lighthouse 13.9: LCP 0.8 s · CLS 0 · TBT 150 ms.

## Structure

```
.
├── index.html              # Meta, Open Graph, JSON-LD, font preload
├── vercel.json             # Legacy /route → /#anchor redirects, old résumé URL, cache headers
├── resume/                 # Résumé sources (HTML) + build script; Full-Stack and Frontend versions
├── public/
│   ├── 404.html            # Static branded 404 (real 404 status, not a soft 404)
│   ├── fonts/              # inter-var-latin.woff2
│   ├── files/Rimple_Chaudhary_Resume.pdf   # Built from resume/ — do not edit by hand
│   ├── og-image.jpg        # 1200×630 social card
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── main.jsx
    ├── App.jsx             # Composes the single page
    ├── content.js          # All copy and data — edit here, not in components
    ├── assets/
    │   ├── css/index.css   # Tokens, type scale, animations
    │   └── images/         # profile-320.webp, profile-640.webp
    └── components/
        ├── Header.jsx      # Anchor nav + active-section observer
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Education.jsx   # Degrees + certifications
        ├── Contact.jsx
        ├── Footer.jsx
        └── ui/
            ├── CodeBlock.jsx  # Static highlighter, no dependency
            └── Reveal.jsx     # IntersectionObserver scroll reveal
```

### Editing content

Everything on the page — headline, about copy, skills, roles, projects, education, contact
details — lives in [`src/content.js`](src/content.js). Components read from it and
render; they contain no copy of their own.

### Editing the résumé

The résumé has two versions, both one-page A4 and built from HTML in [`resume/`](resume/):

| File | Use |
|---|---|
| `Rimple_Chaudhary_Full_Stack.html` | Full-stack roles. Also the PDF the site serves. |
| `Rimple_Chaudhary_Frontend.html` | Frontend / React roles. |

Edit the HTML, then rebuild both PDFs (needs Playwright with Chromium):

```bash
NODE_PATH=$(npm root -g) node resume/build.mjs
```

The script writes a PDF next to each HTML file and copies the full-stack one to
`public/files/Rimple_Chaudhary_Resume.pdf`. Keep `src/content.js` in step with any change.

## Running locally

Requires Node 22.22.2 or later.

```bash
git clone https://github.com/rimple-chaudhary/my_portfolio
cd my_portfolio
npm install
npm run dev      # http://localhost:5173
```

| Script | Does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint over `src/` and config files |
| `npm test` | Vitest and React Testing Library, single run |

No environment variables are needed. The Web3Forms access key in `Contact.jsx` is a public
form identifier, designed to be sent from the browser.

## Testing

The tests cover what would hurt most if it broke unnoticed:

- **Contact form:** validation, focus on the first invalid field, a successful send, and
  keeping the visitor's message when sending fails.
- **Page:** a single `<h1>`, navigation links that match real sections, a résumé file that
  exists, and `noopener` on links that open a new tab.

GitHub Actions runs lint, tests and a production build on every pull request.

## Branches

`develop` is the default branch and receives pull requests. `main` is production and is
updated from `develop` by a release pull request.

## Accessibility notes

- One `<h1>`, one `<h2>` per section, semantic `<h3>` headings inside cards.
- Skip-to-content link, visible focus rings on every interactive element.
- Mobile menu closes on Escape and outside click, and returns focus to its toggle.
- `prefers-reduced-motion` disables every animation and forces revealed content visible.
- Contact form: labelled fields, `aria-invalid`, inline errors, live status region,
  and focus moved to the first invalid field on submit.

## License

MIT — see [LICENSE](LICENSE).
