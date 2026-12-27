# Rahmat Hidayat — Portfolio

Personal portfolio for Rahmat Hidayat, a Software Developer focused on backend development with C#, ASP.NET Core, and SQL Server. Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Zod, React Hook Form, and Resend.

## Getting started

Requires Node.js 20.9+ (built and tested on Node 24).

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key used by `POST /api/contact` (server only). |
| `CONTACT_EMAIL` | Inbox that receives contact-form messages. |
| `CONTACT_FROM_EMAIL` | Sender shown in the email. Defaults to `Portfolio Contact <onboarding@resend.dev>`. In production, use an address on a domain verified in Resend. |
| `NEXT_PUBLIC_SITE_URL` | Public origin used for metadata, canonical URLs, Open Graph, sitemap, and robots. Set this to the final Vercel/custom-domain URL. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email shown on the site and used for the "Ask for a walkthrough" mailto link. |
| `NEXT_PUBLIC_GITHUB_URL` | Public GitHub profile URL. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Public LinkedIn profile URL. |

`.env.local` is git-ignored. Set the same variables in the Vercel project before deploying.

## Before publishing

The implementation is complete, but several personal facts and assets were not supplied. Replace these placeholders first:

1. **Contact and social links** — set a real `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, and `NEXT_PUBLIC_SITE_URL` in `.env.local` and in Vercel. The defaults are `hello@rahmathidayat.example` and the GitHub/LinkedIn home pages.
2. **Project links** — every project in `src/data/projects.ts` currently uses `GITHUB_PLACEHOLDER` (`https://github.com/`) as its `githubUrl`, so the GitHub buttons open GitHub's home page. Replace each with the real repository URL or set the field to `undefined`/remove it, which switches the UI to "Repository link available on request." Add `demoUrl` only for live demos that actually exist. No project currently has a live demo.
3. **Project case-study copy** — overviews, problem statements, feature lists, responsibilities, technical implementation, and challenges in `src/data/projects.ts` were written from the technology stacks in `prd.md`. Confirm they accurately describe the real work before sharing the site.
4. **Education** — confirm the degree (`Sarjana Komputer (S.Kom.)`) and study period (`2021 — 2025`) in `src/data/education.ts` against the diploma. Both are drafted placeholders.
5. **Portrait and generated assets** — the home and about portraits use the real photo cutouts `public/profile/rahmat-hidayat.webp` (color) and `public/profile/rahmat-hidayat-aura.webp` (black-and-white aura layer), both 946×883 transparent WebP files derived from the supplied PNGs. `public/profile/fiixxijxixi.png` and `public/profile/bw baru.png` are the untouched source files. The remaining assets were generated locally with headless Edge from mock layouts:
   - `public/projects/*/cover.png` and the project screenshots in `public/projects/*/*.png` are mock UI screens, not captures of the actual applications.
   - `public/images/og.png` is a generated social preview.
   - `public/cv/Rahmat-Hidayat-CV.pdf` is generated from `scripts/assets/cv.mjs`. It contains the placeholder email, generic `github.com` / `linkedin.com` labels instead of profile links, and no project hyperlinks. Edit that file and run `npm run assets` to regenerate it.

   To swap in real assets, either overwrite the files in `public/` (keep the paths in `src/data/projects.ts` and `src/data/profile.ts` in sync) or edit the generators in `scripts/` and run `npm run assets`. `npm run assets` still writes an unused illustrated `public/profile/rahmat-hidayat.png` and does not regenerate the real portrait WebPs. Keep project screenshots near 1440×900 and covers near 1600×1000 for the layouts to stay sharp.

## Contact form

`POST /api/contact` accepts JSON with `name`, `email`, `subject`, `message`, and the optional honeypot field `website`.

- Zod validation runs on both the client and the server.
- Only `application/json` is accepted; bodies over 16 KB are rejected.
- In-memory rate limit: 5 requests per 10 minutes per `x-forwarded-for` / `x-real-ip` address. On Vercel this is per warm serverless instance, not a global quota; use a shared store such as Upstash Redis if you need enforcement across instances.
- Spam protection: hidden `website` honeypot (silently reports success) and rejection of messages containing more than two `http(s)://` links.
- Messages are sent through Resend with HTML escaping. Missing `RESEND_API_KEY` or `CONTACT_EMAIL` returns a generic 500 response and logs the configuration error server-side.

Live email delivery has not been verified because no Resend credentials were provided. Test one real submission after setting the environment variables, and use a Resend-verified sender domain for production.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create the production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Run `tsc --noEmit`. |
| `npm test` | Run validation and rate-limit tests with `node --test`. |
| `npm run assets` | Regenerate the placeholder portrait, covers, screenshots, OG image, and CV using headless Edge/Chrome. Requires a Chromium browser (Edge is auto-detected; set `EDGE_PATH` if needed). |

## Routes

- `/` — hero, about preview, featured projects, skills overview
- `/about` — profile, skills by category, education
- `/projects` — all projects with category filtering
- `/projects/[slug]` — project case study with screenshots, links, and next project
- `/contact` — contact channels and form
- `POST /api/contact` — contact form handler
- `/sitemap.xml`, `/robots.txt`, `/icon.svg`

## Structure

```text
public/                  generated images, screenshots, and CV
scripts/
  generate-assets.mjs    portrait, covers, OG image
  generate-assets-part2.mjs
  assets/                mock screenshots and CV generator
src/
  app/                   routes, API route, sitemap, robots
  components/            layout, home, about, projects, contact, ui
  data/                  profile, projects, skills, education
  lib/                   metadata, Resend, rate limit, validation, site config
  types/                 shared TypeScript types
tests/                   contact validation and rate-limit tests
```

## Deploying to Vercel

1. Push the repository to GitHub. `.env.local` stays ignored; `.env.example` is committed as a template.
2. Import the repository in Vercel and add the environment variables from the table above.
3. Deploy, then set `NEXT_PUBLIC_SITE_URL` to the production URL (or custom domain) and redeploy so canonical URLs, Open Graph URLs, and the sitemap use the final origin.
4. Submit a real contact-form message from the deployed site to confirm Resend delivery.

Deployment, GitHub push, and live Resend delivery have not been performed or verified from this workspace.
