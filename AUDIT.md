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
| 16 | ✅ | Proxy check 2026-12-29: 6× CPU throttle, software raster; morph-zone scroll holds 60fps (p95 16.7ms, 0 frames >50ms, control identical). Real-device spot check optional | Header.astro, global.css |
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

## Round 2 (2026-12-29) — open unless marked ✅

| # | Sev | Finding | Where |
|---|-----|---------|-------|
| R1 | ✅ closed (won't fix) | Portfolio ends in a hole: 8 cards → last row 2 + empty slot — user: Contact follows directly with the same CTA | Portfolio.astro:24 |
| R2 | ✅ | Sub-12px regression: `text-[10px]` ×5 → `text-xs` | Skills.astro · SkillGalaxy.astro |
| R3 | ✅ | Mobile menu: quiet-glass island, 200ms ease-out drop, scrim click + Escape close, focus in/out, closed state untabbable | Header.astro |
| R4 | ✅ | Toggle announces the theme you'd switch to; both theme-color metas rewritten on init + toggle | Header.astro · Base.astro |
| R5 | ✅ | Hero dead `[transition-delay:*]` classes removed (observer stagger is the behavior in effect) | Hero.astro |
| R6 | ✅ | Fact row: label "Team" + User glyph, value "IT department of one" (one line); trio rippled through bio + freelance intro (user decision A) | About.astro · experience.ts |
| R7 | ✅ | Heading → "Products that shipped" (user pick; one line, no dangling &) | Portfolio.astro:10 |
| R8 | ✅ | Band = stray caption → hairline border-y + orbital glyph anchor shipped | index.astro:16 |
| R9 | ✅ | Contact CTA glow unified to `shadow-lg`, matches hero | Contact.astro:22 |
| R10 | ✅ | Kinetic script generalized to all `[data-kinetic]`; Contact "Awesome!" now behaves like the hero span (user call) | Contact.astro:11 · Hero.astro |
| R11 | ✅ | Text "↗" → inline SVG arrow-up-right ×3 | Skills.astro |
| R12 | ✅ closed (keep) | Slab radius scales with element size — intentional hierarchy, not an outlier | Contact.astro |
| R13 | ✅ | `hover:text-accent` removed from non-interactive stack icons | Portfolio.astro |
| R14 | ✅ | moreDirect → root domain `https://direct.meetingmasters.de` | projects.ts |
| R15 | ✅ | Astro/Tailwind muted (hover foreground + underline); Qwen4-35B stays accent | Footer.astro |
| R16 | ✅ | Dim at rest (brightness-90), brighten on hover; fancier playful display = future experiment (user) | Portfolio.astro |
| R17 | ✅ closed (keep) | Fading rail tail reads as the timeline continuing into the starfield (user call) | Experience.astro |
| C1 | ✅ | 2 prose dashes remain (hiking + bio list); dropped About sub, freelance p1/p2, Lufthansa intro; company line uses "·" | About.astro · experience.ts |
| C2 | ✅ | "every papercut fixed" cut; Experience now ends on the quality-bar claim | experience.ts |
| C3 | ✅ | "startups" everywhere, meta description included | consts.ts |
| C4 | ✅ | Bullet → "Real-time 3D rendering modernizing the Online-Car-Configurator's media-on-demand solution" | experience.ts |
| R18 | ✅ | Refresh scroll: native restoration could restore stale offsets (random mid-page lands); always-top was the wrong cure → own save (throttled scroll + pagehide) to sessionStorage, restore after parse; place kept, no stale jumps | Base.astro |
| R19 | ✅ | Stardust burst fired on every pointerup incl. nav clicks → gated to open background (not text, not controls) | CosmicField.astro |

Copy that holds up (locked from further copy review): H1 + hero sub (2026-12-29 rewrite), band, both hero CTAs, About
heading, Contact heading/sub, Skills coda, footer line. No AI tells elsewhere.

## Copy of record (🔒 unless noted)

- Eyebrow: `Freelance AI engineering`
- H1: `I'm Kevin. The AI-native engineer who ships your idea fast.` (kinetic span on "fast"; greeting dropped 2026-12-29)
- Hero sub: `AI writes the code. Judgement and taste are the craft. A decade of building software taught me to review, iterate and polish until it feels premium.`
- Band: `Every detail checked.` (slop lives in meta description only)
- Hero CTAs: `Tell me your idea` / `See what I've shipped` · header pill `Get in touch` 🔒
- About: `Howdy visitor!` 🔒 + bio wired to profile.ts
- Experience: `Four stops from student to freelance` + `2014 — today`
- Skills: `How I build` + `The agents and the stack behind every project.` · coda `The stack bends to the product.`
- Portfolio: `Products that shipped` · card line `for {client}`
- Contact: `You want to work with me? Awesome!` 🔒 + `MVP, modernisation or a napkin sketch. Send it over.`
- Footer: `Built with Astro & Tailwind using Qwen4-35B on local inference` 🔒
- Title: `Kevelopment · AI-native Software Engineer, Oldenburg`
- Meta description: `Kevin Adam, freelance software engineer in Oldenburg. I turn ideas into polished products with AI-native speed and zero slop. MVPs and modernisations for startups and scale-ups.`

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
- Datenschutz: ✅ approved 2026-12-29 (draft in a1d93da4f9: FA CDN section → cookies/analyse, self-hosted fonts+icons, hosting/logfiles); hosting section stays host-agnostic (host undecided).
- Content relevance pass: ✅ 2026-12-29 — moreEvent + moreDirect cards removed (Java-era stacks, grid now 3×2); Porsche Finder, DokuCoach, Hitcap.gg kept; Heroku off the galaxy + "Web app" recipe but stays on the DokuCoach card (user call).
- #16 closed via 6×-throttled proxy (60fps through morph zone); optional real-device spot check remains.
- R16 follow-up: experiment with a fancier, playful display treatment for the portfolio screenshots that matches the orbital/space design (user wants to see options later).