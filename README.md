# Vijay Makwana — Senior Mobile Engineer Portfolio

Editorial card-deck portfolio website for **Vijay Makwana** built with **Next.js 16 (App Router, Static Export)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **jsPDF**.

**Live URL:** [https://vijaymakwana.vercel.app/](https://vijaymakwana.vercel.app/)

---

## Key Highlights

- **Light Editorial Card-Deck UI:** Clean `#fdfefd` daylight design system featuring a zero-scroll landing stage (`/`), 5 fanned interactive cards on desktop (`Skills 01` – `About 05`), and a touch-swipeable mobile carousel.
- **Unified Full-Screen Card Transitions:** Clicking any home card, header nav link, mobile drawer link, logo, or `Back to Cards` triggers a consistent color-matched card transition loader until the target route finishes rendering.
- **6 Dedicated App Router Pages:** `/` (Home), `/skills` (10 technical capability matrices & career/education timeline), `/career` (inline organization tabs with 9:16 mobile product previews), `/platforms` (Android, Flutter, iOS & CI/CD release craft), `/projects` (platform filters, Google Play & host SDK links, circular left/right screenshot slider, and fullscreen lightbox), and `/about` (engineering narrative, career stats, and direct email contact).
- **2-Page Times New Roman ATS Resume & PDF Export:** Blended `#fdfefd` CV preview modal accessible from the persistent bottom `ResumePill` dock and `/career`, generating a clean single-column, ATS-friendly 2-page `Times New Roman` PDF via `jsPDF` covering Summary, Technical Skills, Experience, all Featured Projects, and Education.
- **Direct Collaboration Modal:** Centered `Let's Collab` modal with email copy toast, `mailto:`, phone, LinkedIn, GitHub, and ATS CV quick access.

---

## Tech Stack

- **Framework:** Next.js 16 (`output: "export"` static generation)
- **Library:** React 19
- **Styling & Typography:** Tailwind CSS + CSS custom properties (`Outfit` & `Plus Jakarta Sans`, `Times New Roman` ATS CV)
- **Icons & PDF:** Lucide React, React Icons, `jsPDF`
- **Testing & Linting:** Vitest, `@testing-library/react`, `eslint` (`eslint-config-next`)
- **Language:** TypeScript
- **Deployment:** Vercel (connected to `GitHub`)

---

## Getting Started Locally

```bash
# Clone the repository
git clone git@github.com:VijayMakwana/vijaymakwana.git

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build, Lint & Test

```bash
# Run unit & component tests
npm test

# Lint codebase
npm run lint

# Build static production export to out/
npm run build
```
