# Creatify Labs

Marketing website for **Creatify Labs**, a bilingual (English / Spanish) digital marketing studio offering campaigns, social media, graphic design, video editing, and web development.

**Live site:** [creatifylabs.studio](https://creatifylabs.studio)

## Tech stack

- **[Next.js 16](https://nextjs.org)** (App Router, React Server Components, Server Actions)
- **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **[Resend](https://resend.com)** for transactional email from the contact form
- **Netlify** for hosting and deploys

## Features

- **Bilingual content without duplicated routes.** The language is stored in a cookie and read on the server (`app/i18n/`), so every page renders in the visitor's language on the first request with no client-side flash. A Server Action switches languages.
- **Typed dictionaries.** All UI copy lives in `app/i18n/dictionaries.ts`. TypeScript checks that the English and Spanish versions have the same shape, so a missing translation fails the build.
- **Content separated from components.** Portfolio projects (`app/data/projects.ts`) and testimonials (`app/data/testimonials.ts`) are plain typed data. Adding a case study means editing data, not markup.
- **Portfolio with category filtering** at `/portfolio`.
- **Contact form API** (`app/api/contact/route.ts`) with:
  - server-side validation and length limits on every field
  - HTML escaping of user input before it goes into the email
  - header-injection protection on the subject line
  - a honeypot field that quietly drops bot submissions
- **SEO:** metadata, `sitemap.xml`, `robots.txt`, and a dynamically generated Open Graph image (`app/opengraph-image.tsx`).
- **Performance and accessibility:** `next/image` with responsive `sizes`, a lightweight IntersectionObserver-based scroll reveal (no animation library), semantic landmarks, labelled form fields, and alt text on all images.

## Project structure

```
app/
├── api/contact/        # Contact form endpoint (Resend)
├── components/
│   ├── layout/         # Navbar, Footer, LanguageToggle
│   ├── portfolio/      # Portfolio page components
│   ├── sections/       # Home page sections
│   └── ui/             # Shared UI primitives
├── data/               # Projects, testimonials, site config
├── i18n/               # Language config, dictionaries, server helpers
├── portfolio/          # /portfolio route
├── layout.tsx
├── page.tsx            # Home page
├── opengraph-image.tsx
├── robots.ts
└── sitemap.ts
```

## Getting started

**Requirements:** Node.js 20+

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable               | Required | Description                                                   |
| ---------------------- | -------- | ------------------------------------------------------------- |
| `RESEND_API_KEY`       | Yes      | API key used by the contact form to send email                |
| `NEXT_PUBLIC_SITE_URL` | No       | Public URL for canonical links and the sitemap (defaults to `https://creatifylabs.studio`) |

### Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm run start` | Serve the production build   |
| `npm run lint`  | Run ESLint                   |
