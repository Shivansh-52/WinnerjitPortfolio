# Winnerjit Singh Rathor — Portfolio & Admin CMS

Official portfolio website for **Winnerjit Singh Rathor** (AI & Business Technology Strategist, Entrepreneur, Consultant, Former Professor, and Founder of Waho Innovations).

## Tech Stack
- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling & Motion**: Tailwind CSS v4, Framer Motion, Lucide React
- **Database & Auth**: Built-in Node.js `node:sqlite` (`data/portfolio.db`), `scrypt` password hashing, HMAC-SHA256 `HttpOnly` session cookies
- **SEO**: Dynamic `/sitemap.xml`, `/robots.txt`, JSON-LD (`Person`, `WebSite`, `Organization`, `ProfessionalService`, `Article`), Open Graph metadata, and configurable GA4 / GTM / Google Search Console / Bing verification

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and set your admin credentials:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.

## Admin CMS
- Sign in at `/admin/login`.
- **Visual Portfolio Editor** (`/admin/editor`): Edit Hero & About portraits, headlines, copy, stats, and section subtitles with inline Edit (`✎`) buttons.
- **Ventures, Experience & Insights**: Manage ventures (`/admin/ventures`), career timeline (`/admin/experience`), and articles (`/admin/insights`).
- **SEO & Settings** (`/admin/settings`): Configure GA4, GTM, Google Search Console, Bing Webmaster verification, and verified contact/social links.
