# AGENT.md — Global Study Network Pvt. Ltd. Master Engineering & Design Specification

This document is the authoritative specification for building, extending, and maintaining the full-stack MERN web application for **Global Study Network Pvt. Ltd.** across `/client` (React + Vite + Tailwind CSS v4 + GSAP + Lenis) and `/server` (Node.js + Express + MongoDB + Mongoose). All generated code, UI components, API routes, schemas, and content must adhere to these rules.

---

## 1. Organization Profile, Offerings & Brand Voice

### Core Identity
- **Legal Name:** Global Study Network Pvt. Ltd.
- **Address:** Putalisadak-28, Adwait Marg, Kathmandu, Nepal
- **Primary Domain & Email:** `globalstudynetwork.edu.np` | `globalstudy005@gmail.com`
- **Target Intakes:** July 2027 and October 2027 study intakes in Japan
- **Key Destinations:** Tokyo, Osaka, Kyoto, and other major Japanese student hubs

### Academic Pathways & Services
- **Study in Japan Tracks:**
  - Japanese Language School (preparatory language training and academic progression)
  - Vocational College (`Senmon Gakko`)
  - University (`Daigaku`)
- **Language Training:** JLPT N5 classes running across **7:00 AM – 5:00 PM** shifts
- **Consultancy & Student Support:** Initial counseling, school matching by preferred city and academic track, application and Certificate of Eligibility (COE) / visa documentation guidance, family/sponsor guidance, and pre-departure orientation.
- **Campaign / Offer Alignment:** Support seasonal promotional messaging when explicitly configured (such as the 15% December service charge discount for July/October 2027 intakes) without hardcoding expired dates or unverified claims as permanent facts.

### Tone & Editorial Voice
- **Clear, trustworthy, academic, and reassuring:** Speak directly to prospective Nepali students and their parents/sponsors.
- **Fact-first & transparent:** Explain admission timelines, language preparation expectations, direct expenses vs. service charges, and documentation steps plainly. Never fabricate visa approval percentages, statistics, or guarantees.
- **Action-oriented:** Guide visitors clearly toward booking a counseling session, checking JLPT N5 schedules, exploring Japan study pathways, or reading practical guides.

---

## 2. Color Theme & Tailwind CSS v4 Design Tokens

Use **Tailwind CSS v4** with `@import "tailwindcss";` and `@theme` inside `/client/src/index.css`. **Never** create `tailwind.config.js` or use legacy PostCSS v3 directives (`@tailwind base;`, `@tailwind components;`, `@tailwind utilities;`).

### Color Palette Tokens
| Token Name | Hex | Role & Usage |
| :--- | :--- | :--- |
| `--color-brand-main` | `#C7D936` | **Main theme color** — hero panel, primary CTA buttons, signature brand surfaces, active badges, and key highlights. |
| `--color-brand-main-hover` | `#B5C726` | Hover/pressed state for `#C7D936` buttons and interactive brand controls. |
| `--color-brand-main-text` | `#5C680A` | High-contrast olive-lime text accent for eyebrow labels, icons, and links on light `#FAFAFA` / `#FFFFFF` surfaces. |
| `--color-brand-ink` | `#14181F` | Primary dark anchor — headings, high-contrast text on `#C7D936` panels, dark CTA banners, and footer surfaces. |
| `--color-surface-canvas` | `#FAFAFA` | Primary page and outer hero background (clean off-white canvas). |
| `--color-surface-card` | `#FFFFFF` | Cards, forms, panels, modals, and featured program blocks. |
| `--color-surface-muted` | `#F1F3F5` | Alternating subtle section bands, pill containers, and secondary callout surfaces. |
| `--color-text-primary` | `#14181F` | Primary body copy and high-contrast headings. |
| `--color-text-secondary` | `#52525B` | Secondary copy, metadata, captions, and descriptions. |
| `--color-border-subtle` | `#E4E4E7` | Hairline borders, dividers, and form input outlines. |

```css
@import "tailwindcss";

@theme {
  --color-brand-main: #C7D936;
  --color-brand-main-hover: #B5C726;
  --color-brand-main-text: #5C680A;
  --color-brand-ink: #14181F;

  --color-surface-canvas: #FAFAFA;
  --color-surface-card: #FFFFFF;
  --color-surface-muted: #F1F3F5;

  --color-text-primary: #14181F;
  --color-text-secondary: #52525B;
  --color-border-subtle: #E4E4E7;

  --font-sans: "Poppins", "Noto Sans JP", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Poppins", "Noto Sans JP", ui-sans-serif, system-ui, sans-serif;
}

@layer base {
  html {
    background-color: var(--color-surface-canvas);
    color: var(--color-text-primary);
    font-family: var(--font-sans);
  }

  body {
    margin: 0;
    background-color: var(--color-surface-canvas);
    color: var(--color-text-primary);
    overflow-x: clip;
  }
}
```

### Contrast & Surface Rules
- Enforce **WCAG AA** contrast (`>= 4.5:1` for normal text, `>= 3:1` for large text and UI components).
- Always pair the main `#C7D936` theme color with dark `#14181F` text and icons (never white text on `#C7D936`) for crisp, accessible contrast.
- Use `#FAFAFA` as the primary outer canvas and `#FFFFFF` for elevated cards, keeping `#C7D936` focused on hero panels, primary CTAs, and key brand highlights.

---

## 3. Typography & Editorial Scale

Bundle fonts locally via `@fontsource/poppins` and `@fontsource/noto-sans-jp` in `main.jsx` so typography loads reliably without layout shift or flash.

| Element / Role | Desktop / Mobile Size | Font Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| Hero H1 | `3.5rem` / `2.25rem` | `700–800` | `1.1` | `-0.03em` |
| Section H2 | `2.25rem` / `1.75rem` | `700` | `1.2` | `-0.02em` |
| Card / Subsection H3 | `1.25rem` | `600` | `1.35` | `-0.01em` |
| Lead / Body Large | `1.125rem` | `400–500` | `1.65` | `0` |
| Body Default | `1rem` | `400` | `1.6` | `0` |
| Eyebrow / Badge / Label | `0.75rem–0.8125rem` | `600–700` | `1.2` | `+0.08em` (uppercase) |

### Typography Rules
- Keep paragraph and article measure comfortable (`max-w-2xl` to `max-w-3xl`, roughly 60–72 characters per line).
- Use **Noto Sans JP** cleanly for Japanese script (`日本語`, `東京`, `大阪`, `京都`, `JLPT N5`) alongside English prose.
- Stick to two font families maximum (`Poppins` + `Noto Sans JP`).

---

## 4. Layout Architecture, Spacing & Navigation

- **Page Container:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Section Vertical Spacing:** `py-16 md:py-24` for standard content bands; compact spacing on hero and utility bars.
- **Core Grid Patterns:**
  - Pathway, feature, and blog cards: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8`
  - Hero & split feature sections: `grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`
  - Counseling form & long-form article pages: `max-w-3xl mx-auto`
- **Radius & Elevation:**
  - Cards, panels, and forms: `rounded-2xl` with `border border-border-subtle` and subtle elevation (`shadow-sm hover:shadow-md transition-shadow`).
  - Action buttons: `rounded-xl` for primary CTAs and form submit buttons; `rounded-full` for eyebrow pills and status badges.
- **Header & Footer:**
  - Sticky top navigation (`h-16` or `h-20`, `bg-surface-card/90 backdrop-blur-md border-b border-border-subtle`) with brand mark (**Global Study Network**), links (`Home`, `Study in Japan`, `JLPT N5`, `Blog`, `Contact`), and a high-contrast **Book Counseling** CTA.
  - Accessible mobile menu drawer/toggle with touch targets at least `44px` tall.
  - Multi-column footer displaying Kathmandu address (`Putalisadak-28, Adwait Marg, Kathmandu`), email (`globalstudy005@gmail.com`), key routes, and legal/privacy links.

---

## 5. Design Principles

- **Clarity for Students & Parents:** Every page and section must answer a distinct question clearly—such as how July/October 2027 Japan intakes work, what JLPT N5 classes cover, what documents are needed, or how to book a session.
- **Scannable Hierarchy:** Structure sections around `Eyebrow -> Headline -> Concise Summary -> Primary CTA -> Structured Cards / Steps / Data`.
- **Refined Modern Editorial Aesthetic:** Favor generous whitespace, crisp alignment, clean `#FAFAFA` off-white surfaces, high-contrast `#14181F` ink, and bold `#C7D936` brand panels/accents over cluttered layouts or decorative noise.
- **Credibility Early:** Surface physical presence in Kathmandu, intake timelines, structured step-by-step guidance, and direct counseling booking paths without exaggerated claims.
- **Accessible & Responsive First:** Support keyboard navigation, visible focus states (`focus-visible:ring-2`), semantic HTML (`<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`), and mobile-friendly form controls.

---

## 6. Motion & Smooth Scroll System (GSAP + Lenis)

- **Smooth Scrolling:** Wrap the application in `SmoothScrollProvider` using `lenis/react`, synchronized with `gsap.ticker` and `ScrollTrigger.update()`.
- **Reduced Motion Compliance:** Always check `prefers-reduced-motion: reduce` (via GSAP's `gsap.matchMedia()` or media query check). When reduced motion is requested, skip entrance offsets, scroll-triggered reveals, and smooth-scroll inertia.
- **GPU / Compositor Properties Only:** Animate `transform` (`x`, `y`, `scale`, `rotate`) and `opacity`. Do not animate layout-thrashing properties (`width`, `height`, `top`, `left`, `margin`, `padding`).
- **GSAP Lifecycle & Pacing:**
  - Always use `useGSAP(() => { ... }, { scope: containerRef })` so animations clean up automatically on unmount.
  - Hero reveal: smooth staggered entrance (`duration: 0.7`, `ease: "power3.out"`, `stagger: 0.08`).
  - Scroll reveals: subtle upward entry (`y: 28 -> 0`, `opacity: 0 -> 1`, `duration: 0.65`, `ease: "power2.out"`, `ScrollTrigger` at `start: "top 85%"`).
  - Call `ScrollTrigger.refresh()` after route changes or async content rendering (such as blog posts or filtered lists).

---

## 7. SEO, Metadata & Structured Data Standards

- **Route-Level Metadata (`react-helmet-async`):** Every route must render `<SeoHead>` with:
  - Unique `<title>` (`Global Study Network | ...`)
  - Concise `<meta name="description">` (around 140–160 characters)
  - Canonical `<link rel="canonical">` URL
  - Open Graph tags (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`)
- **JSON-LD Schema (`<script type="application/ld+json">`):**
  - Site/Organization & Home: `EducationalOrganization` schema with name, address (`Putalisadak-28, Adwait Marg, Kathmandu, Nepal`), email (`globalstudy005@gmail.com`), and URL (`https://globalstudynetwork.edu.np`).
  - Course / JLPT N5 & Japan Pathway pages: `Course` or `EducationalOccupationalProgram` schema where appropriate.
  - Blog detail pages (`/blog/:slug`): `Article` or `BlogPosting` schema populated dynamically from post metadata.
- **Crawlability:** Keep `/client/public/robots.txt` and `/client/public/sitemap.xml` (or dynamic sitemap generation) aligned with public routes (`/`, `/study-in-japan`, `/jlpt-n5`, `/appointments`, `/blog`, `/contact`).

---

## 8. Backend Architecture, Features & Security Rules

### Folder & File Conventions
- `/client/src/components/` — Reusable UI (`Navbar`, `Footer`, `SeoHead`, `SmoothScrollProvider`, etc.)
- `/client/src/pages/` — Route pages (`Home`, `StudyInJapan`, `JlptN5`, `Appointments`, `Blog`, `BlogDetail`, `Contact`, `PrivacyPolicy`)
- `/client/src/services/` — API client (`api.js` using Axios and `VITE_API_URL`)
- `/server/config/` — Database connection (`db.js`)
- `/server/models/` — Mongoose models (`Inquiry.js`, `Appointment.js`, `Post.js`)
- `/server/routes/` & `/server/controllers/` — REST endpoints and request handlers
- `/server/utils/` — Email transport/templates (`mailer.js`) and helpers

### Core Functional Modules
- **Inquiries (`/api/inquiries`):** Capture general student/parent inquiries (`name`, `email`, `phone`, `targetIntake`, `courseInterest`, `message`, `createdAt`).
- **Counseling Appointments (`/api/appointments`):**
  - Frontend uses `@daypicker/react` and `date-fns` for date selection alongside shift/time slot and intake selection (`July 2027`, `October 2027`, `JLPT N5`).
  - Backend (`Appointment` model) stores `studentName`, `email`, `phone`, `preferredDate`, `timeSlot`, `programInterest`, `intakeTarget`, `notes`, `status` (`pending | confirmed | completed | cancelled`), and timestamps.
- **Blog / Study Guides (`/api/posts`):**
  - Backend (`Post` model) stores `title`, unique URL-safe `slug` (generated via `slugify`), `excerpt`, `content`, `category`, `coverImage`, `author`, `isPublished`, and timestamps.
  - Frontend renders articles cleanly and must sanitize HTML content using `DOMPurify.sanitize()` before rendering.
- **Email Notifications (`/server/utils/mailer.js`):**
  - Use `nodemailer` and `@react-email/components` (`render`) to send booking confirmations to the applicant and internal alerts to the consultancy inbox when an appointment or inquiry is submitted.
  - Fail gracefully with clear logging when SMTP credentials are not configured in local development so form submissions still succeed cleanly in the database.

### Input Validation, Rate Limiting & Secrets
- **Schema Validation:** Validate incoming request bodies on the backend with `zod` and return clear `400` validation errors on invalid input.
- **Rate Limiting:** Protect public write endpoints (`/api/inquiries`, `/api/appointments`) with `express-rate-limit`.
- **Environment Variables:** Never hardcode secrets, database URIs, or SMTP passwords in source files. Document all required keys in `/server/.env.example` and `/client/.env.example`.
