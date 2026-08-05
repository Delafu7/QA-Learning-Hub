import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, { translate } from '@docusaurus/Translate';

import styles from './index.module.css';

type Track = {
  number: string;
  title: string;
  description: string;
  href: string;
};

function useTracks(): Track[] {
  return [
    {
      number: translate({ id: 'homepage.track.gettingStarted.number', message: '01' }),
      title: translate({
        id: 'homepage.track.gettingStarted.title',
        message: 'Getting Started',
      }),
      description: translate({
        id: 'homepage.track.gettingStarted.description',
        message: 'How to use this site, pick a learning path, and set up your local environment.',
      }),
      href: '/getting-started',
    },
    {
      number: translate({ id: 'homepage.track.roadmap.number', message: '02' }),
      title: translate({ id: 'homepage.track.roadmap.title', message: 'Learning Roadmap' }),
      description: translate({
        id: 'homepage.track.roadmap.description',
        message: 'A full-journey, stage-by-stage path from zero to a chosen specialisation.',
      }),
      href: '/roadmap',
    },
    {
      number: translate({ id: 'homepage.track.fundamentals.number', message: '03' }),
      title: translate({
        id: 'homepage.track.fundamentals.title',
        message: 'Testing Fundamentals',
      }),
      description: translate({
        id: 'homepage.track.fundamentals.description',
        message:
          'Quality, the seven principles, test levels and types, and core test design techniques.',
      }),
      href: '/testing-fundamentals',
    },
    {
      number: translate({ id: 'homepage.track.qaProcess.number', message: '04' }),
      title: translate({ id: 'homepage.track.qaProcess.title', message: 'QA Process & Craft' }),
      description: translate({
        id: 'homepage.track.qaProcess.description',
        message:
          'Requirements, test plans, writing great test cases, bug reports, and metrics that matter.',
      }),
      href: '/qa-process',
    },
    {
      number: translate({ id: 'homepage.track.automationFoundations.number', message: '05' }),
      title: translate({
        id: 'homepage.track.automationFoundations.title',
        message: 'Test Automation Foundations',
      }),
      description: translate({
        id: 'homepage.track.automationFoundations.description',
        message:
          'When to automate, design patterns, test data strategy, flakiness, and CI thinking.',
      }),
      href: '/automation-foundations',
    },
    {
      number: translate({ id: 'homepage.track.playwright.number', message: '06' }),
      title: translate({
        id: 'homepage.track.playwright.title',
        message: 'Playwright: From Noob to Pro',
      }),
      description: translate({
        id: 'homepage.track.playwright.description',
        message: 'The flagship track: five levels from orientation to professional practice.',
      }),
      href: '/playwright',
    },
    {
      number: translate({ id: 'homepage.track.apiTesting.number', message: '07' }),
      title: translate({ id: 'homepage.track.apiTesting.title', message: 'API Testing' }),
      description: translate({
        id: 'homepage.track.apiTesting.description',
        message:
          'HTTP fundamentals, contract and schema validation, and API testing with Playwright.',
      }),
      href: '/api-testing',
    },
    {
      number: translate({ id: 'homepage.track.tools.number', message: '08' }),
      title: translate({
        id: 'homepage.track.tools.title',
        message: 'Tools & Technology Landscape',
      }),
      description: translate({
        id: 'homepage.track.tools.description',
        message: 'A decision-first map of the QA tooling landscape — what to use, and when not to.',
      }),
      href: '/tools',
    },
    {
      number: translate({ id: 'homepage.track.milestones.number', message: '09' }),
      title: translate({
        id: 'homepage.track.milestones.title',
        message: 'Milestones & Challenges',
      }),
      description: translate({
        id: 'homepage.track.milestones.description',
        message: 'Twenty hands-on challenges that turn what you read into what you can do.',
      }),
      href: '/milestones',
    },
    {
      number: translate({ id: 'homepage.track.reference.number', message: '10' }),
      title: translate({ id: 'homepage.track.reference.title', message: 'Reference' }),
      description: translate({
        id: 'homepage.track.reference.description',
        message: 'Glossary, cheat sheets, a curated reading list, and an anti-patterns catalogue.',
      }),
      href: '/reference',
    },
  ];
}

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/getting-started">
            <Translate id="homepage.cta.start">Start learning</Translate>
          </Link>
          <Link className="button button--outline button--secondary button--lg" to="/milestones">
            <Translate id="homepage.cta.milestones">Jump to milestones</Translate>
          </Link>
        </div>
      </div>
    </header>
  );
}

function TrackGrid() {
  const tracks = useTracks();
  return (
    <section className={styles.trackSection}>
      <div className="container">
        <Heading as="h2">
          <Translate id="homepage.tracks.heading">Learning tracks</Translate>
        </Heading>
        <p>
          <Translate id="homepage.tracks.subheading">
            Work through them in order, or jump to the track you need right now.
          </Translate>
        </p>
        <div className={styles.trackGrid}>
          {tracks.map((track) => (
            <Link key={track.href} to={track.href} className={styles.trackCard}>
              <div className={styles.trackNumber}>{track.number}</div>
              <Heading as="h3" className={styles.trackTitle}>
                {track.title}
              </Heading>
              <p className={styles.trackDescription}>{track.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className={styles.statsSection}>
      <div className="container">
        <div className={styles.statsRow}>
          <div className={styles.statBlock}>
            <div className={styles.statNumber}>10</div>
            <div className={styles.statLabel}>
              <Translate id="homepage.stats.tracks">learning tracks</Translate>
            </div>
          </div>
          <div className={styles.statBlock}>
            <div className={styles.statNumber}>20</div>
            <div className={styles.statLabel}>
              <Translate id="homepage.stats.milestones">hands-on milestones</Translate>
            </div>
          </div>
          <div className={styles.statBlock}>
            <div className={styles.statNumber}>3</div>
            <div className={styles.statLabel}>
              <Translate id="homepage.stats.languages">languages</Translate>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.tagline}
      description={translate({
        id: 'homepage.metaDescription',
        message:
          'A self-paced curriculum for software testing, QA best practices, and test automation with Playwright.',
      })}
    >
      <HomepageHeader />
      <main>
        <TrackGrid />
        <StatsSection />
      </main>
    </Layout>
  );
}
