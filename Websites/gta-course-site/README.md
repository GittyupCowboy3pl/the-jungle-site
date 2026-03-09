# The Jungle

Cyberpunk + murky jungle course website. Design, branding, and navigation only—authentication, payments, and course hosting run through GoHighLevel subdomains.

## Stack

- **Next.js** (App Router)
- **Tailwind CSS**
- **TypeScript**
- **Vercel** (deployment)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

Edit `lib/site-config.ts` to change:

- Brand name and tagline
- Course title and mission statement
- GoHighLevel URLs (login, enroll, funnels)
- Domain for metadata

## GoHighLevel URLs

- **Login / Student Portal:** `learn.thejungle.life`
- **Checkout / Enroll:** `pay.thejungle.life`
- **Funnels / Free Training:** `go.thejungle.life`

## Deploy to Vercel

1. Push to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Deploy (no env vars needed for basic setup)
4. Connect custom domain `thejungle.life`

## Project Structure

```
app/
  layout.tsx     # Shared header, footer, nav
  page.tsx       # Homepage
  about/         # Brand page
  courses/       # Course sales page
  testimonials/  # Social proof
  contact/       # Contact page
lib/
  site-config.ts # Central config (edit here first)
```
