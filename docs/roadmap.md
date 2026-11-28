# thiru.site roadmap

thiru.site is Thiru's personal website: who he is, the business domains he has
built systems for, and his writing. It is a Next.js + MDX site on Vercel.

The roadmap says **why and in what order**. The work itself lives in
[GitHub Issues](https://github.com/Thirunavukkarasu/thiru.site/issues), one
milestone per phase. Only the current phase is planned in detail.

**Lost track of what's next?** Read **Next steps** below, or open the
[current milestone](https://github.com/Thirunavukkarasu/thiru.site/milestone/2).
Issues labelled `owner-only` need you (accounts, writing, decisions); the rest
Claude can pick up.

Direction: keep the site simple and personal, in Thiru's own voice.
[leerob.com](https://leerob.com/) is loose inspiration only, not a template to
copy.

## Next steps

Updated 28 Nov 2026, as Phase 3 starts.

**Claude, in this order:**

1. #24 Navigation: Home · Work · Writing · About, footer for the rest (with
   #6, Guestbook removed).
2. #25 Case study: BYJU's Loan Aggregator Platform. Built from the interview
   deck and resume; Claude asks only for the gaps.
3. #27 Writing section, with the note on how posts are written.
4. #26 The other case studies: BYJU's team growth, Kalvium, Eternz, Mantys.
5. #12 and #13: move old posts to MDX; fix the typo'd slug.

**You, any time:**

- #8 Google Search Console: verify thiru.site and submit the sitemap
  (Claude can help through the browser).
- #15 Talk through a first post; any topic from the list on that issue.
- Later: your books and favourite quotes (#28).

| Phase | Status | Milestone |
|---|---|---|
| 1 — Foundation | Done | [Phase 1](https://github.com/Thirunavukkarasu/thiru.site/milestone/3?closed=1) |
| 2 — Back to a clean build | Done except #8 | [Phase 2](https://github.com/Thirunavukkarasu/thiru.site/milestone/1) |
| 3 — Work and writing | **Now** | [Phase 3](https://github.com/Thirunavukkarasu/thiru.site/milestone/2) |
| 4 — Personal corner | Later | [Phase 4](https://github.com/Thirunavukkarasu/thiru.site/milestone/4) |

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

## Phase 2 — Back to a clean build (done except #8)

**Goal:** the site builds on current dependencies, has no dead or placeholder
pages, and says who Thiru is today.

Delivered (28 Nov 2026):

- Next 16 / React 19 upgrade; blog posts no longer fail (#4, #16).
- Repo docs: README, `.env.example`, `CLAUDE.md` (#11, #19).
- Custom 404; view counter and dead components removed (#5, #7, #10, #20).
- Bio, role and experience from the 2026 resume (#9, #23).
- Guestbook stub removed (#6, with #24).

Still open: #8 Google Search Console.

## Phase 3 — Work and writing (now)

**Goal:** the site answers what interviewers keep asking (what did you build,
what problems did you solve, what are you proudest of), and Thiru writes
regularly in his own voice.

**Exit criteria:**

- [ ] Navigation is Home · Work · Writing · About; old URLs redirect (#24)
- [ ] The loan platform case study is live, with an interactive loan journey
      and an architecture diagram (#25)
- [ ] Case studies for BYJU's team growth, Kalvium, Eternz and Mantys (#26)
- [ ] The Writing section explains how posts are written, and a first new post
      is published (#27, #15)
- [ ] Old posts are MDX and the typo'd slug is fixed (#12, #13)

**Issues:**

| Issue | Who | Size | Depends on |
|---|---|---|---|
| #24 Navigation: Home · Work · Writing · About; footer | Claude | M | — |
| #25 Case study: BYJU's Loan Aggregator Platform | Claude drafts, you fill gaps | L | #24 |
| #26 Case studies: team growth, Kalvium, Eternz, Mantys | Claude drafts, you review | L | #25 |
| #27 Writing section: essays and notes | Claude | M | #24 |
| #15 Writing cadence, topics and first post | You talk, Claude drafts | S | #27 |
| #12 Move the migrated posts to MDX | Claude | M | #24 |
| #13 Fix the typo'd post slug with a redirect | Claude | S | #12 |

**How case studies are written:** context → problem → constraints → what I did
→ architecture → outcome → what I'd do differently. Diagrams are drawn
natively (SVG), not copied from the interview deck, whose screens are
illustrative mock-ups. Facts come from the resume; nothing confidential beyond
a high-level view.

**How posts are written:** Thiru talks through his thoughts; Claude drafts in
his words, fixing only grammar and order, never adding facts or opinions; Thiru
reads every post before it goes out.

**Not in this phase:** books and quotes, RSS, redesign.

## Phase 4 — Personal corner (later)

Personal reference pages, linked from the footer rather than the navbar:

- #28 Books he has read, and favourite quotes
- Ideas: RSS feed, Open Graph images per post
