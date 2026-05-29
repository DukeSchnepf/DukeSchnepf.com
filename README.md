# Personal Portfolio Website

The personal portfolio of **Duke Schnepf** — a single-page site built with React, TypeScript, and Vite, featuring an animated aurora/cosmic theme.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 3
- **Animation:** GSAP 3 (with `@gsap/react` and ScrollTrigger)
- **Routing:** React Router DOM 7
- **Icons:** lucide-react
- **Class utilities:** clsx + tailwind-merge

The starry background is a lightweight pure-CSS effect (no WebGL/Three.js), and the contact form opens the visitor's email client via a `mailto:` link — there is no backend or third-party email service to configure.

## Getting Started

### Prerequisites

- Node.js 20.19+ (or 22.12+, per Vite 7)
- npm

### Installation

```bash
git clone https://github.com/DukeSchnepf/Personal-Website.git
cd Personal-Website
npm install
```

No environment variables are required.

### Development

```bash
npm run dev
```

Open the printed URL (default [http://localhost:5173](http://localhost:5173)). The dev server is started with `--host`, so it's also reachable from other devices on your network.

### Build & Preview

```bash
npm run build     # type-check (tsc) + production build to dist/
npm run preview   # serve the production build locally
```

### Other scripts

```bash
npm run lint      # ESLint over src
npm run format    # Prettier write over src
```

## Project Structure

```
src/
├── components/
│   ├── common/     # Reusable UI (Button, Card, Badge, Input, Modal, ...)
│   ├── effects/    # Visual effects (CSSStarField, ...)
│   ├── features/   # Larger features (LoadingScreen)
│   ├── layout/     # Navigation, Footer, SEO, ErrorBoundary
│   └── sections/   # Hero, About, TechArsenal, Experience, Projects, Contact
├── config/         # Content + theme config (see Customization below)
├── hooks/          # Custom React hooks
├── pages/          # HomePage, NotFound
├── styles/         # global.css
├── types/          # TypeScript declarations
└── utils/          # Helpers (cn, constants, ...)
```

## Customization

Content is data-driven and lives in `src/config/`:

| File | Controls |
| --- | --- |
| `profile.config.ts` | Name, title, bio, tagline, pillars, stats |
| `site.config.ts` | Site metadata, navigation, social links |
| `projects.config.ts` | Projects / ventures |
| `skills.config.ts` | Skills and languages |
| `experience.config.ts` | Work history timeline |

Theme colors, fonts, and the fluid type scale are defined in `tailwind.config.js` (with supporting tokens in `src/config/theme.config.ts`).

## Deployment

Configured for **Vercel** via `vercel.json` (build command `npm run build`, output `dist/`, with an SPA rewrite so client-side routes resolve to `index.html`). Push to the connected branch to deploy.

The build output is static and can be hosted on any static host (Netlify, GitHub Pages, Cloudflare Pages, etc.).

## License

MIT.
