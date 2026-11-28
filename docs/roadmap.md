# thiru.site roadmap

thiru.site is Thiru's personal website: who he is, the business domains he has
built systems for, and his writing. It is a Next.js + MDX site on Vercel.

The roadmap says **why and in what order**. The work itself lives in
[GitHub Issues](https://github.com/Thirunavukkarasu/thiru.site/issues), one
milestone per phase. Only the current phase is planned in detail.

**Lost track of what's next?** Open the
[current milestone](https://github.com/Thirunavukkarasu/thiru.site/milestone/1)
and pick the first open issue labelled `ready` from the suggested order below.
Issues labelled `owner-only` need you (accounts, writing, decisions); the rest
Claude can pick up.

Direction: keep the site simple and personal, in Thiru's own voice.
[leerob.com](https://leerob.com/) is loose inspiration only, not a template to
copy.

## Next steps

Updated 28 Nov 2026, after #4 merged (#16).

**Claude, in this order:**

1. #11 Housekeeping: README, `.env.example`, `CLAUDE.md` (so every later
   session starts with the rules).
2. #7 Custom 404 page.
3. #10 Fix the newsletter block.
4. #5 View counter, once you decide keep or drop.

**You, any time (no code needed):**

- #5 Keep the view counter (new Upstash store on Vercel) or drop it?
- #6 Remove the Guestbook stub, or keep it for Phase 4?
- #9 Send your current title, company, years of experience and a one-line
  pitch.
- #8 Verify thiru.site in Google Search Console and submit the sitemap.

Phase 2 is done when all eight issues are closed; then Phase 3 gets groomed.

| Phase | Status | Milestone |
|---|---|---|
| 1 — Foundation | Done | [Phase 1](https://github.com/Thirunavukkarasu/thiru.site/milestone/3?closed=1) |
| 2 — Back to a clean build | **Now** | [Phase 2](https://github.com/Thirunavukkarasu/thiru.site/milestone/1) |
| 3 — Content and reach | Next | [Phase 3](https://github.com/Thirunavukkarasu/thiru.site/milestone/2) |
| 4 — Extras | Later | — |

---

## Phase 1 — Foundation (done)

**Goal:** a fast, minimal personal site that introduces Thiru and hosts his
writing.

Delivered (2024 – Jul 2025), recorded in #17:

- Next.js App Router site on Vercel with Geist fonts and Tailwind CSS (migrated
  to v4 in Jul 2025).
- Home, About, Blog, Domains (OMS, WMS, FMS, LMS, SOS, Data Engineering) and
  Uses pages.
- MDX blog from `content/`, plus nine older posts migrated as pages.
- SEO pass: metadata, Open Graph, JSON-LD, `next-sitemap`, manifest,
  `security.txt` (see [`SEO-IMPROVEMENTS.md`](../SEO-IMPROVEMENTS.md)).
- Vercel Analytics and Speed Insights; a KV-backed view counter.

## Phase 2 — Back to a clean build (now)

**Goal:** the site builds on current dependencies, has no dead or placeholder
pages, and says who Thiru is today.

Why now: `package.json` was upgraded to Next 16 / React 19 but never installed,
and `@vercel/kv` has been retired. Both are broken deploys waiting to happen.
Nothing else should land until the build is trustworthy.

**Exit criteria:**

- [x] `pnpm build` passes on Next 16 and a Vercel preview deploys (#4, merged in #16)
- [ ] Post pages render without depending on the retired KV store (#5; posts no longer fail since #16, keep-or-drop still open)
- [ ] No stub or placeholder pages are publicly reachable (#6, #7)
- [ ] Google Search Console verifies the site and accepts the sitemap (#8)
- [ ] Bio, role and experience are current everywhere (#9)
- [ ] The repo explains itself: README, `.env.example`, `CLAUDE.md` (#11)

**Issues:**

| Item | Issue | Who | Size | Depends on |
|---|---|---|---|---|
| 2.1 | ~~#4 Finish the Next 16 / React 19 dependency upgrade~~ (done, #16) | Claude | M | — |
| 2.2 | #5 Replace the retired `@vercel/kv` view counter (keep or drop) | You decide, Claude builds | S | #4 |
| 2.3 | #6 Decide the Guestbook page: remove the stub or plan it | You | S | — |
| 2.4 | #7 Add a custom 404 page | Claude | S | #4 |
| 2.5 | #8 Verify in Google Search Console; remove placeholder verification codes | You + Claude | S | — |
| 2.6 | #9 Update bio, role and experience across the site | You give facts, Claude edits | S | — |
| 2.7 | #10 Fix the newsletter block: fake count, typo, mobile overflow | Claude | S | — |
| 2.8 | #11 Housekeeping: README, `.env.example`, `CLAUDE.md`, empty folders | Claude | S | — |

Suggested order: see **Next steps** above.

Also decide: PR #3 ("Update README.md", from 2022) is still open. Merge it or
close it as part of #11.

**Not in this phase:** new pages, redesign, new posts.

## Phase 3 — Content and reach (next)

**Goal:** the site is worth visiting again: there's new writing on a regular
cadence, and the Domains pages have real stories behind them.

Rough scope, to be groomed when Phase 2 ends:

- #12 Move the migrated blog posts to MDX, with redirects from the old URLs
- #13 Fix the typo'd post slug with a redirect
- #14 Write domain case studies (split per domain first)
- #15 Set a writing cadence and a five-topic backlog; publish the first new post

## Phase 4 — Extras (later)

Ideas, not commitments:

- Guestbook, if #6 decides to keep it
- Image optimisation and Open Graph images per post
- RSS feed
- Breadcrumbs on domain and blog pages
