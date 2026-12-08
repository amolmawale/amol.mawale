# Amol Mawale

Personal portfolio for Amol Mawale, a senior backend developer based in Navi Mumbai. The site is a multi-page Next.js application with motion graphics on the home page and dedicated routes for About, Education, Experience, Skills, Projects, Blogs, Credentials, and Contact. Public copy comes from the data files in `src/data` and from MDX files in `content/blogs`. Content is sourced from the verified resume in `public/resume`.

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

The dev and build scripts use Webpack, which also works when the native Next.js compiler cannot load.

Open [http://localhost:3000](http://localhost:3000).

Other checks:

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

## Update your profile

Edit `src/data/profile.ts`.

- `tagline`, `introduction`, and `about` are the public sentences. Keep them limited to facts you want to publish.
- `details` is an optional list of labeled notes, such as interests or current learning. Leave it empty to hide the list.
- `photo`: put a file in `public/images/profile` and set the path, for example `"/images/profile/amol.jpg"`. Leave `""` to keep the initials monogram.
- `resume`: put a PDF in `public/resume` and set the path, for example `"/resume/amol-dilip-mawale.pdf"`. Leave `""` to hide the download button.
- `instagram`: personal Instagram URL.
- `agencyInstagram`: Code and Kala agency Instagram URL for collaborations. Leave either as `""` to hide that link.

Keep profile copy aligned with verified records in the experience, skills, projects, education, and certifications data files.

## Add skills

Edit `src/data/skills.ts`. Each category has a `skills` array. An empty category is hidden. The whole Skills section stays hidden until at least one skill is added.

```ts
{ name: "TypeScript", url: "https://www.typescriptlang.org" }
```

Use `url: ""` when you do not want a link. The site does not show proficiency bars. Until skills are added, `/skills` explains that nothing has been published yet.

## Add projects

Edit `src/data/projects.ts`. Each project needs a unique lowercase `slug`, such as `"billing-dashboard"`. That slug becomes `/projects/billing-dashboard`.

Leave `github`, `demo`, or `thumbnail` as `""` to hide that link or image. Put images in `public/images/projects`. Until a valid project exists, `/projects` stays empty of invented work.

## Add experience

Edit `src/data/experience.ts`. Add one object per role. Use a start date such as `"2024-06"` or `"March 2024"`. Leave `endDate` as `""` for a current role. Until records exist, `/experience` stays empty of invented roles.

## Add certifications and other records

Edit `src/data/certifications.ts`. The groups are certifications, courses, achievements, hackathons, awards, open source, and technical accomplishments. A group appears only when it has a record with a title. Leave `url` and `image` empty when you do not have them. Certificate images go in `public/images`.

Education is already recorded in `src/data/education.ts`. Add another qualification only when it is verified. Do not invent grades or awards.

## Write and publish a blog post

1. Create a file in `content/blogs`, for example `content/blogs/understanding-react.mdx`.
2. Use lowercase hyphenated file names.
3. Start the file with frontmatter:

```md
---
title: "Understanding React"
description: "An introduction to React."
date: "2026-01-10"
category: "Development"
tags:
  - React
  - Web Development
featured: false
coverImage: "/images/blogs/react.png"
author: "Amol Mawale"
published: false
---
```

4. Write the article in Markdown under the frontmatter. You can use headings, lists, quotes, tables, images, and fenced code blocks.
5. Keep `published: false` while drafting. Only `published: true` articles appear on the site, in navigation, and in the sitemap.
6. Put cover images in `public/images/blogs`.
7. Commit the file and push to GitHub. On Cloudflare, that push starts a new deployment when Git is connected.

`content/blogs/sample-article.mdx` is an unpublished formatting sample. It is not shown on the site. Delete it when you no longer need the example.

Article pages include a table of contents, reading progress, syntax highlighting, copyable code blocks, related posts, previous and next links, and share links.

## Change the theme

The site starts in dark mode. The header control switches between light, dark, and system preference. The choice is stored in this browser. Tokens live in `src/app/globals.css`.

## Set the public URL

Copy `.env.example` to `.env.local` for local development.

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

This value is used for canonical links, Open Graph URLs, the sitemap, and share links. Do not commit `.env.local`.

If `NEXT_PUBLIC_SITE_URL` is empty, local development uses `http://localhost:3000`. On Cloudflare Pages, `CF_PAGES_URL` is used until you set the variable. For Workers, set `NEXT_PUBLIC_SITE_URL` explicitly.

## Contact form

With no endpoint configured, the form validates the fields and opens the visitor's email app addressed to amolmawale813@gmail.com. It does not claim the message was delivered.

To post the form to a service, set a public endpoint that accepts JSON `{ "name", "email", "subject", "message" }`:

```bash
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

Do not put private API keys in `NEXT_PUBLIC_` variables. Add the same variable in the Cloudflare project settings for production.

## Deploy to Cloudflare

This project uses **OpenNext** (`@opennextjs/cloudflare`) on Cloudflare Workers.

### Workers Builds commands

Your log showed the failure clearly:

```text
Executing user build command: npm run build
> next build --webpack
...
ERROR Could not find compiled Open Next config, did you run the build command?
```

Cloudflare was running plain Next.js only. In this repo, `npm run build` now runs OpenNext, and `open-next.config.ts` tells OpenNext to compile Next via `npm run build:next` (so it does not loop).

In the Cloudflare dashboard → your Worker → **Settings** → **Build**:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Push these repo changes, then redeploy. You should see `OpenNext — Cloudflare build` in the logs before `wrangler deploy`.

The Worker name in `wrangler.jsonc` must match the Cloudflare Worker (`my-portfolio`), including the `WORKER_SELF_REFERENCE` service binding.

### First-time setup checklist

1. Push this repository (including `wrangler.jsonc` and `open-next.config.ts`) to GitHub.
2. Connect the repo in Cloudflare Workers Builds.
3. Set the Build / Deploy commands as in the table above.
4. In **Build variables and secrets**, set `NEXT_PUBLIC_SITE_URL` to your Worker URL or custom domain (no trailing slash).
5. Set `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` only if you use a form service.
6. Redeploy.

Local deploy (optional):

```bash
npm run deploy
```

The OpenNext bundler may print warnings such as `equals-negative-zero` or `direct-eval`. Those come from dependencies and are usually safe to ignore unless the deploy ends with an Error.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS, Motion, MDX, and deployment on Cloudflare. Personal records are static data. There is no database in this version.
