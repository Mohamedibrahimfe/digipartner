# NextVibe — Step-by-Step Execution Plan

> We work one step at a time. Each step is small, testable, and buildable on its own.
> The **design stays untouched** — we only swap content and add features.

---

## 📋 How We Work

- We complete **Step 1 fully**, you review, then we move to Step 2.
- Every step keeps the current design identical.
- Steps 1-4 update content. Steps 5+ add new features.
- At the end of each step you can preview the site and give feedback.

---

## Step 1 — Replace Services Content (Recommend starting here)

**Goal:** Put your real services into the Services section.

Files to edit:
- `artifacts/algoriza-clone/src/components/sections/Services.tsx`

Your services (4 cards):
1. Custom Software Development
2. Web Applications
3. Company Websites
4. Code Review & AI Assistance

**Produces:** Updated Services section with your real offerings.

---

## Step 2 — Replace Contact Info (Navbar, Footer, Hero socials)

**Goal:** Put NextVibe's real contact details everywhere.

Files to edit:
- `artifacts/algoriza-clone/src/components/layout/Navbar.tsx` (logo, CTA)
- `artifacts/algoriza-clone/src/components/layout/Footer.tsx` (email, phone, address, socials)
- `artifacts/algoriza-clone/src/components/sections/Hero.tsx` (social links)

**Your info:**
- Email: next1vibe@gmail.com
- Phone: +20 10 312 87094
- [Add LinkedIn/FB/IG/Twitter URLs — need from you]

**Produces:** Correct contact info across the whole site.

---

## Step 3 — Replace Branding (Logo, Title, Meta)

**Goal:** Remove all Algoriza branding, add NextVibe.

Files to edit:
- `attached_assets/branding-1775042064528.json` (logo, favicon, ogImage)
- `index.html` (title, meta description, OG tags, favicon)
- Navbar/Footer logo images

**Need from you:**
- NextVibe logo file (SVG/PNG) or we generate one
- Tagline
- Preferred colors (keep current red/orange, or change?)

**Produces:** Site fully branded as NextVibe.

---

## Step 4 — Replace Content (Hero, About, Works, Timeline, Clients, Stats, Testimonials, Blog, Mission, Culture, Contact)

**Goal:** Replace all remaining Algoriza hardcoded text with NextVibe real content.

Files to edit:
- `Hero.tsx` — headline, typewriter list, body, story
- `Mission.tsx` — value prop, CTA, philosophy
- `Works.tsx` — your real portfolio projects
- `About.tsx` — years of experience, growth %
- `Timeline.tsx` — your milestones
- `Clients.tsx` — your real client logos
- `Stats.tsx` — your numbers
- `Testimonials.tsx` — real client quotes
- `Blog.tsx` — real posts (or remove if not needed)
- `Mission/Culture/Contact` headings

**Need from you:** Real content in each area (Section 9 of AGENCY-PLAN.md).

**Produces:** A fully real, NextVibe portfolio site.

---

## Step 5 — Service Request Form (New Feature)

**Goal:** Let visitors request a web service from the site.

What we build:
- `POST /api/service-requests` endpoint + DB table
- `/request` page with the form
- Connect "Contact us" buttons to it
- Form fields: name, email, phone, company, service type, budget, timeline, description, referral

**Produces:** Visitors can submit service requests; you get them stored (and emailed).

---

## Step 6 — Portfolio Detail Pages (Optional)

**Goal:** Each project gets its own page at `/portfolio/:slug`.

**Produces:** Individual case-study pages.

---

## Step 7 — Admin Dashboard (Optional)

**Goal:** View/submit service requests, manage portfolio, manage blog from a private area.

**Produces:** Self-managed content.

---

## Step 8 — Bilingual (Arabic Default + English)

**Goal:** Make the site bilingual with **Arabic as default**.

What we build:
- i18n context + translation dictionaries (en + ar)
- AR/EN toggle in Navbar
- RTL support with Arabic font (Cairo/Tajawal)
- Translate **all** content and the service request form
- `dir="rtl" lang="ar"` by default

**Produces:** Full Arabic-first bilingual site.

---

## Step 9 — Production Hardening

**Goal:** Deploy-ready: HTTPS, analytics, rate limiting, backups, SEO, legal pages, monitoring.

**Produces:** Live production site.

---

## ✅ Current Progress

- [x] Step 0 — AGENCY-PLAN.md created with NextVibe info
- [x] **Step 1 — Services content** ✅ Done
- [x] **Step 2 — Contact info** ✅ Done
- [x] **Step 3 — Branding** ✅ Done (title, meta, footer brand, navbar brand)
- [x] **Step 4 — Content** ✅ Done (dummy data in Hero, Mission, Works, About, Culture, Timeline, Stats, Testimonials; Blog section removed — will return as dynamic backend feature)
- [ ] Step 5 — Request form
- [ ] Step 6 — Portfolio pages
- [ ] Step 7 — Admin
- [ ] Step 8 — Bilingual (Arabic default)
- [ ] Step 9 — Production

---

## 🔍 Things I Need From You

Checklist before/during our work:

- [ ] LinkedIn URL
- [ ] Facebook URL
- [ ] Twitter/X URL
- [ ] Instagram URL
- [ ] Tagline
- [ ] Logo file (or approval to generate one)
- [ ] Colors — keep current red/orange **and confirmed to keep both logos**
- [ ] Year founded
- [ ] 3 portfolio project examples
- [ ] 2 client testimonials
- [ ] Client logo files
- [ ] Blog posts (or remove blog section)
