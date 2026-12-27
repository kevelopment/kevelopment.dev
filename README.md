# kevelopment.dev

Portfolio website of Kevin Adam — freelance software development and consulting.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). Static output, no runtime JS
framework — ships zero JavaScript by default (only two tiny inline scripts for theme + scroll reveal).

## Commands

| Command           | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm install`     | Install dependencies                      |
| `npm run dev`     | Start dev server with hot reload          |
| `npm run build`   | Build production site to `./dist/`        |
| `npm run preview` | Preview the production build locally      |
| `npm run check`   | Type-check components and scripts         |

## Project structure

```text
src/
├── assets/images/      # optimized images (profile, nature photo, project screenshots)
├── components/
│   ├── sections/       # Hero, About, Experience, Skills, Portfolio, Contact
│   ├── Header.astro    # sticky nav, theme toggle, mobile menu
│   ├── Footer.astro
│   ├── Icon.astro      # renders simple-icons by slug (build fails on unknown names)
│   ├── Marquee.astro   # scrolling keyword strip
│   └── SectionHeading.astro
├── consts.ts           # site metadata (title, description, socials)
├── data/               # ← edit content here
│   ├── profile.ts      # name, contact, marquee keywords
│   ├── experience.ts   # timeline entries
│   ├── projects.ts     # portfolio entries (+ image imports)
│   └── skills.ts       # skill categories + icon slugs
├── layouts/
│   ├── Base.astro      # <head>, SEO/OG/JSON-LD, theme bootstrap
│   └── Legal.astro     # prose layout for legal pages
├── pages/
│   ├── index.astro     # home (all sections)
│   ├── impress.md      # Impressum + Datenschutzerklärung (verbatim legal text)
│   ├── about.astro     # redirect → /#about
│   ├── experience.astro# redirect → /#experience
│   └── 404.astro
└── styles/global.css   # Tailwind v4 theme, design tokens, animations
```

## Content guidelines

- Marketing copy lives in `src/data/*` — keep facts truthful, rewording is fine.
- `src/pages/impress.md` is legally required text — do **not** reword it.
- Icons are [simple-icons](https://simple-icons.github.io/simple-icons/) slugs (e.g. `React`, `Nestjs`,
  `Amazonwebservice`). `Icon.astro` fails the build on unknown names.

## Theming

Colors are CSS variables in `src/styles/global.css` (`:root` = light, `[data-theme='dark']` = dark), mapped to
Tailwind utilities via `@theme inline`. Brand palette: teal `#216869` / sage `#49a078` (light) and their
brightened dark-mode counterparts. Dark mode follows the system preference; the toggle stores the choice in
`localStorage`.

## Deployment

`npm run build` produces a fully static `dist/` — deployable to any static host (Cloudflare Pages, Netlify,
GitHub Pages, …). Set the build command to `npm run build` and the output directory to `dist`.