# Field — Design Agency Homepage

A homepage for a fictional design & engineering studio, built for the
Next.js Developer Internship task.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To build for production:

```bash
npm run build
npm run start
```

## Tech stack

- **Next.js 15+ (App Router)** with TypeScript
- **CSS Modules** for all styling — no Tailwind, no UI library
- **Framer Motion** for scroll reveals, hover states, and page-load animation
- **next/font/local** — Bricolage Grotesque (display) + Instrument Sans
  (body), both self-hosted as variable fonts in `public/fonts`
- **next/image** for all project thumbnails
- **lucide-react** for icons

## Structure

```
app/                  Root layout (fonts, metadata, SEO) + home page
components/           One folder per component, each with its own .module.css
  Navbar/
  Hero/
  Services/
  Portfolio/
  Contact/
  Footer/
  RevealText/         Shared line-reveal text animation
  MagneticButton/      Shared magnetic-hover button
hooks/
  useScrollReveal.ts   Wraps Framer Motion's useInView for consistent reveals
  useMagnetic.ts       Cursor-following spring motion for buttons
  useFloatingLabel.ts  Focus/filled state for floating form labels
lib/
  constants.ts         Site copy, nav links, services, project data
  animations.ts         Shared Framer Motion variants
  utils.ts              Small helpers (cx, email validation, etc.)
```

## Sections

- **Hero** — full-bleed headline with a layered "echo" word effect,
  parallax gradient blobs, scroll-aware fade
- **Services** — capability list styled as an expandable accordion
  rather than generic icon cards
- **Portfolio** — asymmetric grid (wide/tall/square cells) with
  hover-zoom and reveal overlay
- **Contact** — floating-label form with client-side validation and an
  animated success state
- **Navbar / Footer** — shared across the page, with a full-screen
  mobile menu

## Assumptions & notes

- The brief's section requirements (Hero, Services, Portfolio, Contact)
  are all implemented; Navbar and Footer were added as standard
  supporting structure.
- The contact form is front-end only — submission is simulated with a
  short delay so the success animation can be demonstrated. There's no
  backend/email service wired up; swapping in one (e.g. an API route
  that calls Resend/SendGrid) would be a small, isolated change inside
  `components/Contact/Contact.tsx`.
- Project thumbnails are generated placeholder gradients
  (`public/images/project-*.jpg`) rather than real client work — swap
  these for actual project images when available, the `next/image`
  setup already handles responsive `sizes`.
- Copy (studio name "Field", services, project names) is original
  placeholder content written for this assignment, not a real company.
- Animations respect `prefers-reduced-motion`.

## Known follow-ups

- Hero vertical spacing is tuned for common laptop heights but could
  use one more pass on very short viewports (~700px tall) to keep the
  CTA buttons fully in view without scrolling.
