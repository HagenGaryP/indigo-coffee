# Indigo Coffee Co.

Small marketing site built from scratch with React.

## Run it locally

Clone or download project zip.  Open project directory with VS Code (or your editor of choice).

**Prereqs**
- Node 18+ (I used Node 22)
- npm

**Steps**

```bash
# 1) install deps
npm i

# 2) start dev server (http://localhost:5173)
npm run dev

# 3) build for production (outputs to public/assets)
npm run build
```

## Design/development approach

- React JS + esbuild with a minimal config and hand-written CSS.
- Routing: react-router-dom with HashRouter to keep hosting simple.
- Structure: src/pages for route pages, src/components for reusable parts, public/ for static files.
- Design approach: keep the layout clear and calm, add a composed hero (copy + media), establish consistent spacing and containers.
- Performance: esbuild bundling, small CSS, responsive images for the home hero and products.

## Tools/frameworks/libraries

- React + react-router-dom: familiar, fast to build the pages and navigation.
- esbuild (+ Babel preset-react): quick dev loop and small output without a heavy toolchain.
- PostCSS + Autoprefixer: safe cross-browser CSS without extra ceremony.
- Formspree: simple, production-friendly contact form endpoint without wiring a backend.

## Accessibility

- Landmarks & navigation: ``` <header>, <nav>, <main id="main">. ```First focusable element in the header has skip link so keyboard users can bypass the menu quickly.
- Headings: one ```<h1>``` per page, then descending levels for sections.
- Focus states: visible :focus-visible outlines on interactive elements.
- Forms: explicit ```<label>``` elements; required fields; success/error messaging announced to assistive tech via role="status".
- Images: decorative images use alt="" (and are marked as presentational), informative images have meaningful alt.

## What I’d improve with more time

- Content & polish: fuller brand story, richer product content, better art direction for imagery.
- Images: add WebP sources, proper srcset across the site, lightweight placeholders.
- Validation UX: inline validation with aria-invalid/aria-describedby and friendlier error copy.
- Pre-rendering: prerender/SSR for stronger SEO and faster first paint on each route.
- Testing: basic unit tests for components and a quick accessibility pass (axe) in CI.
- Blog/community: optional bonus page with a simple post list and detail page.
