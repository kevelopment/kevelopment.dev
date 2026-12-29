<p align="center">
  <a href="https://astro.build">
    <img alt="Astro Logo" src="https://cdn.simpleicons.org/astro" height="60" />
  </a>
  &nbsp;
  <a href="https://tailwindcss.com">
    <img alt="Tailwind CSS Logo" src="https://cdn.simpleicons.org/tailwindcss" height="60" />
  </a>
</p>
<h1 align="center">
  kevelopment.dev
</h1>

This repository contains the bits and pieces for my personal Website used for presenting my Portfolio / CV respectively. <br>
It's build with a lot of ❤️ (and fiddling) using [Astro](https://astro.build) as Framework, styled with [Tailwind CSS](https://tailwindcss.com). Static output, no runtime JS framework — ships zero JavaScript by default.

## 🚀 Quick start

1.  **Install dependencies.**

    Install all required dependencies using npm

    ```shell
    npm install
    ```

2.  **Start developing.**

    Start the development server

    ```shell
    npm run dev
    ```

3.  **Start Coding!**

    Site will be running @ http://localhost:4321! Edit the content in `src/data/*` — it hot-reloads as you type.

4.  **Build & Deploy**

    Use the build script to make a prod build of the application, or push to `main` and let Vercel build and publish it.

    ```shell
    npm run build
    ```

Also handy: `npm run preview` serves the prod build locally, `npm run check` type-checks everything.

## Project structure

```text
src/
├── assets/images/      # optimized images (profile, nature photo, project screenshots)
├── components/
│   ├── sections/       # Hero, About, Experience, Skills, Portfolio, Contact
│   ├── Header.astro    # sticky nav, theme toggle, mobile menu
│   ├── Footer.astro
│   ├── Icon.astro      # renders simple-icons by slug (build fails on unknown names)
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
- `src/pages/impress.md` is legally required text — reword only with explicit user approval.
- Icons are [simple-icons](https://simple-icons.github.io/simple-icons/) slugs (e.g. `React`, `Nestjs`,
  `Amazonwebservice`). `Icon.astro` fails the build on unknown names.

## Theming

Colors are CSS variables in `src/styles/global.css` (`:root` = light, `[data-theme='dark']` = dark), mapped to
Tailwind utilities via `@theme inline`. Brand palette: teal `#216869` / sage `#3d8a66` (light) and their
brightened dark-mode counterparts. Dark mode follows the system preference; the toggle stores the choice in
`localStorage`.

## License

Apache License 2.0 — copy it, fork it, ship it; just keep the mention. © 2026 Kevin Adam.

## Deployment

`npm run build` produces a fully static `dist/` — deployable to any static host. Currently served by Vercel on
push to `main` (build command `npm run build`, output directory `dist`).