# NextVibe — Agency Website Production Plan

> **NextVibe** — Web development agency based in Egypt. Clients in Gulf countries & Middle East. Website serves as a **portfolio** + **service request** platform.

---

## Company Facts

| Field | Value |
|-------|-------|
| Agency Name | NextVibe |
| Contact Email | next1vibe@gmail.com |
| Phone | +20 10 312 87094 |
| Based In | Egypt |
| Target Clients | Gulf & Middle East, worldwide |
| Website Role | Portfolio + Service Requests |
| Languages | Bilingual — **Arabic (default)** + English (toggle) |
| Logos | Keep both current logo variants (for now) |

---

## Table of Contents

1. [Current State Summary](#1-current-state-summary)
2. [Tech Stack](#2-tech-stack)
3. [Content to Replace — Hardcoded Data](#3-content-to-replace--hardcoded-data)
4. [New Features to Build](#4-new-features-to-build)
5. [API Endpoints Needed](#5-api-endpoints-needed)
6. [Database Schema](#6-database-schema)
7. [New Pages / Routes](#7-new-pages--routes)
8. [Design System — Keep As-Is](#8-design-system--keep-as-is)
9. [Bilingual — Arabic Default + English](#9-bilingual-arabic-default--english)
10. [Content Placeholders — Fill With Real Info](#10-content-placeholders--fill-with-real-info)
11. [SEO & Meta](#11-seo--meta)
12. [Deployment Checklist](#12-deployment-checklist)
13. [File-by-File Change Map](#13-file-by-file-change-map)

---

## 1. Current State Summary

- **Single-page landing** at `/` with 12 sections (Hero → Footer)
- **All data is hardcoded** — no API calls, no database, no CMS
- **API server scaffolded** but only has `GET /healthz`
- **DB schema is empty** — just template comments
- **Monorepo** structure is ready for full-stack development
- **Design system** is polished — dark/light themes, Framer Motion, shadcn/ui, Tailwind v4

---

## 2. Tech Stack

| Layer | Technology |
|-------|-----------|
| Monorepo | pnpm workspaces |
| Frontend | React 18, Vite, Tailwind CSS v4, Framer Motion |
| UI Components | shadcn/ui (Radix UI primitives) |
| Routing | wouter (lightweight) |
| State/Server | TanStack React Query |
| API Framework | Express 5 |
| Validation | Zod (v4), drizzle-zod |
| Database | PostgreSQL + Drizzle ORM |
| API Codegen | Orval (OpenAPI 3.1 → React Query hooks + Zod schemas) |
| Build | esbuild (API), Vite (frontend) |
| Runtime | Node.js 24 |

---

## 3. Content to Replace — Hardcoded Data

Every section below has hardcoded strings/images that need your real data.

### 3.1 Hero (`artifacts/algoriza-clone/src/components/sections/Hero.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| Typewriter specializations | `Custom Software`, `Offshoring Services`, `Technical Consultations`, `Cyber Security` | Your actual service offerings |
| Body paragraph 1 | Generic Algoriza description | Your agency description |
| Body paragraph 2 | "Our name, a combination of algorithm and riza..." | Your brand story |
| LinkedIn URL | `https://www.linkedin.com/company/algoriza` | Your LinkedIn |
| Facebook URL | `https://www.facebook.com/algoriza` | Your Facebook or remove |

### 3.2 Mission (`artifacts/algoriza-clone/src/components/sections/Mission.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| Heading | "Our team of skilled engineers..." | Your value proposition |
| CTA text | "Create something with us that matters" | Your CTA |
| Philosophy text | "Our philosophy is creating the products..." | Your philosophy |

### 3.3 Works/Portfolio (`artifacts/algoriza-clone/src/components/sections/Works.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| Year range | `2011-2023` | Your active years |
| Projects (3 items) | AABAR, AABAR v2, Iktshaf | Your actual portfolio projects |
| Project images | algoriza.com URLs | Your project screenshots |
| Project tags | Case Study, Development, Identity | Your categorization |
| "See all works" link | `#` | Link to portfolio page |

### 3.4 About (`artifacts/algoriza-clone/src/components/sections/About.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| Years count | `11` | Your years of experience |
| Growth percentage | `80%` | Your actual metric |
| Description text | Generic expertise text | Your team description |

### 3.5 Services (`artifacts/algoriza-clone/src/components/sections/Services.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| 4 service cards | Custom Software, Offshoring, Consultations, Cyber Security | Your services |
| Service images | algoriza.com URLs | Your service images |
| Service labels | Development, Collaboration, Innovation, Experience | Your labels |
| Service descriptions | Generic descriptions | Your service details |

### 3.6 Culture (`artifacts/algoriza-clone/src/components/sections/Culture.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| Heading | "We elevate brands by creating strategic software..." | Your culture statement |
| Sub-text | "Crafting an environmental that inspires..." | Your team culture |

### 3.7 Timeline (`artifacts/algoriza-clone/src/components/sections/Timeline.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| 6 milestones | 2011 Cairo → 2023 160+ members | Your company milestones |
| Year labels | History, Experience, New Chapter, Growth Journey | Your milestone names |

### 3.8 Clients (`artifacts/algoriza-clone/src/components/sections/Clients.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| 16 client logos | Umrahway, AZM, Giza Systems, etc. | Your client logos (SVG/PNG) |
| Logo images | algoriza.com/wp-content URLs | Your own hosted logos |

### 3.9 Stats (`artifacts/algoriza-clone/src/components/sections/Stats.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| Stat 1 | `+11` Years driving growth | Your stat |
| Stat 2 | `+160` Heroes building the future | Your stat |

### 3.10 Testimonials (`artifacts/algoriza-clone/src/components/sections/Testimonials.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| 2 testimonials | Saeed (Tech Process), Dr. Kother (Nursing Syndicate) | Your client testimonials |
| Names, roles, quotes | Hardcoded | Real quotes from your clients |

### 3.11 Blog (`artifacts/algoriza-clone/src/components/sections/Blog.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| 3 blog posts | Offshore MENA, Custom Software, Cyber Security | Your blog posts |
| Post images | algoriza.com URLs | Your blog images |
| Categories | Insights, Technology, Security | Your categories |

### 3.12 Contact (`artifacts/algoriza-clone/src/components/sections/Contact.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| Heading | "Ready to work together?" | Your CTA heading |
| CTA button | "Contact us" → `#contact` | Link to request form or real contact |

### 3.13 Navbar (`artifacts/algoriza-clone/src/components/layout/Navbar.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| Logo image | algoriza.com white SVG | Your logo |
| Nav links | Home, About, Works, Services, Blog | Your nav structure |
| Contact CTA | "Contact us" | Your CTA text |

### 3.14 Footer (`artifacts/algoriza-clone/src/components/layout/Footer.tsx`)

| Field | Current Value | Replace With |
|-------|--------------|-------------|
| Logo | algoriza.com SVG | Your logo |
| Description | "We're a software company..." | Your description |
| Social links | LinkedIn, Facebook, Twitter, Instagram (algoriza URLs) | Your social links |
| Address | Cairo, Egypt | Your address |
| Email | hello@algoriza.com | Your email |
| Phone | +20 100 000 0000 | Your phone |

---

## 4. New Features to Build

### 4.1 Service Request Form (Priority: HIGH)

A form where visitors can request web development services.

**Fields:**
- Full name (text, required)
- Email (email, required)
- Phone (tel, optional)
- Company name (text, optional)
- Service type (select: Web Development, Mobile App, UI/UX Design, Custom Software, Consultation, Other)
- Project budget (select: Under $5k, $5k-$15k, $15k-$30k, $30k-$50k, $50k+)
- Project timeline (select: ASAP, 1-2 months, 3-6 months, 6+ months)
- Project description (textarea, required)
- How did you hear about us? (select: Google, Social Media, Referral, Other)

**Behavior:**
- Submit sends POST to `/api/service-requests`
- Show success toast on completion
- Optionally send confirmation email
- Store in DB for admin review

### 4.2 Portfolio Detail Pages

Individual project pages at `/portfolio/:slug` showing:
- Hero image
- Project overview
- Challenge / Solution / Result
- Tech stack used
- Live link (if applicable)
- Related projects

### 4.3 Blog System (Optional — Phase 2)

- Blog listing at `/blog`
- Individual post pages at `/blog/:slug`
- Markdown-based or headless CMS

### 4.4 Admin Dashboard (Optional — Phase 2)

- View submitted service requests
- Manage portfolio items
- Manage blog posts

---

## 5. API Endpoints Needed

### 5.1 Service Requests

```
POST   /api/service-requests          — Submit a new service request
GET    /api/service-requests          — List all requests (admin)
GET    /api/service-requests/:id      — Get single request (admin)
PATCH  /api/service-requests/:id      — Update status (admin)
DELETE /api/service-requests/:id      — Delete request (admin)
```

**POST body (Zod schema):**
```typescript
{
  fullName: string          // min 2 chars
  email: string             // valid email
  phone?: string            // optional
  companyName?: string      // optional
  serviceType: "web-development" | "mobile-app" | "ui-ux-design" | "custom-software" | "consultation" | "other"
  budget: "under-5k" | "5k-15k" | "15k-30k" | "30k-50k" | "50k-plus"
  timeline: "asap" | "1-2-months" | "3-6-months" | "6-plus-months"
  description: string       // min 10 chars
  referralSource: "google" | "social-media" | "referral" | "other"
}
```

**Response:**
```typescript
{
  id: number
  fullName: string
  email: string
  serviceType: string
  status: "pending" | "reviewed" | "contacted" | "closed"
  createdAt: string (ISO date)
}
```

### 5.2 Portfolio (Optional — if dynamic)

```
GET    /api/portfolio                  — List all projects
GET    /api/portfolio/:slug            — Get single project
POST   /api/portfolio                  — Create project (admin)
PATCH  /api/portfolio/:id              — Update project (admin)
DELETE /api/portfolio/:id              — Delete project (admin)
```

### 5.3 Health (Already exists)

```
GET    /api/healthz                    — Returns { status: "ok" }
```

---

## 6. Database Schema

### 6.1 Service Requests Table

```sql
CREATE TABLE service_requests (
  id              SERIAL PRIMARY KEY,
  full_name       TEXT NOT NULL,
  email           TEXT NOT NULL,
  phone           TEXT,
  company_name    TEXT,
  service_type    TEXT NOT NULL,
  budget          TEXT NOT NULL,
  timeline        TEXT NOT NULL,
  description     TEXT NOT NULL,
  referral_source TEXT,
  status          TEXT NOT NULL DEFAULT 'pending',
  created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMP NOT NULL DEFAULT NOW()
);
```

**Drizzle schema file:** `lib/db/src/schema/service-requests.ts`

```typescript
import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";

export const serviceRequests = pgTable("service_requests", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  companyName: text("company_name"),
  serviceType: text("service_type").notNull(),
  budget: text("budget").notNull(),
  timeline: text("timeline").notNull(),
  description: text("description").notNull(),
  referralSource: text("referral_source"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertServiceRequestSchema = createInsertSchema(serviceRequests);
export type InsertServiceRequest = typeof serviceRequests.$inferInsert;
export type ServiceRequest = typeof serviceRequests.$inferSelect;
```

### 6.2 Portfolio Table (Optional — Phase 2)

```sql
CREATE TABLE portfolio (
  id              SERIAL PRIMARY KEY,
  title           TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  description     TEXT,
  challenge       TEXT,
  solution        TEXT,
  result          TEXT,
  tech_stack      TEXT[],           -- array of technologies
  image_url       TEXT,
  live_url        TEXT,
  category        TEXT,
  sort_order      INTEGER DEFAULT 0,
  created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMP NOT NULL DEFAULT NOW()
);
```

---

## 7. New Pages / Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Existing landing page (update content) |
| `/request` | ServiceRequest | New service request form page |
| `/portfolio/:slug` | ProjectDetail | Individual project page (Phase 2) |
| `/blog` | BlogListing | Blog listing page (Phase 2) |
| `/blog/:slug` | BlogPost | Individual blog post (Phase 2) |
| `*` | NotFound | Existing 404 page |

**Router changes in `App.tsx`:**
```tsx
<Switch>
  <Route path="/" component={Home} />
  <Route path="/request" component={ServiceRequest} />
  <Route path="/portfolio/:slug" component={ProjectDetail} />
  <Route path="/blog" component={BlogListing} />
  <Route path="/blog/:slug" component={BlogPost} />
  <Route component={NotFound} />
</Switch>
```

---

## 8. Design System — Keep As-Is

Do NOT change these. The current design is production-quality.

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#DC2828` (red) | CTAs, accents, active states |
| Secondary | `#F24B26` (orange-red) | Hover states, gradients |
| Background (dark) | `#161519` | Main dark background |
| Background (light) | `#FFFFFF` | Main light background |
| Display font | DM Sans (100-1000) | All headings |
| Body font | Inter (400/500/600) | All body text |
| Border radius | 8px base | All components |
| Animations | Framer Motion | Scroll-triggered reveals |
| Marquee | CSS 30s infinite | Client logos |

**Theme toggle** works via `.dark` class on `<html>`, stored in `localStorage`.

---

## 9. Bilingual (Arabic Default + English)

**Arabic is the default language.**

### Implementation Approach

We use lightweight i18n with React Context (no heavy library needed for a single-page site).

```
artifacts/algoriza-clone/src/
├── lib/
│   ├── i18n/
│   │   ├── LanguageProvider.tsx   // context + hook
│   │   ├── useLanguage.ts         // useLanguage() hook
│   │   ├── translations.ts        // en + ar dictionaries
│   │   └── language.ts            // type + helpers
│   └── ...
```

**Translation dictionary pattern:**
```typescript
export const translations = {
  en: {
    "hero.title": "We're a software company specializes in",
    "hero.cta": "Create something with us that matters",
    "services.title": "Our Services",
    "services.customSoftware": "Custom Software Development",
    // ... all strings
  },
  ar: {
    "hero.title": "شركة برمجيات متخصصة في",
    "hero.cta": "أنشئ شيئاً مهماً معنا",
    "services.title": "خدماتنا",
    "services.customSoftware": "تطوير برمجيات مخصصة",
    // ... all Arabic translations
  },
};
```

**Usage in components:**
```typescript
const { t, lang, setLang, dir } = useLanguage();
// t("hero.title") returns the string in current language
// dir is "rtl" or "ltr"
```

### RTL Support (Critical)

Arabic is right-to-left. Handle this globally:

- Set `<html dir="rtl" lang="ar">` when Arabic is active
- Set `<html dir="ltr" lang="en">` for English
- Tailwind v4 supports RTL utilities — layout should mirror automatically
- Use logical properties instead of physical (`ps-4` / `pe-4` instead of `pl-4` / `pr-4`, `ms-auto` instead of `ml-auto`)
- Framer Motion may need direction-aware X transforms (reverse translateX for RTL)

### Language Toggle UI

- Add a **language switch** (AR/EN) in the Navbar, near the theme toggle
- Persist choice in `localStorage` (key: `nextvibe-language`, default `ar`)
- Default to Arabic on first visit

| File | Change |
|------|--------|
| `lib/i18n/LanguageProvider.tsx` | Context + state + localStorage |
| `lib/i18n/translations.ts` | All strings in en + ar |
| `src/index.css` | RTL logical properties, font for Arabic (e.g. Cairo/Tajawal) |
| `Navbar.tsx` | Add AR/EN toggle, use translations |
| `Footer.tsx` | Use translations |
| Every section component | Replace hardcoded strings with `t("...")` |
| `index.html` | Default `dir="rtl" lang="ar"` |

### Arabic Font

Add an Arabic-friendly font (e.g. **Cairo**, **Tajawal**, or **Almarai**) alongside DM Sans/Inter. Load via Google Fonts and apply when `lang === "ar"`.

### Content Must Be Translated

Every hardcoded string needs Arabic + English:
- Hero headline/typewriter (Arabic: تطوير برمجيات مخصصة، تطبيقات ويب، مواقع شركات، مراجعة كود بالذكاء الاصطناعي)
- All section headings & body
- All service titles/descriptions
- All portfolio projects
- All testimonials
- All blog posts
- Navbar links & Footer text
- Contact info labels
- The entire service request form (Step 5)

> **Note:** Keep EN translations too — bilingual means both, even though AR is default.

---

## 10. Content Placeholders — Fill With Real Info

### Brand Info
```
Agency Name:        NextVibe
Tagline:            [YOUR TAGLINE]
Brand Story:        [YOUR ORIGIN STORY]
Philosophy:         [YOUR PHILOSOPHY]
Year Founded:       [YEAR]
Location:           [CITY, COUNTRY — Egypt]
```

### Contact Info
```
Email:              next1vibe@gmail.com
Phone:              +20 10 312 87094
Address:            [YOUR FULL ADDRESS]
LinkedIn:           [YOUR LINKEDIN URL]
Facebook:           [YOUR FACEBOOK URL]
Twitter/X:          [YOUR TWITTER URL]
Instagram:          [YOUR INSTAGRAM URL]
```

### Services — NextVibe (update descriptions)

Core service offerings (**set of 4 cards**; pick 4 to display):

```
Service 1:
  Label:            [CATEGORY LABEL]
  Title:            Custom Software Development
  Description:      Tailored software built around your exact business needs.
  Image:            [YOUR IMAGE]

Service 2:
  Label:            [CATEGORY LABEL]
  Title:            Web Applications
  Description:      Fast, scalable web apps for your users and operations.
  Image:            [YOUR IMAGE]

Service 3:
  Label:            [CATEGORY LABEL]
  Title:            Company Websites
  Description:      Modern, high-converting websites that represent your brand.
  Image:            [YOUR IMAGE]

Service 4:
  Label:            [CATEGORY LABEL]
  Title:            Code Review & AI Assistance
  Description:      Senior review and AI-accelerated development to keep code clean.
  Image:            [YOUR IMAGE]
```

> **Note:** "etc." — add more services here as cards or list them in the request form options (`serviceType` in Section 5.1).

### Portfolio Projects (update all 3 cards, add more later)
```
Project 1:
  Title:            [PROJECT NAME]
  Description:      [1-2 sentence summary]
  Tags:             [TAG 1, TAG 2, TAG 3]
  Image:            [YOUR SCREENSHOT]
  Link:             [CASE STUDY URL]

Project 2:
  Title:            [PROJECT NAME]
  Description:      [1-2 sentence summary]
  Tags:             [TAG 1, TAG 2]
  Image:            [YOUR SCREENSHOT]
  Link:             [CASE STUDY URL]

Project 3:
  Title:            [PROJECT NAME]
  Description:      [1-2 sentence summary]
  Tags:             [TAG 1, TAG 2]
  Image:            [YOUR SCREENSHOT]
  Link:             [CASE STUDY URL]
```

### Timeline Milestones (update all 6)
```
Milestone 1:
  Year:             [YEAR]
  Title:            [MILESTONE NAME]
  Description:      [1 sentence]

Milestone 2:
  Year:             [YEAR]
  Title:            [MILESTONE NAME]
  Description:      [1 sentence]

... (repeat for all 6)
```

### Client Logos (update all 16 slots)
```
Logo 1:             [CLIENT NAME] — [LOGO SVG/PNG FILE]
Logo 2:             [CLIENT NAME] — [LOGO SVG/PNG FILE]
... (repeat for all 16, or reduce count)
```

### Testimonials (update both)
```
Testimonial 1:
  Quote:            [CLIENT QUOTE]
  Name:             [CLIENT NAME]
  Role:             [CLIENT ROLE]
  Company:          [COMPANY NAME]

Testimonial 2:
  Quote:            [CLIENT QUOTE]
  Name:             [CLIENT NAME]
  Role:             [CLIENT ROLE]
  Company:          [COMPANY NAME]
```

### Stats
```
Stat 1:             [NUMBER] — [LABEL]
Stat 2:             [NUMBER] — [LABEL]
```

### Blog Posts (update all 3)
```
Post 1:
  Title:            [POST TITLE]
  Category:         [CATEGORY]
  Date:             [DATE]
  Read time:        [X min read]
  Image:            [POST IMAGE]

Post 2:
  Title:            [POST TITLE]
  Category:         [CATEGORY]
  Date:             [DATE]
  Read time:        [X min read]
  Image:            [POST IMAGE]

Post 3:
  Title:            [POST TITLE]
  Category:         [CATEGORY]
  Date:             [DATE]
  Read time:        [X min read]
  Image:            [POST IMAGE]
```

---

## 11. SEO & Meta

### Update `index.html`

```html
<title>[YOUR AGENCY NAME] — Web Development Agency in Egypt</title>
<meta name="description" content="[YOUR AGENCY NAME] is a web development agency based in Egypt, delivering custom software, web apps, and digital solutions to clients across the Gulf and Middle East." />
<meta property="og:title" content="[YOUR AGENCY NAME]" />
<meta property="og:description" content="Web development agency based in Egypt. Serving clients worldwide." />
<meta property="og:image" path="[YOUR OG IMAGE URL]" />
<meta property="og:type" content="website" />
<link rel="icon" href="[YOUR FAVICON]" />
```

### Update OpenAPI spec title

In `lib/api-spec/openapi.yaml`:
```yaml
info:
  title: "[YOUR AGENCY NAME] API"
```

---

## 12. Deployment Checklist

### Phase 1 — Content Update (No new features)
- [ ] Replace all hardcoded content in section components (Section 9)
- [ ] Update logo in Navbar and Footer
- [ ] Update social media links
- [ ] Update contact info in Footer
- [ ] Replace client logos with real ones
- [ ] Replace project images with real screenshots
- [ ] Update `index.html` meta tags (Section 10)
- [ ] Test dark/light mode toggle
- [ ] Test all anchor links work
- [ ] Test responsive design (mobile/tablet/desktop)
- [ ] Verify no broken image URLs

### Phase 2 — Service Request Feature
- [ ] Create `service_requests` DB table (Section 6.1)
- [ ] Add Drizzle schema file `lib/db/src/schema/service-requests.ts`
- [ ] Push schema: `pnpm --filter @workspace/db run push`
- [ ] Add Zod validation schemas to `lib/api-zod`
- [ ] Create API route `POST /api/service-requests` in `artifacts/api-server/src/routes/`
- [ ] Create API route `GET /api/service-requests` (admin)
- [ ] Update OpenAPI spec with new endpoints
- [ ] Run codegen: `pnpm --filter @workspace/api-spec run codegen`
- [ ] Build frontend form page at `/request`
- [ ] Add route to `App.tsx`
- [ ] Link "Contact us" CTA buttons to `/request`
- [ ] Add navigation link for "Request Service" in Navbar
- [ ] Test form submission end-to-end
- [ ] Add rate limiting to API

### Phase 3 — Portfolio Pages (Optional)
- [ ] Create `portfolio` DB table (Section 6.2)
- [ ] Seed with initial projects
- [ ] Create API CRUD endpoints
- [ ] Build `/portfolio/:slug` page
- [ ] Build portfolio listing page
- [ ] Update Works section to link to detail pages
- [ ] Add image upload/optimization

### Phase 4 — Blog (Optional)
- [ ] Create `posts` DB table
- [ ] Create API CRUD endpoints
- [ ] Build `/blog` listing page
- [ ] Build `/blog/:slug` detail page
- [ ] Update Blog section to link to real posts
- [ ] Add markdown rendering

### Phase 5 — Production Hardening
- [ ] Environment variables: `DATABASE_URL`, `PORT`, `BASE_PATH`
- [ ] CORS configuration for production domain
- [ ] Rate limiting on all API endpoints
- [ ] Input sanitization (XSS prevention)
- [ ] HTTPS enforcement
- [ ] Compression (gzip)
- [ ] Cache headers for static assets
- [ ] Error tracking (Sentry or similar)
- [ ] Uptime monitoring
- [ ] Legal pages: Privacy Policy, Terms of Service
- [ ] Cookie consent banner
- [ ] Analytics (Plausible, Umami, or GA4)
- [ ] Performance audit (Lighthouse score > 90)
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Cross-browser testing
- [ ] Mobile device testing
- [ ] Load testing API endpoints
- [ ] Database backups configured
- [ ] CI/CD pipeline

---

## 13. File-by-File Change Map

### Must Change (Phase 1 — Content)

| File | What to Change |
|------|---------------|
| `artifacts/algoriza-clone/src/components/sections/Hero.tsx` | Typewriter array, body text, social links |
| `artifacts/algoriza-clone/src/components/sections/Mission.tsx` | Heading, CTA, philosophy text |
| `artifacts/algoriza-clone/src/components/sections/Works.tsx` | Year range, project data array, images |
| `artifacts/algoriza-clone/src/components/sections/About.tsx` | Years number, growth %, description |
| `artifacts/algoriza-clone/src/components/sections/Services.tsx` | 4 service objects (label, title, desc, image) |
| `artifacts/algoriza-clone/src/components/sections/Culture.tsx` | Heading, sub-text |
| `artifacts/algoriza-clone/src/components/sections/Timeline.tsx` | 6 milestone objects |
| `artifacts/algoriza-clone/src/components/sections/Clients.tsx` | 16 logo objects (name, url) |
| `artifacts/algoriza-clone/src/components/sections/Stats.tsx` | 2 stat objects (number, label) |
| `artifacts/algoriza-clone/src/components/sections/Testimonials.tsx` | 2 testimonial objects |
| `artifacts/algoriza-clone/src/components/sections/Blog.tsx` | 3 blog post objects |
| `artifacts/algoriza-clone/src/components/sections/Contact.tsx` | Heading, sub-text |
| `artifacts/algoriza-clone/src/components/layout/Navbar.tsx` | Logo image, nav links, CTA text |
| `artifacts/algoriza-clone/src/components/layout/Footer.tsx` | Logo, description, social links, address, email, phone |
| `attached_assets/branding-1775042064528.json` | Update logo URL, favicon URL, OG image URL |
| `index.html` (if exists) | Title, meta description, OG tags, favicon |

### Must Create (Phase 2 — Service Request)

| File | Purpose |
|------|---------|
| `lib/db/src/schema/service-requests.ts` | Drizzle table + Zod schema |
| `artifacts/api-server/src/routes/service-requests.ts` | Express routes for CRUD |
| `lib/api-spec/openapi.yaml` | Add service-request endpoints |
| `artifacts/algoriza-clone/src/pages/ServiceRequest.tsx` | Form page component |
| `artifacts/algoriza-clone/src/components/sections/ServiceRequestForm.tsx` | Form component with validation |

### Must Modify (Phase 2 — Routing)

| File | Change |
|------|--------|
| `artifacts/algoriza-clone/src/App.tsx` | Add `/request` route |
| `artifacts/algoriza-clone/src/components/layout/Navbar.tsx` | Add "Request Service" nav link |
| `artifacts/algoriza-clone/src/components/sections/Contact.tsx` | Link CTA to `/request` |

---

## Quick Start Commands

```bash
# Install dependencies
pnpm install

# Run frontend dev server
pnpm --filter @workspace/api-server run dev

# Run API dev server (separate terminal)
pnpm --filter @workspace/algoriza-clone run dev

# Push DB schema changes
pnpm --filter @workspace/db run push

# Run API codegen after OpenAPI changes
pnpm --filter @workspace/api-spec run codegen

# Typecheck everything
pnpm run typecheck

# Build for production
pnpm run build
```

---

*Last updated: September 2026*
