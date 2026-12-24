# Draft To Brand

The website of **Draft To Brand**, a digital marketing and brand management agency from Bangladesh.

- **Live site:** [drafttobrand.com](https://drafttobrand.com)
- **Built with:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Hosted on:** Vercel

People get the normal website. AI assistants such as ChatGPT, Claude and Perplexity get the same content as clean Markdown, from the same addresses. See [Two versions of every page](#two-versions-of-every-page).

> This Next.js version differs from older ones. Read the matching guide in `node_modules/next/dist/docs/` before changing how something works.

## Contents

- [Quick start](#quick-start)
- [Environment variables](#environment-variables)
- [Setting up Turnstile](#setting-up-turnstile)
- [Two versions of every page](#two-versions-of-every-page)
- [Contact form](#contact-form)
- [Case studies and the dashboard](#case-studies-and-the-dashboard)
- [Free tools](#free-tools)
- [Project structure](#project-structure)
- [How to change common things](#how-to-change-common-things)
- [Commands and checks](#commands-and-checks)
- [Security](#security)
- [Performance and accessibility](#performance-and-accessibility)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## Quick start

You need Node.js 20.9 or newer, and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The public pages work without any real values in `.env`. Fill in only what you need: SMTP to send contact emails, and MongoDB, Cloudinary and the admin values to use the dashboard.

## Environment variables

Every variable is explained in [`.env.example`](.env.example). Copy it to `.env`, which git ignores.

| Variable | Needed for | Without it |
|---|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Contact form emails | The form shows an error and nothing is sent |
| `SMTP_FROM` | Sending from another address. The address only, without a name | Sends from `SMTP_USER` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Showing the human check on the contact form | No check is shown |
| `TURNSTILE_SECRET_KEY` | Verifying that check on the server | The form accepts everyone and logs a warning |
| `MONGODB_URI` | Case studies from the dashboard, brand audit results | Only the case studies in `src/lib/data.ts` show, audit results are not saved |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` | Logging in to `/admin` | Login says it is not configured |
| `ADMIN_NAME` | The name shown in the dashboard | Shows "Admin" |
| `AUTH_SECRET` | Signing the login cookie, at least 32 characters | Nobody can log in |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Uploading images in the dashboard | Uploads fail |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 | Google Analytics is off |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel | The pixel is off |

Good to know:

- `NEXT_PUBLIC_` variables are visible in the browser and are fixed at build time. Never put a secret there, and redeploy after changing one.
- `.env.local` wins over `.env` when both set the same name. `vercel env pull` writes to `.env.local`.
- `VERCEL_OIDC_TOKEN` is written by the Vercel CLI. The app does not read it.

## Setting up Turnstile

Turnstile is Cloudflare's free replacement for CAPTCHA. Most visitors pass without clicking anything. The site does not have to be hosted on Cloudflare.

1. Log in at [dash.cloudflare.com](https://dash.cloudflare.com) and open **Turnstile**.
2. Add a widget. Pick the **Managed** mode and add the hostname `drafttobrand.com`.
3. Copy the **site key** to `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and the **secret key** to `TURNSTILE_SECRET_KEY` in Vercel.
4. Redeploy, because the site key is fixed at build time.

Set both keys together. With only the secret key, every message is refused. With only the site key, the check is shown but never verified.

For local work, keep the test keys from `.env.example`. They work on `localhost`. Cloudflare has [other test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) that always fail, to try the error message.

## Two versions of every page

| Who opens the page | What they get |
|---|---|
| People in a browser | The website |
| Googlebot, Bingbot, Applebot, link previews (Facebook, WhatsApp, LinkedIn) | The website |
| AI browsers that click and fill in forms | The website |
| GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User and the others in `aiReaders` | Markdown |
| Anything that sends `Accept: text/markdown` | Markdown |

### How it works

1. `rewrites()` in [`next.config.ts`](next.config.ts) looks at the `User-Agent` and `Accept` headers of every page request.
2. AI readers are sent to [`src/app/md/[[...path]]/route.ts`](src/app/md/[[...path]]/route.ts). The address does not change.
3. [`src/lib/markdown.ts`](src/lib/markdown.ts) writes the page from the same data the website uses, so prices, services and results match. It is refreshed every 60 seconds.

People never wait for this: there is no check screen and no extra JavaScript.

Anyone can read the Markdown version by adding `.md` to an address, for example `/services.md` or `/case-studies/ultimate-tooth-station.md`. The home page version is at `/llms.txt`.

### Why there is no Turnstile screen in front of the pages

- Turnstile needs a browser that runs JavaScript. Most AI crawlers do not, so they would see the check and never reach the Markdown.
- Googlebot would be stopped too, and the pages would drop out of search. Google's AI answers are built from the same crawl.
- Every visitor, including people who come from an ad, would wait before seeing anything.

### Rules to keep

- Both versions must say the same thing. Showing bots something different from what people see is called cloaking, and search engines punish it.
- Do not add Googlebot or Bingbot to `aiReaders`.
- A header can be faked, so this decides the format only. Never use it to protect something.

Search engines that get the website also read structured data (JSON-LD): the company in `src/app/layout.tsx`, the common questions in the pricing page and an `Article` in each case study.

### Try it

```bash
curl -A "GPTBot/1.3" https://drafttobrand.com/pricing
```

```bash
node scripts/check-ai-markdown.mjs https://drafttobrand.com
```

## Contact form

1. The browser checks the fields with [`contact-schema.ts`](src/lib/contact-schema.ts) and gets a token from Turnstile.
2. [`/api/contact`](src/app/api/contact/route.ts) checks the fields again, then asks Cloudflare whether the token is real ([`turnstile.ts`](src/lib/turnstile.ts)).
3. Two emails go out through Nodemailer: the enquiry to `siteConfig.email`, and a confirmation to the sender.

If Cloudflare says no or cannot be reached, nothing is sent, and the visitor is asked to try again or use WhatsApp. What they typed stays in the form.

## Case studies and the dashboard

Log in at `/login`. The dashboard at `/admin/case-studies` creates, edits, publishes and deletes case studies, which are stored in MongoDB.

The case studies in `src/lib/data.ts` always show. Publishing one with the same slug in the dashboard replaces the built-in one on `/case-studies`. `/work` always shows the built-in ones.

To set the password:

```bash
node scripts/hash-password.mjs "your-password"
```

Put the printed value in `ADMIN_PASSWORD_HASH`.

### Uploading a case study as a `.md` file

Drop a `.md` file on the editor and it fills in the form. Front matter is the surest way:

```md
---
title: From zero online presence to booked patients
client: The Ultimate Tooth Station
industry: Dental clinic
year: 2025
summary: Two sentences about the result.
metrics:
  - 45+ monthly appointment inquiries
  - 6.8% post engagement rate
---

## Where they started

The full story goes here.
```

Without front matter, the first heading becomes the title, the first paragraph becomes the summary, lines like `**Client:** Name` fill their field, and a "Key numbers" list or table becomes the metrics.

## Free tools

Both work in English and Bangla (`?lang=bn`).

- `/tools/pricing-calculator` works out a selling price and the most an ad sale can cost.
- `/tools/brand-audit-checklist` asks 15 questions, gives a score out of 100 and saves the result with the visitor's phone number in MongoDB.

## Project structure

```
src/
  app/
    (home)/            Public pages: home, about, services, work, pricing, contact, tools, case studies
    (admin)/           /login and the /admin dashboard
    api/               contact, brand-audit, case-studies, upload
    md/                The Markdown version of the public pages
    layout.tsx         Fonts, default metadata, company structured data
    globals.css        Colours, fonts, buttons and other shared styles
    robots.ts          /robots.txt
    sitemap.ts         /sitemap.xml
  components/          Grouped by page, plus layout/, shared/ and admin/
  lib/
    site.ts            Name, address, contact links, menu links
    data.ts            Services, prices, FAQ, testimonials, numbers, built-in case studies
    tools.ts           The list of free tools
    markdown.ts        Writes the Markdown pages for AI readers
    turnstile.ts       Verifies the human check with Cloudflare
    metadata.ts        Title, description and share image for each page
    case-study-*.ts    Case study rules, database access and .md import
    auth/              Login, session cookie, rate limit
    db/                MongoDB connection
    email/             SMTP and the email design
  models/              MongoDB models
  proxy.ts             Sends visitors without a session away from /admin
scripts/               Password hash and the two checks
next.config.ts         AI routing, security headers, image hosts, redirects
```

## How to change common things

| To change | Edit |
|---|---|
| Services, prices, FAQ, testimonials, home page numbers, client names | `src/lib/data.ts`. Both versions of the site update |
| Email, WhatsApp, Calendly, social links, menu | `src/lib/site.ts` |
| Which AI readers get Markdown | `aiReaders` in `next.config.ts` |
| Colours, fonts, buttons | `src/app/globals.css` |

**Adding a page:** create it in `src/app/(home)/`, use `pageMetadata()` for its title, add it to `staticRoutes` in `src/app/sitemap.ts`, and add it to `pages` in `src/lib/markdown.ts`. Until the last step is done, AI readers get a 404 for that page.

**Adding a free tool:** add it to `src/lib/tools.ts`, then to `toolComponents` in `src/app/(home)/tools/[slug]/page.tsx` and `previews` in `src/app/(home)/tools/page.tsx`. Its Markdown page appears by itself.

**Adding an outside script, image host or iframe:** allow it in the `Content-Security-Policy` in `next.config.ts`, or the browser will block it.

## Commands and checks

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site for development |
| `npm run build` | Builds for production and checks types |
| `npm run start` | Serves the build. Run `build` first |
| `npm run lint` | Runs ESLint |
| `node scripts/check-ai-markdown.mjs http://localhost:3000` | Checks that AI readers get Markdown and everyone else gets the site. The site must be running |
| `node scripts/check-case-study-import.mjs` | Checks the case study `.md` reader |
| `node scripts/hash-password.mjs` | Makes the admin password hash |

## Security

- A Content Security Policy and other security headers are set for every route in `next.config.ts`.
- Every API route checks its input with Zod on the server.
- Admin pages, actions and API routes each check the session themselves (`src/lib/auth/dal.ts`). `proxy.ts` is only the first filter.
- Login allows 5 wrong tries, then waits 15 minutes. The count is kept in memory, so it starts again when the server restarts.
- Uploads accept images up to 5 MB, from the admin only.

## Performance and accessibility

- Headlines never start at `opacity: 0`, because that delays Largest Contentful Paint.
- The brand red `#ff3131` is too light for small text on white. Use `--color-primary-text` (`#c92a2a`) there.
- The logo is served from `public/logo.png`, not from the 900 KB original on Cloudinary.
- Optimised images are cached for a year, because Cloudinary addresses change when the image does.
- Turnstile loads on the contact page only.
- Animations respect the "reduce motion" setting.

## Deployment

Pushing to the production branch deploys on Vercel. Before the first deploy:

1. Add the variables above in **Project Settings > Environment Variables**.
2. Use real Turnstile keys, not the test keys.
3. Allow the server's IP addresses in MongoDB Atlas under **Network Access**.

After a deploy, run `node scripts/check-ai-markdown.mjs https://drafttobrand.com` and send yourself one message through the contact form.

If the domain is ever put behind Cloudflare, check that **Block AI bots** is off, or AI assistants will not reach the site at all.

## Troubleshooting

| Problem | Likely cause |
|---|---|
| "The security check did not pass" on every message | The two Turnstile keys are from different widgets, or only the secret key is set |
| The Turnstile box shows an error | The hostname is not in the widget's list in Cloudflare |
| The Turnstile box says "For testing only" | The test site key is still in use |
| "Could not send your message right now" | SMTP values are wrong. The server log has the reason |
| "Login is not configured yet" | `ADMIN_EMAIL` or `ADMIN_PASSWORD_HASH` is missing |
| A new case study does not show | It is still a draft, or less than a minute has passed |
| An AI assistant still quotes old information | It keeps its own copy until its next visit |
