# thiru.site

Thiru's personal website: who I am, the domains I've built systems for, and my writing.

- **Framework:** [Next.js](https://nextjs.org/) 16 (App Router) with MDX
- **Styling:** [Tailwind CSS](https://tailwindcss.com) v4
- **Deployment:** [Vercel](https://vercel.com)

What's planned and in progress: [`docs/roadmap.md`](docs/roadmap.md) and
[GitHub Issues](https://github.com/Thirunavukkarasu/thiru.site/issues).

## Running locally

Requires Node.js 20.9+ and [pnpm](https://pnpm.io/).

```bash
git clone https://github.com/Thirunavukkarasu/thiru.site.git
cd thiru.site
pnpm install
pnpm dev
```

Environment variables are optional; see [`.env.example`](.env.example).

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server on http://localhost:3000 |
| `pnpm build` | Production build, then generates `sitemap.xml` and `robots.txt` |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint |

## Writing a post

Add an `.mdx` file to `content/` with front matter:

```mdx
---
title: "Post title"
publishedAt: "2026-11-28"
summary: "One line for the Writing list and search results."
image: "/images/posts/optional-cover.png"
---
```

The file name becomes the URL: `content/my-post.mdx` is served at `/writing/my-post`.

## Vercel

```bash
npm i -g vercel@latest
vercel login
vercel link
vercel env pull .env.local
```

Pushes to `main` deploy to production; every other branch gets a preview deploy.

## Reusing this code

The code is yours to learn from, but the writing, photos and personal details
are mine. Please replace them before publishing your own copy.
