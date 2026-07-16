# Portfolio Redesign — Design Spec

**Date:** 2026-07-16  
**Status:** Approved by user  
**Subject:** Shrikrushna Gaikwad — AI Full Stack Engineer portfolio  
**Repo:** `skrushna1704/portfolio`  
**Canonical URL:** `https://portfolio-shrikrushna.vercel.app`

---

## 0. AGENT MEMORY / DECISION LOCK (read this first)

> Keep this section updated when the user changes a decision. Do not reinvent choices mid-build.

### Process

| Decision | Value |
|----------|--------|
| Build approach | **1-stepped** — design-system-first greenfield |
| Delivery order | (1) Foundation → (2) Content pages → (3) Effects / 3D / playground |
| Reuse current UI? | **No** — complete redesign |
| Pages Router | **Wipe** — migrate to App Router |

### Product choices

| Decision | Value |
|----------|--------|
| IA | **Hybrid** — cinematic home + deep routes |
| Theme | **Dark only** |
| Testimonials | **Skip v1** (leave extension point) |
| Blog | **Medium showcase** (outbound links, not MDX republish) |
| Contact | **Form API** (Resend or Formspree) + show phone |
| GitHub Activity | **Static/mock** from `content/github.ts` (upgrade later if asked) |
| AI Playground | **3 mock demos** (no paid API keys) |
| Project live URLs | **Placeholders** until user provides |
| Project GitHub URLs | **Placeholders** until user provides |
| Experience dates | **Draft from resume** until user pastes corrected dates (choice 3C) |
| Profile media | **New headshot** (attached) + **SG logo** (attached) |
| Phone on site | **Yes** — `+91-8605653902` |
| Scope v1 | **Full hybrid** (all pages + home sections, no testimonials) |
| Stack intensity | **Full kit** — Framer + GSAP + R3F + Magic/Aceternity-*style* components |
| Lighthouse 95 | **Stretch goal** with lazy 3D + reduced-motion; degrade on mobile if needed |

### Brand (from logo)

- Monogram: stylized **SG** with `</>` accent
- Wordmark: **SHRIKRUSHNA** / **GAIKWAD**
- Tagline style: `< AI FULL STACK ENGINEER />` (monospace, cyan)
- Palette: true black background; gradient **cyan → blue → purple**; white primary text; cyan for code accents
- Logo asset (Cursor assets): `ChatGPT_Image_Jul_16__2026__12_54_09_PM-c93b2fdf-bfa6-40de-99ac-3b9c41de7e3c.png`
- Headshot asset (Cursor assets): `ChatGPT_Image_Jul_16__2026__01_15_16_PM-775be5b8-eaed-476c-a5ac-ebdf77053f27.png`
- Copy into repo at build time: `public/brand/logo.png`, `public/images/profile.jpg` (or optimized WebP)

### Identity & contact

- Name: **Shrikrushna Gaikwad**
- Title: **AI Full Stack Engineer** / Full Stack Developer | JavaScript | React.js | Node.js | AI Integration
- Location: Pune, Maharashtra, India
- Email: `skrushna1704@gmail.com`
- Phone: `+91-8605653902`
- LinkedIn: `https://www.linkedin.com/in/shrikrushna-gaikwad-aa95a4236/`
- GitHub: `https://github.com/skrushna1704`
- Medium: user publishes at Medium (profile posts listed in §4); management URL they shared: `https://medium.com/me/stories?tab=posts-published`
- Experience: **4+ years**

### Featured projects (must include)

1. **Devzy** — AI Code Validation & Governance (website placeholder)
2. **Azisly.ai** — AI-assisted career platform (website placeholder)
3. **LearnLoop** — Peer-to-peer skill exchange (draft live: `https://www.learnloop.world` until confirmed)
4. **DocByInk** — (details placeholder until user expands)

Each case study fields: Problem, Solution, Architecture, Tech Stack, Challenges, Outcome, Screenshots placeholder, Live demo, GitHub (where applicable).

### AI Playground demos (locked)

1. Prompt → structured JSON preview  
2. Multi-model router (GPT / Claude / OSS)  
3. Devzy-style 6-layer validation visualizer  

### Home section order (locked)

1. Hero  
2. Animated Stats  
3. About Timeline (teaser)  
4. Skills Matrix  
5. Featured Projects  
6. AI Playground  
7. GitHub Activity (static)  
8. Blog teaser (Medium)  
9. Contact teaser  
10. Footer  

**Explicitly excluded from v1:** Testimonials.

### Pending from user (do not block scaffold; use placeholders)

- [ ] Corrected experience date ranges  
- [ ] Live URLs: Devzy, Azisly, DocByInk (LearnLoop confirm)  
- [ ] GitHub repo URLs per project  
- [ ] Form provider API key (Resend/Formspree) in `.env` at deploy  
- [ ] Optional: upgrade GitHub Activity from static → live API  

### Tech stack (target)

Next.js 15 App Router · TypeScript (strict) · Tailwind CSS · shadcn/ui · Framer Motion · Three.js + React Three Fiber · GSAP · Lucide · Magic UI / Aceternity UI *patterns as owned components* · ESLint · Prettier

---

## 1. Goals

Build one of the strongest personal AI-engineer portfolios on the web: modern, elegant, minimal, polished — communicating senior capability to ship production AI products.

**Success criteria**

- Immediately reads as senior AI Full Stack Engineer (not generic template)
- Brand (SG logo) is hero-level, not nav-only
- Mobile-first, accessible, SEO-ready
- Production architecture: reusable primitives, content separated from UI
- Smooth 60fps motion where hardware allows; respectful reduced-motion path

---

## 2. Information architecture

### Routes

| Route | Purpose |
|-------|---------|
| `/` | Cinematic long-scroll home |
| `/about` | Full bio, education, collaboration, interests |
| `/experience` | Full career timeline |
| `/projects` | Project grid |
| `/projects/[slug]` | Case study |
| `/blog` | Medium showcase list |
| `/contact` | Form + contact channels |

### Navigation

Logo (SG) · About · Experience · Projects · Blog · Contact · primary CTA (“Let’s talk” / “Hire me”)

---

## 3. Visual design system

### Principles

- Dark, high-contrast, restrained aurora (not rainbow chaos)
- Glass surfaces with subtle borders; gradient used for emphasis (CTAs, logo, borders, progress)
- One job per section; hero budget respected (brand, one headline, one support line, CTA group, one dominant visual)
- Reference quality bar: Stripe / Linear / Vercel / Raycast — not generic purple SaaS kits

### Tokens (implement as CSS variables + Tailwind theme)

- `--background`: `#000000` / near-black elevations
- `--foreground`: white / muted zinc
- `--accent-cyan`, `--accent-blue`, `--accent-purple`
- `--gradient-brand`: cyan → blue → purple
- `--glass`: translucent surface + blur
- Fonts: premium sans (e.g. Geist) + monospace for engineer tagline / playground

### Component primitives

shadcn base + portfolio-specific:

- `Logo`, `Wordmark`
- `MagneticButton`, `GradientBorder`, `GlassCard`
- `SectionHeading`, `Spotlight`, `ScrollProgress`
- `CursorGlow` (desktop, optional)
- `StatCounter`, `Timeline`, `SkillsMatrix`
- `ProjectCard`, `CaseStudyBlock`
- `MediumPostCard`

---

## 4. Content model

All editable content lives under `src/content/` as typed modules:

- `site.ts` — name, title, URLs, phone, SEO defaults  
- `social.ts`  
- `stats.ts`  
- `skills.ts`  
- `experience.ts` — **dates draft until user corrects**  
- `projects.ts` — Devzy, Azisly, LearnLoop, DocByInk  
- `blog.ts` — Medium posts (curated)  
- `github.ts` — static activity / pinned repos mock  
- `about.ts` — summary, education, interests  

### Resume-derived draft (content source of truth until edits)

**Summary:** Full Stack Developer with 4+ years building scalable web apps, AI-powered systems, and developer tooling. React, Node.js, TypeScript, multi-model LLM orchestration, EVALS, vision-based flows, Beckn BAPs, GitHub webhooks, WebSockets/WebRTC, Chrome extensions, AWS.

**Skills (groups):** Frontend · Backend · AI/LLM · Database · Cloud/DevOps · Testing · Tools  

**Experience (draft — awaiting 3C correction):**

1. AI Full Stack Developer — Devzy.ai (Remote) — Apr 2025 – Present  
2. Full Stack Developer — Enterprise Minds, Inc (Pune) — Sep 2022 – Present *(overlap as on resume until user corrects)*  
3. Trainee Software Engineer — Enterprise Minds — Apr 2022 – Aug 2022  

**Education:** BE Information Technology — PRMITR / SGB Amravati University — CGPA 8.9  

**Collaboration:** Code reviews, pair programming, Agile/Scrum  
**Interests:** Singing, Cooking  

### Medium posts to feature (from user’s published list; add public URLs at implementation)

Priority order for home teaser (3) + full `/blog` list:

1. React Native for React Developers: A Practical Transition Guide (Dec 2025)  
2. MCP (Model Context Protocol) (Jun 2025)  
3. Access Token vs Refresh Token: A Beginner's Guide (Aug 2024)  
4. Essential Concepts for Every JS Developer (Feb 2024)  
5. Everything About Promises (Feb 2024)  
6. Enhancing Performance with Lazy Loading in React (Jan 2024)  
7. JavaScript Concept, You should Know (Feb 2023)  

Cards link out to Medium (“Read on Medium”).

### Project case study seeds (expand in `content/projects.ts`)

**Devzy** — AI-native code validation & governance for regulated industries (SOC2, HIPAA, PCI-DSS, GDPR). Conversation feedback loop, GitHub webhooks + Actions, EVALS, multi-model orchestration (50%+ accuracy, 33% cost savings), 6-layer validation (Architecture, Compliance, Security/OWASP-CWE, Performance, Quality, UX).

**Azisly.ai** — AI-assisted career platform: Chrome Extension MV3, LLM + vision form understanding, auth, profiles, resume generation, interview prep, company insights.

**LearnLoop** — P2P skill exchange: Socket.IO, WebRTC, JWT, Google OAuth, OpenAI, AWS Amplify + Elastic Beanstalk, 100+ reusable components.

**DocByInk** — Placeholder narrative until user provides; still ship card + case study shell.

---

## 5. Folder structure

```
src/
  app/                    # routes, layout, metadata, api/contact
  components/
    ui/                   # shadcn
    brand/
    layout/
    sections/             # home sections
    projects/
    playground/
    motion/
    three/                # lazy R3F
  content/
  lib/
  hooks/
public/
  brand/
  images/
docs/superpowers/specs/   # this document
```

---

## 6. Motion & performance strategy

| Layer | Use |
|-------|-----|
| Framer Motion | UI enter/exit, hover, section reveals |
| GSAP | Scroll-tied timelines where Framer is awkward |
| R3F | 1–2 scenes max; dynamic `import()`; pause when offscreen |
| Magic/Aceternity | Recreate as **owned** components — do not paste entire kits |

**Rules**

- `prefers-reduced-motion`: disable particles, heavy 3D, cursor glow  
- Mobile: prefer CSS/Framer; optionally disable R3F  
- Images: `next/image`, compressed WebP/AVIF  
- Fonts: `next/font`  
- No artificial full-page loader delay  

---

## 7. SEO & accessibility

- Per-route `metadata` + Open Graph + Twitter cards  
- JSON-LD: `Person`, `WebSite`  
- Canonical host: `portfolio-shrikrushna.vercel.app`  
- Semantic HTML, one primary `<main>`, labeled controls  
- Keyboard-accessible nav, playground, forms  
- Focus rings visible on dark UI  

---

## 8. Contact

- Fields: name, email, message (+ optional subject)  
- `POST /api/contact` → Resend or Formspree  
- Without env key: graceful error + mailto fallback  
- Also display: email, phone, LinkedIn, GitHub, resume PDF  

---

## 9. Build sequence (1-stepped)

### Step 1 — Foundation

- Remove Pages Router app shell  
- App Router + Tailwind + shadcn + ESLint/Prettier  
- Brand tokens, fonts, Logo, Navbar, Footer, providers  
- Base metadata / SEO utilities  
- Copy logo + headshot into `public/`

### Step 2 — Content

- All `content/*` modules from resume + Medium list  
- Home sections (structure + content; light motion OK)  
- About, Experience, Projects list + case study pages  
- Blog Medium showcase  
- Contact UI + API stub  

### Step 3 — Effects

- Aurora / spotlight / scroll progress / magnetic buttons  
- R3F profile or background scene  
- AI Playground interactions  
- GSAP polish passes  
- Perf pass (bundle, mobile degrade, Lighthouse)  

---

## 10. Non-goals (v1)

- Real LLM API calls in playground  
- Live GitHub API contribution graph  
- Testimonials  
- In-site MDX blog republishing Medium posts  
- Light theme  

---

## 11. Open items

1. User-corrected experience dates  
2. Final project live + GitHub URLs  
3. DocByInk description depth  
4. Medium public profile base URL + per-post slugs (resolve at implement)  
5. Choose Resend vs Formspree at deploy time  

---

## Approval

- Design sections §1–§6 approved by user (2026-07-16)  
- Delivery mode: **1-stepped**  
- This document is the source of truth for implementation planning
