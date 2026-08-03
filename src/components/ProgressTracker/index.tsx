import React from 'react';
import Translate from '@docusaurus/Translate';
import { useProgress } from '@site/src/components/ProgressContext';
import type { MilestoneMeta } from '@site/src/data/milestones';
import styles from './styles.module.css';

export default function ProgressTracker({
  milestones,
}: {
  milestones: MilestoneMeta[];
}): React.ReactElement {
  const { progress } = useProgress();
  const completed = milestones.filter((m) => progress[m.id]).length;
  const total = milestones.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className={styles.tracker}>
      <div className={styles.label}>
        <span>
          <Translate id="progressTracker.heading">Your progress</Translate>
        </span>
        <span>
          <Translate id="progressTracker.count" values={{ completed, total }}>
            {'{completed} / {total} complete'}
          </Translate>
        </span>
      </div>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}
