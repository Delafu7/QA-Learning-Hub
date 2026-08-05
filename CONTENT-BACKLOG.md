# Content Backlog

Internal notes on what's shipped and what's still open for this repo's content and
tooling. Not to be confused with the site's own user-facing [Learning
Roadmap](docs/roadmap/index.mdx) track, which is a course-progression guide for learners,
not a project backlog.

## Shipped

- Full English content across 10 tracks: Getting Started, Learning Roadmap, Testing
  Fundamentals, QA Process & Craft, Test Automation Foundations, Playwright (5 levels, noob
  → pro), API Testing, Tools & Technology Landscape, Milestones & Challenges, Reference.
- Custom MDX components: `Callout`, `Quiz`, `Checklist`, `GoodBad`, `LevelBadge`,
  `TimeEstimate`, `MilestoneCard`/`MilestoneGrid`, `RoadmapStageProgress`, and a
  localStorage-backed progress tracker.
- 20 hands-on milestones (M01–M20), each tagged with the Learning Roadmap stage it belongs
  to and surfaced via a per-stage progress breakdown on the Milestones index page.
- i18n for Spanish and French: every page on the site, in every track, is fully translated
  in all three languages — no stub/in-progress pages remain anywhere under `i18n/`. A CI
  step fails the build if that ever regresses.
- Dark/light mode, Mermaid diagrams, local search (no third-party service), tabbed code
  blocks.
- CI (typecheck, markdownlint, Prettier, spellcheck, three-locale build, translation-stub
  guard) and CD (GitHub Pages via Actions) on every push to `main`.

## Not yet done

- **A 4th language.** Not planned near-term, but the i18n structure (locale-lookup map for
  milestone data, translate-as-you-add workflow) generalizes to any additional locale.
- **Visual regression baseline images.** The visual-regression page (Playwright Level 3)
  explains `toHaveScreenshot()` conceptually but doesn't ship committed baseline images,
  since those are inherently OS/browser-render-specific and would need to be generated in
  CI rather than authored by hand.
- **Search quality tuning.** `@easyops-cn/docusaurus-search-local` works out of the box;
  revisit indexing options (e.g. per-locale index weighting) if search results feel off
  once there's real usage to observe.
- **Keeping the Tools & Technology Landscape track current.** Each page carries a "Last
  reviewed" line deliberately, since tool landscapes shift — revisit periodically rather
  than treating it as a one-time write.

## Explicitly out of scope

- A blog (`blog: false` in `docusaurus.config.ts` — this is a reference/course site, not a
  place for dated posts).
- Hosted/algolia search (kept local and free, per the original design goal).
- A custom domain (the site is served from `github.io/QA-Learning-Hub/`; revisit only if
  that changes).
