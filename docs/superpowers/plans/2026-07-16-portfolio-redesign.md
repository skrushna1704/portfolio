# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Greenfield redesign of Shrikrushna Gaikwad’s portfolio into a dark, hybrid App Router site (cinematic home + deep pages) that signals senior AI Full Stack Engineer quality.

**Architecture:** Wipe Pages Router; build Next.js 15 App Router with content modules in `src/content/*`, shadcn + brand primitives, Server Components by default, client islands for motion/3D/playground. Deliver in three steps: Foundation → Content → Effects.

**Tech Stack:** Next.js 15 App Router, TypeScript strict, Tailwind CSS, shadcn/ui, Framer Motion, GSAP, Three.js + R3F, Lucide, ESLint, Prettier. Magic/Aceternity as owned patterns only.

**Spec:** `docs/superpowers/specs/2026-07-16-portfolio-redesign-design.md` (§0 AGENT MEMORY is authoritative)

## Global Constraints

- Dark theme only; no light mode
- Do not reuse current Pages Router UI
- No testimonials in v1
- Blog = Medium outbound showcase only
- Project/GitHub URLs may be placeholders
- Contact form via API route (Resend/Formspree) with mailto fallback
- GitHub Activity = static mock from content
- AI Playground = 3 local mocks, no paid LLM keys
- Canonical: `https://portfolio-shrikrushna.vercel.app`
- Phone visible: `+91-8605653902`
- Commits only when user explicitly requests
- Prefer feature branch `feat/portfolio-redesign`

---

## File map (target)

```
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    about/page.tsx
    experience/page.tsx
    projects/page.tsx
    projects/[slug]/page.tsx
    blog/page.tsx
    contact/page.tsx
    api/contact/route.ts
    robots.ts
    sitemap.ts
  components/
    ui/                 # shadcn
    brand/logo.tsx
    layout/navbar.tsx, footer.tsx, providers.tsx
    sections/*.tsx      # home sections
    projects/*.tsx
    playground/*.tsx
    motion/*.tsx
    three/*.tsx
  content/*.ts
  lib/utils.ts, seo.ts, constants.ts
  hooks/*.ts
public/brand/logo.png
public/images/profile.webp (or png)
```

---

### Task 1: Feature branch + greenfield App Router scaffold

**Files:**
- Delete: `src/pages/**`, old `src/components/**`, `src/context/**`, `src/styles/**` (after scaffold)
- Create/replace: App Router entrypoints, configs
- Keep: `public/doc/Resume.pdf`, useful images until replaced; README update later

**Interfaces:**
- Produces: working `npm run dev` on App Router with empty shell layout

- [ ] **Step 1:** Create branch `feat/portfolio-redesign`
- [ ] **Step 2:** Install/upgrade deps: next@15, react@19, tailwind, framer-motion, gsap, three, @react-three/fiber, @react-three/drei, lucide-react, class-variance-authority, clsx, tailwind-merge, @radix-ui primitives as needed by shadcn, eslint, prettier
- [ ] **Step 3:** Initialize App Router (`src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`) with dark body
- [ ] **Step 4:** Remove Pages Router files that conflict
- [ ] **Step 5:** Verify `npm run build` succeeds (minimal page)

---

### Task 2: Design tokens + Tailwind + fonts + utils

**Files:**
- Create: `src/app/globals.css`, `tailwind.config.ts`, `src/lib/utils.ts`, `src/lib/constants.ts`
- Modify: `src/app/layout.tsx` (next/font)

**Interfaces:**
- Produces: CSS variables `--background`, `--foreground`, `--accent-cyan`, `--accent-blue`, `--accent-purple`, `--gradient-brand`, glass utilities; `cn()` helper; `SITE` constants

- [ ] **Step 1:** Define brand CSS variables matching logo cyan→purple on black
- [ ] **Step 2:** Wire Tailwind theme extensions
- [ ] **Step 3:** Load Geist (or Geist via `next/font/google` Inter substitute if Geist unavailable) + JetBrains Mono / Geist Mono for tagline
- [ ] **Step 4:** Verify dark page renders with correct fonts

---

### Task 3: Brand assets + Logo + site content shell

**Files:**
- Create: `public/brand/logo.png`, `public/images/profile.png` (copy from Cursor assets)
- Create: `src/components/brand/logo.tsx`, `src/content/site.ts`, `src/content/social.ts`

**Interfaces:**
- `SITE`: `{ name, title, tagline, location, email, phone, url, description }`
- `SOCIAL`: `{ github, linkedin, medium, resume }`
- `<Logo variant="mark" | "wordmark" />`

- [ ] **Step 1:** Copy logo + headshot into `public/`
- [ ] **Step 2:** Write `site.ts` / `social.ts` from spec §0
- [ ] **Step 3:** Implement Logo component using brand image + accessible alt text
- [ ] **Step 4:** Smoke-test logo on home

---

### Task 4: shadcn primitives + layout chrome

**Files:**
- Create: `src/components/ui/button.tsx`, `input.tsx`, `textarea.tsx`, `card.tsx`, `badge.tsx`, `separator.tsx` (minimal set)
- Create: `src/components/layout/navbar.tsx`, `footer.tsx`, `providers.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Navbar links: About, Experience, Projects, Blog, Contact + CTA
- Footer: copyright, social, resume
- Providers: reduced-motion aware wrapper (Framer `MotionConfig`)

- [ ] **Step 1:** Add `cn`-based Button and form controls
- [ ] **Step 2:** Build sticky glass Navbar with mobile menu
- [ ] **Step 3:** Build Footer
- [ ] **Step 4:** Wire into root layout; verify responsive nav

---

### Task 5: SEO utilities + robots/sitemap

**Files:**
- Create: `src/lib/seo.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`
- Modify: `src/app/layout.tsx` metadata

**Interfaces:**
- `createMetadata({ title, description, path })` → Next `Metadata`
- JSON-LD Person helpers used on home/about

- [ ] **Step 1:** Implement metadata helper with canonical base URL
- [ ] **Step 2:** robots + sitemap for all routes
- [ ] **Step 3:** Verify metadata in build output / view-source mentally via code review

---

### Task 6: Content modules

**Files:**
- Create: `src/content/stats.ts`, `skills.ts`, `experience.ts`, `projects.ts`, `blog.ts`, `github.ts`, `about.ts`

**Interfaces:**
- `Project`: `{ slug, name, tagline, problem, solution, architecture, tech, challenges, outcome, liveUrl?, githubUrl?, featured }`
- `ExperienceRole`: `{ company, title, location, start, end, bullets[], projects? }`
- `MediumPost`: `{ title, url, publishedAt, readMinutes, tags[] }`
- Slugs: `devzy`, `azisly`, `learnloop`, `docbyink`

- [ ] **Step 1:** Populate all content from spec/resume with placeholders for missing URLs
- [ ] **Step 2:** Export typed getters `getProject(slug)`, `getAllProjects()`
- [ ] **Step 3:** Typecheck `npx tsc --noEmit`

---

### Task 7: Home page sections (structure + content)

**Files:**
- Create: `src/components/sections/hero.tsx`, `stats.tsx`, `about-teaser.tsx`, `skills-matrix.tsx`, `featured-projects.tsx`, `ai-playground.tsx`, `github-activity.tsx`, `blog-teaser.tsx`, `contact-teaser.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Each section is a Server Component wrapping client islands where needed
- Home order per spec §0

- [ ] **Step 1:** Build Hero (brand-first, headline, CTAs, headshot/logo)
- [ ] **Step 2:** Stats, About teaser, Skills matrix
- [ ] **Step 3:** Featured projects grid linking to `/projects/[slug]`
- [ ] **Step 4:** Playground shell (static UI first; wire interactions in Task 11)
- [ ] **Step 5:** GitHub static, Blog teaser, Contact teaser
- [ ] **Step 6:** Compose on `page.tsx`; verify mobile layout

---

### Task 8: Deep pages

**Files:**
- Create: `src/app/about/page.tsx`, `experience/page.tsx`, `projects/page.tsx`, `projects/[slug]/page.tsx`, `blog/page.tsx`, `contact/page.tsx`
- Create: `src/components/projects/project-card.tsx`, `case-study.tsx`
- Create: `src/components/contact/contact-form.tsx`, `src/app/api/contact/route.ts`

**Interfaces:**
- Case study renders all required fields + placeholder screenshot panel + Live/GitHub buttons (disabled or “Coming soon” if null)
- Contact API: validate body; if `RESEND_API_KEY` or `FORMSPREE_URL` missing → return 503 with message; client falls back to mailto

- [ ] **Step 1:** About + Experience pages
- [ ] **Step 2:** Projects index + dynamic case study
- [ ] **Step 3:** Blog Medium cards
- [ ] **Step 4:** Contact form + API route
- [ ] **Step 5:** `npm run build` green

---

### Task 9: Motion primitives (Effects step start)

**Files:**
- Create: `src/components/motion/scroll-progress.tsx`, `spotlight.tsx`, `reveal.tsx`, `magnetic-button.tsx`, `aurora-background.tsx`
- Modify: layout / hero to consume them

**Interfaces:**
- All respect `prefers-reduced-motion`
- ScrollProgress fixed top gradient bar

- [ ] **Step 1:** Scroll progress + section reveal
- [ ] **Step 2:** Aurora background + mouse spotlight (desktop)
- [ ] **Step 3:** Magnetic buttons on primary CTAs
- [ ] **Step 4:** Manual check 60fps feel on home

---

### Task 10: Three.js islands

**Files:**
- Create: `src/components/three/profile-card-scene.tsx`, `lazy-three.tsx`
- Modify: Hero or About to mount lazy scene

**Interfaces:**
- Dynamic import with `ssr: false`
- Disabled below `md` breakpoint or when reduced-motion

- [ ] **Step 1:** Minimal R3F scene (floating card / gradient mesh)
- [ ] **Step 2:** Lazy load from Hero
- [ ] **Step 3:** Confirm mobile skips heavy scene

---

### Task 11: AI Playground interactions

**Files:**
- Create: `src/components/playground/structured-output-demo.tsx`, `model-router-demo.tsx`, `validation-layers-demo.tsx`
- Modify: `src/components/sections/ai-playground.tsx`

**Interfaces:**
- Local mock state only; no network calls
- Tabbed or stacked demos with clear labels

- [ ] **Step 1:** Structured JSON demo
- [ ] **Step 2:** Multi-model router demo
- [ ] **Step 3:** 6-layer validation visualizer
- [ ] **Step 4:** Keyboard accessible tabs/controls

---

### Task 12: GSAP polish + perf pass

**Files:**
- Modify: selected sections for scroll timelines
- Modify: `next.config.ts` for images if needed
- Update: `README.md`

**Interfaces:**
- GSAP only where Framer is insufficient; kill on reduced-motion

- [ ] **Step 1:** One scroll timeline (e.g. skills or projects)
- [ ] **Step 2:** Image optimization / compress profile
- [ ] **Step 3:** `npm run build` + `npm run lint`
- [ ] **Step 4:** Update README for App Router / scripts / env vars
- [ ] **Step 5:** Checkpoint with user before commit/PR

---

## Spec coverage checklist

| Spec requirement | Task |
|------------------|------|
| Hybrid IA + routes | 7, 8 |
| Dark brand tokens + logo | 2, 3 |
| Home section order | 7 |
| Projects case study fields | 6, 8 |
| Medium blog | 6, 8 |
| Contact API | 8 |
| Static GitHub | 6, 7 |
| AI Playground x3 | 11 |
| No testimonials | — (omitted) |
| R3F + motion kit | 9, 10, 12 |
| SEO metadata | 5 |
| 1-stepped delivery | Tasks 1–5 foundation, 6–8 content, 9–12 effects |

## Execution note

User requested implementation immediately after plan. Execute inline with checkpoints after Task 5 (foundation), Task 8 (content), and Task 12 (effects). Do not commit unless user asks.
