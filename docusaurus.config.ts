import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'QA Learning Hub',
  tagline: 'From zero to professional QA and test automation with Playwright',
  favicon: 'img/favicon.ico',

  // GitHub Pages deployment config.
  // No custom domain configured -> served at https://Delafu7.github.io/QA-Learning-Hub/
  url: 'https://Delafu7.github.io',
  baseUrl: '/QA-Learning-Hub/',
  organizationName: 'Delafu7',
  projectName: 'QA-Learning-Hub',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr'],
    localeConfigs: {
      en: { label: 'English' },
      es: { label: 'Español' },
      fr: { label: 'Français' },
    },
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          editUrl: 'https://github.com/Delafu7/QA-Learning-Hub/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en', 'es', 'fr'],
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: '/',
      },
    ],
  ],

  themeConfig: {
    image: 'img/qa-hub-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    mermaid: {
      theme: { light: 'neutral', dark: 'dark' },
    },
    navbar: {
      title: 'QA Learning Hub',
      logo: {
        alt: 'QA Learning Hub Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'learningSidebar',
          position: 'left',
          label: 'Learn',
        },
        {
          to: '/milestones',
          label: 'Milestones',
          position: 'left',
        },
        {
          to: '/reference/glossary',
          label: 'Glossary',
          position: 'left',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/Delafu7/QA-Learning-Hub',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Learn',
          items: [
            { label: 'Getting started', to: '/getting-started' },
            { label: 'Learning roadmap', to: '/roadmap' },
            { label: 'Playwright track', to: '/playwright' },
            { label: 'Milestones', to: '/milestones' },
          ],
        },
        {
          title: 'Reference',
          items: [
            { label: 'Glossary', to: '/reference/glossary' },
            { label: 'Cheat sheets', to: '/reference/cheat-sheets' },
            { label: 'Anti-patterns catalogue', to: '/reference/anti-patterns-catalogue' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'GitHub', href: 'https://github.com/Delafu7/QA-Learning-Hub' },
            {
              label: 'Content backlog',
              href: 'https://github.com/Delafu7/QA-Learning-Hub/blob/main/CONTENT-BACKLOG.md',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} QA Learning Hub. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
