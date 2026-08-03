import React from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import clsx from 'clsx';
import { useProgress } from '@site/src/components/ProgressContext';
import LevelBadge from '@site/src/components/LevelBadge';
import TimeEstimate from '@site/src/components/TimeEstimate';
import { localizeMilestone, type MilestoneMeta } from '@site/src/data/milestones';
import styles from './styles.module.css';

export default function MilestoneCard({
  milestone,
}: {
  milestone: MilestoneMeta;
}): React.ReactElement {
  const { progress, toggle } = useProgress();
  const { i18n } = useDocusaurusContext();
  const done = Boolean(progress[milestone.id]);
  const localized = localizeMilestone(milestone, i18n.currentLocale);

  return (
    <div className={clsx(styles.card, done && styles.done)}>
      <div className={styles.topRow}>
        <span className={styles.id}>{milestone.id}</span>
        <label className={styles.checkboxLabel}>
          <input type="checkbox" checked={done} onChange={() => toggle(milestone.id)} />
          {translate({ id: 'milestoneCard.markComplete', message: 'Complete' })}
        </label>
      </div>
      <Heading as="h3" className={styles.title}>
        <Link to={milestone.href}>{localized.title}</Link>
      </Heading>
      <div className={styles.track}>{localized.track}</div>
      <div className={styles.badges}>
        <LevelBadge level={milestone.level} />
        <TimeEstimate minutes={milestone.minutes} />
      </div>
      <p className={styles.summary}>{localized.summary}</p>
    </div>
  );
}
