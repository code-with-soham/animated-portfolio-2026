# Portfolio Overhaul — Soham Kundu

A complete visual identity and architectural overhaul of the cloned portfolio template to create a unique, high-performance site reflecting a MERN stack & AI-focused software engineer.

---

## 1. Proposed Design System

### Color Palette — "Midnight Circuit"

A dark-mode-first palette that feels technical, precise, and innovative — **not** the same purple glow from the original template.

| Token                  | Value                                         | Usage                                |
|------------------------|-----------------------------------------------|--------------------------------------|
| `--bg-primary`         | `#09090b` (zinc-950)                          | Page background                      |
| `--bg-elevated`        | `#18181b` (zinc-900)                          | Cards, elevated surfaces             |
| `--bg-subtle`          | `#27272a` (zinc-800)                          | Borders, dividers, hover states      |
| `--text-primary`       | `#fafafa` (zinc-50)                           | Headings, primary text               |
| `--text-secondary`     | `#a1a1aa` (zinc-400)                          | Body text, descriptions              |
| `--text-muted`         | `#71717a` (zinc-500)                          | Labels, meta text                    |
| `--accent-start`       | `#06b6d4` (cyan-500)                          | Gradient start — tech/circuit feel   |
| `--accent-end`         | `#8b5cf6` (violet-500)                        | Gradient end — creative/AI feel      |
| `--accent-gradient`    | `linear-gradient(135deg, #06b6d4, #8b5cf6)`  | Primary accent gradient              |
| `--accent-glow`        | `rgba(6, 182, 212, 0.15)`                    | Subtle glow effects                  |
| `--glass-bg`           | `rgba(24, 24, 27, 0.6)`                      | Glassmorphism card backgrounds       |
| `--glass-border`       | `rgba(255, 255, 255, 0.08)`                  | Glass border                         |

> [!IMPORTANT]
> This replaces the existing purple-pink palette (`#c2a4ff`, `#fb8dff`, `#7f40ff`) entirely. The new cyan→violet gradient feels like circuitry meets intelligence — a unique signature for your brand.

### Typography

| Role           | Font                          | Weight  | Use Case                              |
|----------------|-------------------------------|---------|---------------------------------------|
| Display/Hero   | **Plus Jakarta Sans**         | 700-800 | Name, section titles                  |
| Body           | **Inter**                     | 300-500 | Paragraphs, descriptions, nav         |
| Mono/Code      | **JetBrains Mono** (optional) | 400     | Tags, "NOW" badge, terminal accents   |

> [!TIP]
> The original template uses "Geist" for everything. We'll swap to Plus Jakarta Sans (display) + Inter (body) — a pairing used by Vercel, Linear, and top-tier tech companies. This immediately de-templates the site.

### Accent Gradient Preview

The cyan→violet gradient is **not** a standard choice — it reads as:
- **Cyan** = Technical precision, Node.js, data flow
- **Violet** = AI/ML, creativity, innovation

Applied sparingly on: hero text highlight, section dividers, card borders on hover, CTA buttons, timeline glow, and cursor trail.

---

## 2. Layout Restructuring

### Current Layout (Template)
```
Hero → About → WhatIDo (2-panel) → Career → Work (horizontal scroll) → TechStack (3D) → Contact
```

### New Layout
```
Hero → About → WhatIDo (2-panel, restyled) → Career (restyled) → Projects (BENTO GRID) → TechStack (3D, kept) → Contact (restyled footer)
```

### Projects — Bento Box Grid

The current horizontal-scroll `Work` section screams "template." We'll replace it with an **asymmetric bento grid**:

```
┌──────────────────────────┬─────────────────┐
│                          │                 │
│   Featured Project       │   Project #2    │
│   (AI Mock Interview)    │   (Event        │
│   2 cols × 2 rows        │    Booking)     │
│                          │   1 col × 2 row │
├────────────┬─────────────┼─────────────────┤
│            │             │                 │
│ Project #3 │ Project #4  │   Project #5    │
│ (PhonePe)  │ (Optional)  │   (Optional)    │
│ 1×1        │ 1×1         │   1×1           │
└────────────┴─────────────┴─────────────────┘
```

Each card features:
- Glassmorphism background (`backdrop-filter: blur`)
- Gradient border on hover (using `border-image` or pseudo-element)
- Tech stack pills with the mono font
- Subtle grain/noise texture overlay
- Hover → card lifts with `translateY(-4px)` + glow intensifies

> [!NOTE]
> The horizontal scroll was a GSAP ScrollTrigger pinned section. We'll remove it and replace with the static bento grid — better for mobile, better for CLS, and looks more modern (Bento layouts are the 2025-2026 design trend, used by Apple, Stripe, Linear).

### Landing Hero Changes
- Keep the 3D character model — it's a strong differentiator
- Replace the blurry pink/purple floating circles with a subtle **animated dot grid** background (CSS only, using `radial-gradient` repeating pattern with a subtle opacity pulse)
- Add a thin gradient line accent below the name
- Section text animations remain (GSAP SplitText) but styled with new typography

### Navbar
- Add a glassmorphism backdrop to the fixed navbar
- Add an active section indicator (gradient underline)

### Contact / Footer
- Redesign as a clean, minimal footer with social links, email, and the copyright — no more separated box layout

---

## 3. Animation Strategy

### Keep (from existing)
- ✅ GSAP SplitText character reveal on landing
- ✅ GSAP ScrollTrigger section reveals (career timeline, about fade-in)
- ✅ Custom cursor (restyled to match new gradient)
- ✅ 3D character model (deferred loading)
- ✅ TechStack physics canvas (lazy-loaded)

### Remove
- ❌ Horizontal scroll Work section (GSAP `pin: true` + `translateX`)
- ❌ Pink/purple blurry circle blobs (`landing-circle1`, `landing-circle2`)
- ❌ Loading screen bounce ball game

### Add
- ✨ Scroll-triggered fade+slide reveal for Bento cards (staggered, using CSS `@keyframes` + IntersectionObserver — no GSAP overhead)
- ✨ Subtle hover glow pulse on project cards (CSS `box-shadow` transition)
- ✨ Gradient border animation on cards (CSS `background-position` animation on pseudo-element)
- ✨ Smooth section transitions using `opacity` + `transform: translateY()` only (GPU-accelerated, 0 CLS)
- ✨ Loading screen: simplified minimal loader with gradient progress bar (no game, no marquee, cleaner)

> [!IMPORTANT]
> **60fps rule**: All animations will only use `transform` and `opacity`. No `width`, `height`, `margin`, `top`, `left` animations. The existing `min-height` animation in WhatIDo will be refactored to use `transform: scaleY()` or `max-height` with `overflow: hidden`.

---

## 4. Anti-Jitter / CLS Prevention

| Issue in Current Code                        | Fix                                              |
|----------------------------------------------|--------------------------------------------------|
| `<img>` tags with no dimensions              | Add explicit `width`/`height` attributes + CSS `aspect-ratio` |
| Dynamic `min-height` animations in WhatIDo   | Use `transform` only; reserve space with fixed container heights |
| 3D Canvas mounting shifts layout             | Pre-allocate container with fixed `height: 100vh` |
| Loading screen removal causes layout jump    | Use `position: fixed` overlay that fades out (already partially done) |
| No font `size-adjust` fallback               | Add `font-display: swap` + fallback `size-adjust` in `@font-face` |

---

## 5. Proposed Changes — File by File

### Core Configuration

---

#### [MODIFY] [index.html](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/index.html)
- Add Google Fonts preconnect + preload for Plus Jakarta Sans, Inter, JetBrains Mono
- Add `<link>` tags for the font stylesheets
- Add favicon meta tags
- Add Open Graph meta tags for social sharing

---

#### [MODIFY] [vite.config.ts](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/vite.config.ts)
- Keep existing manual chunks (three, physics, gsap)
- Add CSS minification settings

---

### Design System & Global Styles

---

#### [MODIFY] [index.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/index.css)
- Strip old Google Fonts import (Geist)
- Define all new CSS custom properties (the design token table above)
- Set new `font-family` to Inter (body) and Plus Jakarta Sans (headings)
- Update `--backgroundColor` → `--bg-primary`
- Update `--accentColor` → `--accent-gradient` usage
- Add utility classes for gradient text, glass cards, etc.
- Add the animated dot-grid background pattern

#### [MODIFY] [App.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/App.css)
- Update `.section-container` breakpoints to use new token system
- Add bento grid layout classes

---

### Components (Top-Down Order)

---

#### [MODIFY] [Navbar.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/Navbar.tsx)
- Add glassmorphism backdrop to `.header`
- Remove `landing-circle1` and `landing-circle2` div renderers
- Style the `nav-fade` with new colors

#### [MODIFY] [Navbar.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/styles/Navbar.css)
- Add `backdrop-filter: blur(12px)` + `background: var(--glass-bg)`
- Update text colors to use new tokens
- Add gradient underline for active nav link

---

#### [MODIFY] [Landing.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/Landing.tsx)
- Update text content structure (keep same text, update markup for new styling)
- Add gradient accent span for role title

#### [MODIFY] [Landing.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/styles/Landing.css)
- Replace all `#fb8dff`, `#c481ff`, purple references with new tokens
- Update typography to Plus Jakarta Sans for h1
- Remove `.landing-circle1`, `.landing-circle2` styles
- Add dot-grid background pattern
- Replace blurry blob gradient with subtle radial glow using cyan/violet

---

#### [MODIFY] [About.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/About.tsx)
- Minimal JSX changes — restyle via CSS

#### [MODIFY] [About.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/styles/About.css)
- Update colors to new token system
- Adjust typography weights/sizes

---

#### [MODIFY] [WhatIDo.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/WhatIDo.tsx)
- Update skill tags to include new items (e.g., TypeScript, Next.js, AI/ML)
- Keep the expandable card mechanic

#### [MODIFY] [WhatIDo.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/styles/WhatIDo.css)
- Replace dashed SVG borders with subtle glassmorphism borders
- Update corner decorations to use `--accent-gradient`
- Update tag pill styles with new glassmorphism
- **Fix CLS**: Refactor `min-height` hover animation → use `transform` + `overflow`

---

#### [MODIFY] [Career.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/Career.tsx)
- Minimal JSX changes — restyle via CSS

#### [MODIFY] [Career.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/styles/Career.css)
- Replace purple gradient on h2 with new `--accent-gradient`
- Update timeline line + dot glow to cyan/violet
- Update all hardcoded colors to tokens

---

#### [MODIFY] [Work.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/Work.tsx) — **MAJOR REWRITE**
- Remove horizontal scroll GSAP ScrollTrigger logic entirely
- Replace with a **Bento Grid layout** using CSS Grid
- Each project card: glassmorphism card with gradient hover border
- Add `IntersectionObserver`-based scroll reveal (lightweight, no GSAP)
- Extract project data to a new dedicated config file

#### [MODIFY] [Work.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/styles/Work.css) — **MAJOR REWRITE**
- Delete all horizontal scroll styles
- Implement bento grid CSS (`grid-template-columns`, `grid-template-rows`)
- Add glassmorphism card styles
- Add gradient border hover animation
- Add responsive breakpoints (3-col → 2-col → 1-col)

---

#### [MODIFY] [WorkImage.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/WorkImage.tsx)
- Add explicit `width`/`height` or `aspect-ratio` to images for CLS prevention
- Remove the fetch-video-on-hover logic (unused, causes unnecessary network requests)
- Simplify to clean image display with overlay

---

#### [NEW] [src/data/projects.ts](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/data/projects.ts)
- Centralized project data config file
- Array of project objects: `{ name, category, tools[], image, link, featured?, gridSpan? }`
- Single source of truth — future projects added here

#### [NEW] [src/data/siteConfig.ts](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/data/siteConfig.ts)
- Central config: name, email, social links, resume link
- Referenced by Navbar, Contact, SocialIcons, Landing
- One-file updates for personal info changes

---

#### [MODIFY] [Contact.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/Contact.tsx)
- Redesign as a clean footer section
- Import from `siteConfig.ts`

#### [MODIFY] [Contact.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/styles/Contact.css)
- Minimal footer styling with new tokens
- Add subtle top border with gradient

---

#### [MODIFY] [SocialIcons.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/SocialIcons.tsx)
- Import social links from `siteConfig.ts`
- Keep magnetic hover effect (it's a good differentiator)

#### [MODIFY] [SocialIcons.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/styles/SocialIcons.css)
- Update colors to new tokens

---

#### [MODIFY] [Cursor.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/Cursor.tsx)
- Update cursor styling to use new gradient

#### [MODIFY] [Cursor.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/styles/Cursor.css)
- Apply `--accent-gradient` to cursor dot/ring

---

#### [MODIFY] [Loading.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/Loading.tsx)
- Simplify: remove bouncing ball game, remove Marquee dependency
- Replace with clean minimal loader: centered "SK" logo + gradient progress bar + percentage

#### [MODIFY] [Loading.css](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/styles/Loading.css)
- Complete restyle for new minimal loader
- Gradient progress bar using `--accent-gradient`

---

#### [MODIFY] [initialFX.ts](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/utils/initialFX.ts)
- Update `backgroundColor` reference from `#0b080c` → `#09090b`
- Keep SplitText animations but update timing for new font metrics

#### [MODIFY] [GsapScroll.ts](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/utils/GsapScroll.ts)
- Update color references (screen light emissive)
- Keep 3D character scroll-linked animations

---

#### [MODIFY] [TechStack.tsx](file:///d:/Project%202026/My%20Portfolio%202026/Portfolio-Website/src/components/TechStack.tsx)
- No major changes — the 3D physics section is already well-optimized and unique
- Update emissive color to match new palette
- Update heading style

---

## 6. Execution Order

We'll work in phases, component by component:

| Phase | Scope | Files |
|-------|-------|-------|
| **1** | Design system + global styles | `index.html`, `index.css`, `App.css`, `siteConfig.ts`, `projects.ts` |
| **2** | Navbar + Landing hero | `Navbar.tsx/css`, `Landing.tsx/css`, `initialFX.ts` |
| **3** | About + WhatIDo | `About.tsx/css`, `WhatIDo.tsx/css` |
| **4** | Career section | `Career.tsx/css`, `GsapScroll.ts` |
| **5** | Projects bento grid (biggest change) | `Work.tsx/css`, `WorkImage.tsx` |
| **6** | Loading screen + Cursor | `Loading.tsx/css`, `Cursor.tsx/css` |
| **7** | Contact/footer + SocialIcons | `Contact.tsx/css`, `SocialIcons.tsx/css` |
| **8** | Polish + TechStack | `TechStack.tsx`, final tweaks |

---

## User Review Required

> [!IMPORTANT]
> **Color palette**: The cyan→violet gradient (`#06b6d4` → `#8b5cf6`) is a deliberate departure from the original purple. Does this resonate with your brand? If you prefer a different accent direction (e.g., emerald→blue for a more "data" feel, or amber→rose for warmth), say the word.

> [!IMPORTANT]
> **Typography**: Plus Jakarta Sans + Inter is the proposed pairing. The original uses Geist exclusively. Are you happy with this change, or do you prefer keeping Geist and just adding a display companion?

> [!IMPORTANT]
> **Projects bento grid**: This removes the horizontal scroll entirely. The bento grid is more modern and mobile-friendly, but if you strongly prefer horizontal scroll, we can keep it and just restyle it. What's your preference?

> [!WARNING]
> **Loading screen simplification**: The current loader has a bouncing ball game mini-app and a marquee. I propose replacing it with a clean minimal loader. This removes the `react-fast-marquee` dependency. Are you OK with removing the game/marquee, or do you want to keep them restyled?

## Open Questions

1. **Do you have actual project screenshots** to use in the bento grid? Currently all projects point to `/images/placeholder.webp`. If not, I can generate placeholder images that match the new design language.

2. **Do you want to add more projects?** The bento grid works best with 4-6 items. Currently you have 3. Should I add placeholder slots for future projects, or keep it at 3?

3. **Resume link** — the current Google Drive link in SocialIcons: should this go into `siteConfig.ts` as well for centralized management?

---

## Verification Plan

### Automated Tests
- `npm run build` — ensure zero TypeScript errors and successful production build
- Lighthouse audit (Performance, Accessibility, Best Practices, SEO) — target all 90+
- Manual CLS check: load page and verify no layout jumps via Chrome DevTools Performance tab

### Manual Verification
- Visual review of every section in Chrome DevTools at breakpoints: 375px, 768px, 1024px, 1440px, 1920px
- Scroll through full page to verify animation smoothness (60fps)
- Verify 3D character model still loads and animates correctly
- Verify all links (GitHub, LinkedIn, email, resume) work
- Test loading screen → main content transition
