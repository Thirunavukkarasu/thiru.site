# thiru.site

Thiru's personal website. Next.js 16 (App Router) + MDX + Tailwind CSS v4, on
Vercel. Package manager: pnpm. Node 20.9+.

## Direction

- **Simple and personal.** Plain, text-first pages in Thiru's own voice.
  [leerob.com](https://leerob.com/) is loose inspiration only: don't copy its
  sections, wording or layout.
- The site started from a template; leftovers (e.g. another person's name in
  metadata) are bugs to remove, not patterns to follow.
- Don't invent facts about Thiru (role, employer, years, projects). Ask.
- Design rules live in [`.cursorrules`](.cursorrules): minimal, compact,
  content-first, `prose` for content pages, `simple-list` for lists, no
  redundant h1 when the navbar already names the page, mobile-first.

## Planning

- [`docs/roadmap.md`](docs/roadmap.md) says why and in what order; its
  **Next steps** section is the to-do list. Keep it current when issues close.
- Work lives in GitHub Issues, one milestone per phase. Labels: `type:*`,
  `area:*`, `size:S|M|L`, `ready` (groomed, unblocked), `owner-only` (needs
  Thiru: accounts, writing, decisions).
- New issues use the existing layout: Goal, Phase/Depends on, Acceptance
  criteria, Out of scope, Notes, Verification.

## Workflow

- Small issues go together in one branch and PR (one `Closes #n` line per
  issue); give a size:M+ issue its own PR. Add the PR to the phase milestone.
- `main` requires an approving review, which the owner can't give on their own
  PRs; Thiru merges with an admin override. Never push straight to `main`.
- Pushes to `main` deploy to production on Vercel; branches get previews.
- UI changes: embed screenshots in the PR body via the image-only
  `pr-screenshots` branch (`pr-<number>/<file>.png`).

## Commands

```bash
pnpm dev     # http://localhost:3000
pnpm build   # also runs next-sitemap (postbuild); rewrites public/sitemap.xml
pnpm lint    # eslint . (flat config; `next lint` no longer exists)
```

Before opening a PR: `pnpm build` and `pnpm lint` pass, and the changed pages
render under `pnpm start`.

## Layout

- `src/app/` pages; `src/components/` shared UI; `src/lib/` helpers.
- `content/*.mdx` blog posts (front matter: `title`, `publishedAt`, `summary`,
  optional `image` under `/images/posts/`), read by `src/app/db/blog.ts`,
  rendered at `/writing/[slug]`.
- `src/app/writing/migrated/` nine older posts as TSX pages (moving to MDX: #12).
- `src/app/work/` case studies and domain pages. Old `/blog` and `/domains`
  URLs redirect in `next.config.mjs`.
- Navbar: Home · Work · Writing · About. Secondary pages (Uses, later Books and
  Quotes) go in `src/components/footer.tsx`, not the navbar.
- Don't put images under `public/blog/` or `public/domains/`: redirects run
  before static files, so those paths would redirect.
- Styles: `src/app/globals.css` only. Tailwind v4 theme is in `@theme` there;
  there is no `tailwind.config.*`. `prose` is hand-written CSS, not the
  typography plugin.

## Gotchas

- Next 15+: `params` is a Promise. Type it and `await` it; `any` hides the bug.
- There is no database. The KV view counter was removed (#5) after its dead
  store took posts down; Vercel Analytics covers visits. Don't add a runtime
  dependency that can fail a page render.
- Env vars are optional; see `.env.example`. Never commit `.env*.local`.
