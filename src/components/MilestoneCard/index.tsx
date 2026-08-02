import React from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {translate} from '@docusaurus/Translate';
import clsx from 'clsx';
import {useProgress} from '@site/src/components/ProgressContext';
import LevelBadge from '@site/src/components/LevelBadge';
import TimeEstimate from '@site/src/components/TimeEstimate';
import type {MilestoneMeta} from '@site/src/data/milestones';
import styles from './styles.module.css';

export default function MilestoneCard({milestone}: {milestone: MilestoneMeta}): React.ReactElement {
  const {progress, toggle} = useProgress();
  const done = Boolean(progress[milestone.id]);

  return (
    <div className={clsx(styles.card, done && styles.done)}>
      <div className={styles.topRow}>
        <span className={styles.id}>{milestone.id}</span>
        <label className={styles.checkboxLabel}>
          <input type="checkbox" checked={done} onChange={() => toggle(milestone.id)} />
          {translate({id: 'milestoneCard.markComplete', message: 'Complete'})}
        </label>
      </div>
      <Heading as="h3" className={styles.title}>
        <Link to={milestone.href}>{milestone.title}</Link>
      </Heading>
      <div className={styles.track}>{milestone.track}</div>
      <div className={styles.badges}>
        <LevelBadge level={milestone.level} />
        <TimeEstimate minutes={milestone.minutes} />
      </div>
      <p className={styles.summary}>{milestone.summary}</p>
    </div>
  );
}
