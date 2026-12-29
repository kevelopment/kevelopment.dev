# AUDIT — kevelopment.dev rework checklist (local, not committed)

Single working doc: every finding from both audit rounds, copy of record, and decisions of record.
Tick items when shipped; keep the copy-of-record untouched unless the user decides otherwise.

**Method:** round 1 = full source review (2026-12-28); round 2 = fresh visual capture headless
Chromium 1440×900 + 390×844, dark+light, hover/menu states + source/copy re-check (2026-12-29).

Legend: ✅ done · ⬜ open ·  deferred · 👁 feel-check (can't settle from code) · 🔒 locked (don't touch)

## Fix order (current)

R1 → R2 → R5/R6/R7 (typography batch) → R3/R4 → R8–R10 → R11–R17 → C1–C4 → carry-overs.

## Round 1 (2026-12-28)

| # | Status | Finding | Where |
|---|--------|---------|-------|
| 1 | ✅ | Invisible-but-clickable/tabbable header cells at rest (closed cells now `pointer-events: none`) | Header.astro, global.css |
| 2 | ✅ | Keyboard focus triggered ~1s morph animation with invisible focus ring (focusin now opens instantly) | Header.astro |
| 3 | ✅ | `animate-ping` ignored reduced motion → `motion-safe:animate-ping` | Experience.astro |
| 4 | ✅ | View-transition crossfade shipped to reduced-motion users → 1ms rule | global.css |
| 5 | ✅ | No skip link → `.skip-link` + `main#main` | Base.astro |
| 6 | ✅ | Sub-12px text (`text-[10px]/[11px]`) → `text-xs` (regressed later: see R2) | About/Experience/Hero/index |
| 7 | ✅ | Light `--secondary` #49a078 ≈2.9:1 → #3d8a66 (3.9:1) | global.css |
| 8 | ⬜ | Mobile menu: instant toggle, no Escape, no focus move/return, no scrim → superseded by R3 | Header.astro |
| 9 | ⬜ | Theme toggle never announces state; `theme-color` meta stays system-bound → superseded by R4 | Base.astro, Header.astro |
| 10 | ✅ | ~40 SR announcements per portfolio scan → `decorative` prop on stack/social icons | Icon.astro, Portfolio.astro |
| 11 | ✅ | Reveal at 0.7s + hardcoded curve → 0.5s + `--ease-out` token | global.css |
| 12 | ✅ | Grid reveals landed all at once → 70ms same-batch stagger, cleared on transitionend | Base.astro observer |
| 13 | ✅ | Hover-out inherited spring overshoot → `ease-out` base, `hover:ease-spring` enter-only | Experience/Portfolio/Skills |
| 14 | ✅ | No press feedback anywhere → `active:scale-[0.97]` on all CTAs/toggles/socials | all sections |
| 15 | ✅ | Motion density (5 concurrent systems) → `text-breathe` dropped; hero keeps pan + kinetic wght | global.css, Hero.astro |
| 16 | 👁 | Morph material cost (per-frame clip-path over backdrop-blur) — verify on low-end device mid-scroll | Header.astro, global.css |
| 17 | ✅ | Kinetic handler allocated matchMedia per pointermove → cached MQL + rAF throttle | Hero.astro |
| 18 | ✅ | Per-page unminified inline scripts → bundled `<script>` (theme bootstrap stays inline, pre-paint) | Base/Hero |
| 19 | ✅ | No font preload → Inter + Space Grotesk woff2 preloaded | Base.astro |
| 20 | ✅ | OG card wasted → 1200×630 `og.png` + `summary_large_image` | Base.astro |
| 21 | ✅ | CosmicField re-seeded on every resize tick; hexToRgb per frame → debounced 150ms + memoized | CosmicField.astro |
| 22 | ✅ | Band/hero-sub copy drifted from decisions → reconciled (see copy of record) | index.astro, Hero.astro |
| 23 | ✅ | Positioning pivot leftovers (eyebrow, title, description) → shipped | Hero.astro, consts.ts |
| 24 | ✅ | Dead profile data + hardcoded facts → wired to profile.ts | About.astro, profile.ts |
| 25 | ✅ | Dead marquee CSS → deleted | global.css |
| 26 | ✅ | A/B variant scaffolding live in prod → variant C only, stories cut | Header.astro |
| 27 | ✅ | Emoji as icons → Lucide stroke glyphs (MapPin/Laptop/Rocket/Leaf) | About.astro, localIcons.ts |
| 28 | ✅ | Body-level `user-select: none` locked footer → opt-in extended to footer + `a` | global.css |
| 29 | ✅ | JSON-LD Person missing `image` → added | Base.astro |

## Round 2 (2026-12-29) — all open

| # | Sev | Finding | Where |
|---|-----|---------|-------|
| R1 | 🔴 | Portfolio ends in a hole: 8 cards → last row 2 + empty slot; planned 9th CTA cell not in code | Portfolio.astro:24 |
| R2 | 🟠 | Sub-12px regression: `text-[10px]` ×5 (Skills role tags ×3, galaxy "your product", chip tooltip) | Skills.astro:32,55,78 · SkillGalaxy.astro:87,110 |
| R3 | 🟠 | Mobile menu (=#8): instant toggle, no Escape/focus return, no scrim; `.glass` (55%) bleeds page content through island | Header.astro:95 |
| R4 | 🟠 | Theme toggle (=#9): static aria-label, no state; theme-color meta not rewritten on toggle | Header.astro:57 · Base.astro:34 |
| R5 | 🟡 | Hero `[transition-delay:100/200/300ms]` classes dead — observer stagger (0/70/140/210) overrides | Hero.astro:13,22,26 vs Base.astro |
| R6 | 🟡 | "Full-stack — mobile · desktop" fact wraps 2 lines, siblings 1 → baselines misalign | About.astro:44 |
| R7 | 🟡 | Portfolio heading wraps with dangling "&" at EOL despite text-balance | Portfolio.astro:10 |
| R8 | 🟡 | Band = stray caption: one 12px line in near-invisible strip; icon/π anchoring lost in copy pass | index.astro:16 |
| R9 | 🟡 | Contact CTA `shadow-xl` neon underglow vs hero `shadow-lg` — inconsistent | Contact.astro:22 |
| R10 | 🟡 | Two infinite 8s gradient pans per page (H1 + "Awesome!") — second dilutes hero | Contact.astro:11 |
| R11 | 🔵 | Text "↗" glyph in chips vs SVG icon system | Skills.astro:39,52,75 |
| R12 | 🔵 | Radius outlier: slab `rounded-[2.5rem]` vs tiles `rounded-3xl` | Contact.astro:10 |
| R13 | 🔵 | `hover:text-accent` on non-interactive portfolio stack icons — false affordance | Portfolio.astro:70 |
| R14 | 🔵 | moreDirect links to deep action URL — reads unfinished | projects.ts |
| R15 | 🔵 | Footer "Built with" line: 4 accent links at 12px = tag cloud (copy locked, color isn't) | Footer.astro:44 |
| R16 | 🔵 | Bright white portfolio screenshots glare against dark mood — optional inner ring/dim | Portfolio.astro |
| R17 | ⚪ | Experience rail: 240px column, one planet, ~200px dead space before card | Experience.astro |
| C1 | 🟡 | ~7 prose em-dashes on page (About ×4, Experience ×3) vs 1–2/page budget; keep hiking dash, range dashes may stay | About.astro · experience.ts |
| C2 | 🟡 | "papercut/every detail" in 3 homes (band, About, Experience); "polish" in 2 (hero sub, About) — drop Experience's "every papercut fixed" | index.astro:22 · About.astro:19 · experience.ts:16 |
| C3 | 🟡 | "startups" (eyebrow) vs "start-ups" (meta description) — pick one | Hero.astro:10 · consts.ts:6 |
| C4 | 🟡 | Lufthansa bullet = 20-word nominal stack — split into two beats | experience.ts:26 |

Copy that holds up (locked from further copy review): H1, hero sub, band, both hero CTAs, About
heading, Contact heading/sub, Skills coda, footer line. No AI tells elsewhere.

## Copy of record (🔒 unless noted)

- Eyebrow: `Freelance engineering for startups & scale-ups`
- H1: `Hi, I'm Kevin. The AI-native engineer who brings your ideas to life.` 🔒
- Hero sub: `AI writes the code. Taste, judgement and polish are mine, earned over a decade of building software.`
- Band: `Every detail checked.` (slop lives in meta description only)
- Hero CTAs: `Tell me your idea` / `See what I've shipped` · header pill `Get in touch` 🔒
- About: `Howdy visitor!` 🔒 + bio wired to profile.ts
- Experience: `Four stops from student to freelance` + `2014 — today`
- Skills: `How I build` + `The agents and the stack behind every project.` · coda `The stack bends to the product.`
- Portfolio: `Products, partners & things that shipped` · card line `for {client}`
- Contact: `You want to work with me? Awesome!` 🔒 + `MVP, modernisation or a napkin sketch. Send it over.`
- Footer: `Built with Astro & Tailwind using Qwen4-35B on local inference` 🔒
- Title: `Kevelopment · AI-native Software Engineer, Oldenburg`
- Meta description: `Kevin Adam, freelance software engineer in Oldenburg. I turn ideas into polished products with AI-native speed and zero slop. MVPs and modernisations for start-ups and scale-ups.`

## Decisions of record

- Stack: Astro 5 + Tailwind v4, static output (free hosts); no React islands; theme bootstrap inline + synchronous, pre-paint.
- Brand: teal #216869 / sage lineage; dark-first, `[data-theme]`, localStorage toggle; light `--secondary` #3d8a66 for contrast.
- Glass: `.glass` (55%) for nav/pills/captions; `.glass-quiet` (88%) for text tiles; liquid-glass separation via brighter fill + rim light, never cast shadows.
- Header: variant C cell-division (one outline/frame feeds clip-path + rim); scrollspy `.nav-pill` two-phase liquid glide; hashless `data-scroll` nav; reduced-motion/touch always divided.
- Motion: `--ease-out` + `--ease-spring` tokens; reveals 0.5s ease-out + 70ms stagger; hover pointer-gated (Tailwind v4); everything gated by `prefers-reduced-motion`.
- Icons: simple-icons v15; missing glyphs verbatim from v10/v13 + FA java (CC BY 4.0) in localIcons.ts; Lucide stroke 1.5 for About fact labels; `Icon.astro` fails build on unknown names.
- Removed on purpose: marquee, blueprint grid, `text-breathe`, Git chip, alt-flavor galaxy machinery, `/stories`, A/B variants.

## Carry-over open questions

- Hosting cutover: www.kevelopment.dev still serves the old Gatsby site — flip whenever the user says go.
- Datenschutz section still describes the Font Awesome CDN (site no longer uses it) — legal text, needs user approval.
- Content/placement relevance pass: Gatsby/Heroku-era skills, older client projects — user decides what stays.
- 👁 #16: backdrop-blur morph cost on a real low-end device mid-scroll (first 340px).