# Contributing to QA Learning Hub

Thanks for considering a contribution. This is a content-heavy educational site, so most of
the guidance below is about writing style and structure, not code.

## Before you start

- For anything beyond a small fix (typo, broken link, small clarification), please open an
  issue first to discuss the change — especially for new pages or milestones, since they
  need to fit the existing track structure and depth.
- Run the local checks below before opening a PR. CI runs the same checks and will fail the
  same way.

```bash
npm install
npm run typecheck
npm run lint:md
npm run format:check
npm run spellcheck
npm run build
```

`npm run format` auto-fixes formatting; `npm run spellcheck` will flag genuine typos and
also unrecognized-but-correct words (proper nouns, jargon) — see
[Spelling](#spelling-and-dictionary) below for how to handle the latter.

## Content style guide

### Voice and structure

- Write for someone who is capable but new to the specific topic — explain the _why_, not
  just the _what_. A page that only lists steps without explaining the reasoning behind them
  doesn't teach anything transferable.
- Prefer concrete examples over abstract description. "A test that hardcodes a fruit name
  won't catch the API returning zero results" beats "hardcoded values reduce test
  robustness."
- Keep prose tight. Long code samples and reference tables are fine; padding a page in the
  hope of it looking more thorough is not.
- Every page ends with a short **Key takeaways** section (3-5 bullets) — the minimum a reader
  should retain even if they skimmed.
- Use a **Common mistakes** section on conceptual pages where there's a well-known failure
  mode worth naming explicitly.

### Technical accuracy

- Don't invent APIs, flags, or behavior from memory, especially for Playwright. If you're
  not certain an API works the way you're describing, check it against the installed
  package's type definitions (`node_modules/@playwright/test`) or the
  [official docs](https://playwright.dev/docs/intro) before writing about it.
- If an example depends on a public demo site or API (e.g. `demo.playwright.dev`,
  `dummyjson.com`, `jsonplaceholder.typicode.com`), verify it's still live and behaves as
  described — third-party demo sites change or shut down. Don't introduce a new external
  dependency for an example without checking it actually works, live, right now.
- Code samples should be realistic enough to run, not pseudocode dressed up as TypeScript.

### Internal links

Always use an absolute path from the site root, without a locale prefix:

```md
[Auto-Waiting and Actionability](/playwright/level-1-core-mechanics/auto-waiting-and-actionability)
```

Docusaurus resolves the correct locale prefix automatically per build (`/es/...`,
`/fr/...`); hardcoding a locale prefix yourself produces a double-prefixed, broken link on
non-English builds. Never use relative links (`./sibling-page`) — this site's
`routeBasePath` is `/`, and relative resolution does not reliably match the sidebar
structure.

### Frontmatter

Every page needs:

```md
---
title: 'Page Title'
sidebar_position: 3
description: One sentence, used for the page's meta description and search preview.
---
```

Quote the title if it contains a colon (`title: "Playwright: From Noob to Pro"`) — an
unquoted colon breaks YAML frontmatter parsing.

### Code blocks

Every fenced code block needs a language tag, even for plain-text output or file listings
(use `text` if nothing more specific fits — see `markdownlint`'s `MD040` rule). Use
`title="path/to/file.ts"` on code blocks where the filename matters for context.

### Fully translated vs. stubbed pages (i18n)

Per the site's translation policy, these are **fully translated** in `es` and `fr`:

- Getting Started (all pages)
- Every track/section overview page (each track's `index.mdx`)
- All 14 milestones (`docs/milestones/*.mdx`)
- The glossary (`docs/reference/glossary.mdx`)

Everything else is **stubbed**: translated frontmatter + a translated one-paragraph intro +
a `<Callout type="warning">` "translation in progress" notice, with a link back to the
English version. If you're translating a stubbed page to completion, follow the structure
of the existing fully-translated pages (see any milestone in `i18n/es/` or `i18n/fr/` for
the pattern) and remove the in-progress callout.

Translation notes:

- Code blocks are **not** translated — only prose, headings, table content, and JSX prop
  strings (e.g. `Checklist` `items`).
- If a Spanish or French string inside a JSX attribute (like a `Checklist` item) contains an
  apostrophe, either double-quote that string or escape the apostrophe (`\'`) — a raw
  apostrophe inside a single-quoted JS string breaks MDX compilation.
- Run `npm run build` after translating and confirm all three locales build without broken
  links before committing.

### Milestone template

Every milestone in `docs/milestones/` follows this structure — don't add or remove
sections:

1. Frontmatter (`title`, `description`)
2. `# Title` + `<LevelBadge>` + `<TimeEstimate>` + a `**Track:**` link
3. `## Learning objectives`
4. `## Prerequisites`
5. `## Scenario`
6. `## Tasks` (numbered)
7. `## Acceptance criteria`
8. `## Hints` — 1-2 `<details>` blocks, each a nudge, not the answer
9. `## Solution` — one `<details>` block with a reference solution **and** a short
   explanation of _why_ it works, not just the code
10. `## Stretch goals`
11. `## Self-assessment checklist` — a `<Checklist>` component

### Spelling and dictionary

`cspell` checks `docs/**/*.mdx` (English only — `i18n/**` is excluded from spellcheck since
it's non-English content). If you introduce a real word cspell doesn't recognize (a proper
noun, a piece of jargon, a demo site's name), add it to
`.cspell/qa-dictionary.txt` rather than adding an inline `cspell:disable` comment — keep the
dictionary alphabetized within its existing groups where practical.

## Adding a new page

1. Create the `.mdx` file under the right track in `docs/`, with frontmatter
   (`title`, `sidebar_position`, `description`).
2. The sidebar is fully autogenerated from folder structure + `sidebar_position` — no
   `sidebars.ts` edit needed unless you're adding a new top-level track or category (in which
   case it also needs a `_category_.json`).
3. Link to it from any pages that should reference it, using the absolute-path convention
   above.
4. Run `npm run build` to confirm there are no broken links (`onBrokenLinks: 'throw'` means
   the build fails on any broken internal link).

## Pull requests

- Keep PRs focused — a content PR and a tooling/config PR are easier to review separately.
- Run the full check list above locally before requesting review.
- Use a clear, descriptive title; the PR description should explain _why_ the change is
  needed, not just restate the diff.
