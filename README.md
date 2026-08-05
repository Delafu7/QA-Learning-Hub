# QA Learning Hub

A self-paced, hands-on course for learning software testing, QA process, and test
automation with [Playwright](https://playwright.dev/) — from "what is a test case"
all the way to professional-grade automation practice. Built with
[Docusaurus](https://docusaurus.io/).

**Live site:** <https://Delafu7.github.io/QA-Learning-Hub/> (once GitHub Pages is enabled —
see [Deployment](#deployment) below)

## What's here

- **Getting Started** — how to use the site, local environment setup, progress tracking.
- **Learning Roadmap** — a full-journey map from "what is a test case" to a chosen
  specialisation, sequencing every other track and milestone into six stages (Stage 0
  Foundations through Stage 5 Specialisation), plus study plans, portfolio/job-search
  guidance, an honest take on certifications, and anti-patterns of learning.
- **Testing Fundamentals** — core testing theory: the seven principles, test levels and
  types, test design techniques (boundary value analysis, equivalence partitioning,
  decision tables, pairwise, state transition, error guessing).
- **QA Process & Craft** — requirements and acceptance criteria, writing test cases, bug
  reporting, test plans and strategy, Agile collaboration, metrics.
- **Test Automation Foundations** — when to automate, design patterns, test doubles,
  determinism and flakiness, CI concepts.
- **Playwright: From Noob to Pro** — five levels, from orientation through professional
  practice (CI, flakiness triage, maintainability, PR review).
- **API Testing** — HTTP fundamentals, contract/schema validation, negative testing, auth
  flows, testing APIs with Playwright's `request` fixture.
- **Tools & Technology Landscape** — a decision-first map of the QA tooling landscape: test
  management/ALM, load/performance, network/resilience, cross-browser/mobile, security,
  accessibility, visual regression, test data/environments, CI/CD, reporting, BDD, and
  low-code/AI-assisted testing tools, plus what the industry actually asks for.
- **Milestones & Challenges** — 20 hands-on exercises, each with objectives, acceptance
  criteria, hints, a reference solution with reasoning, and a self-assessment checklist.
- **Reference** — glossary, cheat sheets, an anti-patterns catalogue, a curated reading
  list.

Every page is original written content, not scraped or auto-generated. Technical claims
about the Playwright API and third-party demo sites are verified against real, current
sources rather than assumed from memory — if something here is wrong or has drifted, please
[open an issue](../../issues/new/choose).

## Languages

The site is available in English, Spanish, and French. Every page is fully translated in
all three languages.

## Tech stack

- [Docusaurus 3](https://docusaurus.io/) (TypeScript), classic preset
- MDX content with custom components (`Callout`, `Quiz`, `Checklist`, `GoodBad`,
  `LevelBadge`, `TimeEstimate`, `MilestoneCard`, `RoadmapStageProgress`, a
  localStorage-backed progress tracker)
- [Mermaid](https://mermaid.js.org/) diagrams
- Local search via [`@easyops-cn/docusaurus-search-local`](https://github.com/easyops-cn/docusaurus-search-local)
  (no third-party service, no API key)
- i18n (en/es/fr)

## Local development

Requires Node 20+ (see `.nvmrc`).

```bash
npm install
npm start
```

This starts a local dev server and opens a browser window. Most changes are reflected live
without a restart.

### Useful scripts

| Script                            | What it does                                                      |
| --------------------------------- | ----------------------------------------------------------------- |
| `npm start`                       | Local dev server (English only, fastest iteration)                |
| `npm run build`                   | Production build, all three locales                               |
| `npm run serve`                   | Serve a production build locally                                  |
| `npm run typecheck`               | TypeScript, no emit                                               |
| `npm run lint:md`                 | Markdown/MDX lint (`markdownlint-cli2`)                           |
| `npm run format` / `format:check` | Prettier write / check                                            |
| `npm run spellcheck`              | Spell-check all docs (`cspell`, project dictionary in `.cspell/`) |
| `npm run write-translations`      | Regenerate Docusaurus i18n scaffolding (UI strings)               |

`npm run build` builds all three locales by default; to iterate on a single locale during
development, run `npm start -- --locale es` (or `fr`).

### Adding or editing content

See [CONTRIBUTING.md](CONTRIBUTING.md) for the content style guide (writing conventions,
the milestone template, internal link conventions, i18n workflow).

## Deployment

Deployment to GitHub Pages runs via `.github/workflows/deploy.yml` on every push to `main`,
using `actions/upload-pages-artifact` + `actions/deploy-pages`. `.github/workflows/ci.yml`
runs typecheck, lint, format check, spellcheck, and a full three-locale build on every push
and pull request.

To enable Pages on a fork or after first pushing this repo to GitHub:

1. Go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` (or re-run the `Deploy to GitHub Pages` workflow manually from the
   **Actions** tab) — the site publishes to `https://<username>.github.io/QA-Learning-Hub/`.

No custom domain is configured. `docusaurus.config.ts` assumes the project is served from
the `/QA-Learning-Hub/` sub-path (`baseUrl`); update `url`/`baseUrl`/`organizationName`/
`projectName` there if you fork this under a different name or account.

## License

Code and content are available under the [MIT License](LICENSE) unless noted otherwise.
