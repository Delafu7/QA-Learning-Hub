# Roadmap

## Shipped (v1)

- Full English content across all 8 tracks: Getting Started, Testing Fundamentals, QA
  Process & Craft, Test Automation Foundations, Playwright (5 levels, noob → pro), API
  Testing, Milestones & Challenges (14), Reference.
- Custom MDX components: `Callout`, `Quiz`, `Checklist`, `GoodBad`, `LevelBadge`,
  `TimeEstimate`, `MilestoneCard`/`MilestoneGrid`, and a localStorage-backed progress
  tracker.
- i18n for Spanish and French: Getting Started, all track overviews, all 14 milestones, and
  the glossary fully translated; remaining deep-dive pages stubbed with a translated intro
  and an in-progress notice.
- Dark/light mode, Mermaid diagrams, local search (no third-party service), tabbed code
  blocks.
- CI (typecheck, markdownlint, Prettier, spellcheck, three-locale build) and CD (GitHub
  Pages via Actions) on every push to `main`.

## Not yet done

- **Complete the es/fr deep-dive translations.** Most non-overview pages in
  Testing Fundamentals, QA Process, Automation Foundations, Playwright, API Testing, and
  Reference are currently stubs. Translating these to completion, page by page, is the
  single largest remaining content gap — see [CONTRIBUTING.md](CONTRIBUTING.md#fully-translated-vs-stubbed-pages-i18n)
  for the pattern to follow.
- **A 4th language.** Not planned near-term, but the i18n structure (locale-lookup map for
  milestone data, stub-then-translate workflow) generalizes to any additional locale.
- **More milestones / a "capstone track."** The milestone track ends at M14 (a flaky-suite
  capstone). A natural extension is a second capstone that combines API testing + UI +
  CI end to end in one larger project, for learners who've finished all 14.
- **Visual regression baseline images.** The visual-regression page (Playwright Level 3)
  explains `toHaveScreenshot()` conceptually but doesn't ship committed baseline images,
  since those are inherently OS/browser-render-specific and would need to be generated in
  CI rather than authored by hand.
- **Search quality tuning.** `@easyops-cn/docusaurus-search-local` works out of the box;
  revisit indexing options (e.g. per-locale index weighting) if search results feel
  off once there's real usage to observe.

## Explicitly out of scope

- A blog (`blog: false` in `docusaurus.config.ts` — this is a reference/course site, not a
  place for dated posts).
- Hosted/algolia search (kept local and free, per the original design goal).
- A custom domain (the site is served from `github.io/QA-Learning-Hub/`; revisit only if
  that changes).
