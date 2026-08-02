export type MilestoneLevel = 'beginner' | 'intermediate' | 'advanced';

export interface MilestoneMeta {
  /** Stable ID used as the localStorage/progress key, e.g. "M01". */
  id: string;
  title: string;
  level: MilestoneLevel;
  minutes: number;
  track: string;
  summary: string;
  /** Path relative to the site root, e.g. "/milestones/m01-login-boundary-values". */
  href: string;
}

/**
 * Single source of truth for milestone metadata, consumed by the
 * milestones index grid and the progress tracker. Keep in sync with the
 * doc files under docs/milestones/.
 */
export const milestones: MilestoneMeta[] = [
  {
    id: 'M01',
    title: 'Design test cases for a login form',
    level: 'beginner',
    minutes: 45,
    track: 'Testing Fundamentals',
    summary: 'Apply boundary value analysis and a decision table to a real login form.',
    href: '/milestones/m01-login-boundary-values',
  },
  {
    id: 'M02',
    title: 'Turn a messy bug into an excellent report',
    level: 'beginner',
    minutes: 30,
    track: 'QA Process & Craft',
    summary: 'Rewrite a vague, evidence-free bug report so a developer can act on it immediately.',
    href: '/milestones/m02-excellent-bug-report',
  },
  {
    id: 'M03',
    title: 'Build a test plan for a small feature',
    level: 'beginner',
    minutes: 60,
    track: 'QA Process & Craft',
    summary: 'Write a scoped test plan for a real feature using the reusable template.',
    href: '/milestones/m03-build-a-test-plan',
  },
  {
    id: 'M04',
    title: 'Your first three Playwright tests',
    level: 'beginner',
    minutes: 45,
    track: 'Playwright · Levels 0–1',
    summary: 'Scaffold a project and write three tests against a public demo app.',
    href: '/milestones/m04-first-playwright-tests',
  },
  {
    id: 'M05',
    title: 'Refactor CSS selectors to role-based locators',
    level: 'beginner',
    minutes: 40,
    track: 'Playwright · Level 1',
    summary: 'Take a brittle, selector-heavy spec and rebuild it on user-facing locators.',
    href: '/milestones/m05-role-based-locators',
  },
  {
    id: 'M06',
    title: 'Replace sleeps with proper waits',
    level: 'intermediate',
    minutes: 40,
    track: 'Playwright · Level 1',
    summary: 'Find every waitForTimeout in a suite and replace it with a deterministic wait.',
    href: '/milestones/m06-replace-sleeps-with-waits',
  },
  {
    id: 'M07',
    title: 'Build a fixture-based auth setup',
    level: 'intermediate',
    minutes: 60,
    track: 'Playwright · Level 2',
    summary: 'Replace UI login in every test with a storageState fixture and global setup.',
    href: '/milestones/m07-fixture-based-auth',
  },
  {
    id: 'M08',
    title: 'Mock an API response to test an error state',
    level: 'intermediate',
    minutes: 40,
    track: 'Playwright · Level 3',
    summary: 'Use route interception to force a 500 response and assert the UI degrades correctly.',
    href: '/milestones/m08-mock-api-error-state',
  },
  {
    id: 'M09',
    title: 'Add a hybrid API + UI test',
    level: 'intermediate',
    minutes: 45,
    track: 'Playwright · Level 3 / API Testing',
    summary: 'Seed state through the API, then verify it through the UI, without UI setup steps.',
    href: '/milestones/m09-hybrid-api-ui-test',
  },
  {
    id: 'M10',
    title: 'Run an accessibility audit and triage the findings',
    level: 'intermediate',
    minutes: 50,
    track: 'Playwright · Level 3',
    summary: 'Run axe-core against a real page and turn violations into a prioritized backlog.',
    href: '/milestones/m10-accessibility-audit',
  },
  {
    id: 'M11',
    title: 'Set up sharding and reporting in GitHub Actions',
    level: 'advanced',
    minutes: 60,
    track: 'Playwright · Level 4',
    summary: 'Split a suite across shards in CI and merge the HTML reports into one artifact.',
    href: '/milestones/m11-ci-sharding-and-reporting',
  },
  {
    id: 'M12',
    title: 'Diagnose a flaky test using the Trace Viewer',
    level: 'advanced',
    minutes: 45,
    track: 'Playwright · Level 4',
    summary: 'Use a trace file to find the real root cause of an intermittent failure.',
    href: '/milestones/m12-diagnose-flaky-trace-viewer',
  },
  {
    id: 'M13',
    title: 'Review a badly written automation PR',
    level: 'advanced',
    minutes: 40,
    track: 'Playwright · Level 4',
    summary: 'Produce a review comment list for a PR full of automation anti-patterns.',
    href: '/milestones/m13-review-automation-pr',
  },
  {
    id: 'M14',
    title: 'Capstone: tame a flaky test suite',
    level: 'advanced',
    minutes: 90,
    track: 'Playwright · Level 4 (Capstone)',
    summary: 'Combine triage, quarantine policy, and CI changes to stabilize a flaky suite end to end.',
    href: '/milestones/m14-tame-a-flaky-suite',
  },
];
