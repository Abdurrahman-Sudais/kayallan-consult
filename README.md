# Kayallan Consult & Childcare website

Next.js 15 (App Router) · Tailwind CSS 3 · Framer Motion · Lenis smooth scroll.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | Where |
| --- | --- |
| Contact details, services, FAQs, gallery list | `lib/site.ts` |
| Brand colours & fonts | `tailwind.config.ts`, `app/layout.tsx` (Fraunces + Manrope) |
| Logo (SVG, matches the Figma master) | `components/Logo.tsx`, favicon `app/icon.svg` |
| Pages | `app/page.tsx`, `app/childcare`, `app/consultancy`, `app/about`, `app/gallery`, `app/contact` |
| Photos | `public/images/` (Unsplash placeholders, plus `kay.jpg`) |

## Enquiry form

The form posts to `/api/contact`, which forwards to `FORM_SUBMISSION_ENDPOINT`
(e.g. a Formspree form URL). Copy `.env.example` to `.env.local` and set it.
Until it is set, the form offers to send the message by WhatsApp or email instead.

## Replacing photos

Drop new files into `public/images/` with the same names, or update the paths in
`lib/site.ts`. Hero photos are `hero-pillar.jpg` (tall, portrait) and
`hero-leaf.jpg` (square). Only use photos of children with written parental consent.
