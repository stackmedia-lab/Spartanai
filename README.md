# Spartan AI — Next.js Clone

A pixel-perfect Next.js 14 clone of [spartanai.framer.website](https://spartanai.framer.website), built with Google Sans font, full scroll animations, hero image, and all separate pages with complete real data.

## ✨ Features

- **Google Sans** font for all headings, paragraphs, and UI text
- **Roboto Mono** for labels, tags, and code elements
- **Scroll-triggered animations** — every section fades up as it enters the viewport with configurable delays
- **Hero section** with neural network image, floating stat cards, live indicator badge
- **Brand logo marquee** — smooth infinite scroll of client logos
- **Animated count-up numbers** triggered on scroll into view
- **Interactive accordions** — capabilities tabs with image switching, process steps, FAQ
- **Testimonial cards** — click to highlight, arrow navigation
- **Pricing toggle** — monthly / annual billing with smooth transition
- **Team hover cards** — grayscale → color + quote overlay on hover
- **Ticker tape** — black news bar with scrolling announcements
- **Sticky filter tabs** on Articles page
- **Full-screen mobile menu** with staggered link animations
- **Scroll progress bar** across the top
- **Project alternating layout** — odd/even image positioning
- **Grayscale → color + scale** on all project and article images
- **Custom 404 page** with animated typography

## 📄 Pages (11 total)

| Route | Description |
|---|---|
| `/` | Full homepage — Hero, Brands, Stats, Works, Capabilities, Vision, Testimonials, Feature Banner, Process, Team, Pricing, FAQ, Articles, CTA |
| `/about` | About page — Hero, Stats bar, Founder Vision, Values grid, Full team cards, Awards, CTA |
| `/contact` | Contact form with success state, FAQ strip, contact details |
| `/project` | Projects listing with alternating full-bleed layout |
| `/project/[slug]` | 5 detailed case studies with Challenge / Solution / Outcome |
| `/digital-brain` | Product page — dark hero, features, language marquee, specs table, architecture diagram, use cases |
| `/articles` | Articles listing with featured post, category filter tabs, newsletter CTA |
| `/articles/[slug]` | 6 full articles with sections, related articles |
| `/policies/terms-conditions` | Full terms page |
| `/policies/privacy-policy` | Privacy policy with trust badges and quick summary |
| `/_not-found` | Custom 404 with animated 404 typography |

## 🚀 Deploy to Vercel (3 steps)

### Step 1 — Push to GitHub
```bash
cd spartan-ai
git init
git add .
git commit -m "Initial commit — Spartan AI Next.js clone"
git remote add origin https://github.com/YOUR_USERNAME/spartan-ai.git
git push -u origin main
```

### Step 2 — Import on Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your `spartan-ai` repo
4. Vercel auto-detects Next.js — no configuration needed

### Step 3 — Deploy
Click **Deploy**. Done! Your site will be live at `your-project.vercel.app` in ~60 seconds.

> **No environment variables required.** The project uses public CDN images and Google Fonts via a `<link>` tag in the layout.

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Open in browser
open http://localhost:3000
```

## 🎨 Customization

### Colors (globals.css `:root`)
```css
--black: #0a0a0a
--white: #ffffff
--off-white: #f5f5f3
--accent: #c8f04f      /* Yellow-green accent */
--gray-500: #737371    /* Body text */
--gray-400: #a3a3a1    /* Muted text */
```

### Fonts (layout.tsx)
Replace the Google Fonts link with any other font. Update `tailwind.config.js` `fontFamily` to match.

### Content
All page content is co-located in each `page.tsx` file — no CMS or external data source required. Edit the data arrays at the top of each file.

### Images
Replace any `src=` URL with your own images or local files in `/public/`. The project uses Unsplash and Framer CDN images as placeholders.

## 🏗️ Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (fonts, nav, footer)
│   ├── globals.css             # Full design system CSS
│   ├── page.tsx                # Homepage (all sections)
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── project/
│   │   ├── page.tsx            # Projects listing
│   │   └── [slug]/page.tsx     # Project detail
│   ├── articles/
│   │   ├── page.tsx            # Articles listing
│   │   └── [slug]/page.tsx     # Article detail
│   ├── digital-brain/page.tsx
│   ├── policies/
│   │   ├── terms-conditions/page.tsx
│   │   └── privacy-policy/page.tsx
│   └── not-found.tsx
└── components/
    ├── Navbar.tsx        # Sticky nav + mobile menu
    ├── Footer.tsx        # Full footer with newsletter
    ├── Reveal.tsx        # Scroll-triggered animation wrapper
    ├── CountUp.tsx       # Animated number counter
    └── Ticker.tsx        # Scrolling news ticker
```

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** (utility classes + custom CSS variables)
- **Google Sans** + **Roboto Mono** via Google Fonts
- **Lucide React** (icons)
- **Vanilla IntersectionObserver** for scroll animations (no Framer Motion dependency)
