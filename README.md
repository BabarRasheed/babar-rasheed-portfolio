# Babar Rasheed — Portfolio Website

A production-ready personal portfolio website built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**. Designed to present backend engineering, AI/RAG systems, and U.S. public-sector consulting as two distinct professional tracks.

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, Server Components) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 with CSS custom properties |
| Icons | Lucide React |
| Animations | Framer Motion (installed, available for enhancements) |
| Deployment | Vercel |
| Contact Email | Resend API (optional, with mailto fallback) |

## Features

- **Dark/Light theme** with localStorage persistence and FOUC prevention
- **11 pages** — Home, About, Experience, Services, Projects, GovCon, Insights, Resume, Contact, Privacy, custom 404
- **Dynamic project case studies** at `/projects/[slug]` with SEO metadata
- **Dynamic technical articles** at `/insights/[slug]` with table of contents
- **Filterable project grid** by category (Backend, AI & RAG, Automation, etc.)
- **Contact form** with honeypot spam protection, server-side validation, and Resend email delivery
- **Dual resume downloads** — Backend/AI track and GovCon track
- **SEO optimized** — dynamic sitemap, robots.txt, Open Graph, Twitter cards, per-page metadata
- **Fully responsive** — tested for mobile, tablet, and desktop breakpoints
- **Accessible** — keyboard navigation, focus indicators, semantic HTML, ARIA labels

## Folder Structure

```
├── public/
│   └── resumes/                    # Resume PDF files (replace placeholders)
├── src/
│   ├── app/
│   │   ├── about/page.tsx          # About page
│   │   ├── api/contact/route.ts    # Contact form serverless endpoint
│   │   ├── contact/page.tsx        # Contact form page
│   │   ├── experience/page.tsx     # Professional experience timeline
│   │   ├── govcon/page.tsx         # U.S. government contracting page
│   │   ├── insights/
│   │   │   ├── page.tsx            # Articles listing
│   │   │   └── [slug]/page.tsx     # Individual article view
│   │   ├── privacy/page.tsx        # Privacy policy
│   │   ├── projects/
│   │   │   ├── page.tsx            # Filterable projects grid
│   │   │   └── [slug]/page.tsx     # Project case study detail
│   │   ├── resume/page.tsx         # Resume download selection
│   │   ├── services/page.tsx       # Engineering services catalog
│   │   ├── globals.css             # Design tokens and theme variables
│   │   ├── layout.tsx              # Root layout with Header, Footer, ThemeProvider
│   │   ├── not-found.tsx           # Custom 404 page
│   │   ├── page.tsx                # Home page
│   │   ├── robots.ts               # SEO robots.txt generator
│   │   └── sitemap.ts              # SEO sitemap.xml generator
│   ├── components/
│   │   ├── Header.tsx              # Responsive header with mobile menu
│   │   ├── Footer.tsx              # Site footer with links and socials
│   │   └── ThemeProvider.tsx        # Dark/light mode context provider
│   └── data/
│       └── portfolioData.ts        # ALL site content (single source of truth)
├── .env.example                    # Environment variable template
├── .gitignore
├── next.config.ts
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Local Setup

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd portfolio_webside

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Start development server
npm run dev
```

The site will be available at `http://localhost:3000`.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical site URL for SEO (e.g., `https://yourdomain.com`) |
| `RESEND_API_KEY` | No | Resend API key for contact form emails. If not set, falls back to mailto link |
| `CONTACT_TO_EMAIL` | No | Email address receiving inquiries (default: `babar.gsa@gmail.com`) |
| `CONTACT_FROM_EMAIL` | No | Sender address for Resend (must be verified domain or sandbox) |
| `NEXT_PUBLIC_ENABLE_ANALYTICS` | No | Set to `false` to disable Vercel Analytics |

## Content Editing Guide

**All site content is in one file:** `src/data/portfolioData.ts`

### Updating Personal Details
Edit the `personalProfile` object:
- `email` — your contact email
- `github` / `linkedin` — social profile URLs
- `location` / `workPreference` — displayed on contact page and footer
- `education.institution` — your university name

### Adding a New Project
Add a new entry to the `projectsData` array with all required fields (slug, title, description, role, category, techStack, etc.). The project will automatically appear on the Projects page and get its own case study route at `/projects/your-slug`.

### Adding a New Article
Add a new entry to the `insightsData` array. Set `isDraft: false` to publish it. The article will appear on the Insights page and get its own route at `/insights/your-slug`.

### Replacing Resumes
1. Save your PDF files with these exact names:
   - `Babar-Rasheed-Backend-AI-Engineer.pdf`
   - `Babar-Rasheed-Government-Contracting.pdf`
2. Place them in the `public/resumes/` directory
3. Update the paths in `portfolioData.ts` → `personalProfile.resumePdfBackend` and `resumePdfGovcon`

### Updating Social Links
Edit `seoConfig.socialLinks` in `portfolioData.ts`.

### Changing the Domain
Update `seoConfig.domain` in `portfolioData.ts` and `NEXT_PUBLIC_SITE_URL` in your `.env.local`.

## Production Build

```bash
# Run TypeScript and linting checks
npm run lint

# Create production build
npm run build

# Preview production build locally
npm run start
```

## Vercel Deployment

1. Push your code to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository
3. Add environment variables in Vercel dashboard (Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` = your production URL
   - `RESEND_API_KEY` = your Resend API key
   - `CONTACT_TO_EMAIL` = your email
4. Deploy — Vercel auto-detects Next.js and builds

### Custom Domain Setup
1. In Vercel dashboard → Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions (CNAME or A record)
4. Update `NEXT_PUBLIC_SITE_URL` and `seoConfig.domain` to match

## Contact Form Setup

The contact form uses the Resend email API:

1. Sign up at [resend.com](https://resend.com)
2. Create an API key
3. (Optional) Verify a custom sending domain
4. Set `RESEND_API_KEY` in your environment
5. If no API key is configured, the form gracefully falls back to opening the user's email client with a pre-filled mailto link

## SEO Configuration

SEO settings are centralized in `seoConfig` within `portfolioData.ts`:
- Site name, default title, title template
- Default meta description
- Social image path
- Author information
- Social links for Open Graph

The sitemap is auto-generated at `/sitemap.xml` and includes all static pages plus dynamic project and article routes.

## License

© Babar Rasheed. All rights reserved.
