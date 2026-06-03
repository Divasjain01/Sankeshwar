# Sankeshwar Foods

Premium Next.js website for Sankeshwar Foods & Beverages, built as a heritage-inspired 2.5D brand experience.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion
- GSAP + ScrollTrigger
- Lenis smooth scroll

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Deployment

This project is structured for Vercel deployment with static assets in `public/assets` and route pages in `app/`.

## Content Notes

- Brand copy and section flow are data-driven through `data/`.
- Existing Sankeshwar reference visuals are stored in `public/assets`.
- Contact forms are presentational and ready to be wired to Formspree, Resend, or a custom API route later.
