import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ProgressTracker from '@site/src/components/ProgressTracker';
import { roadmapStages, localizeStageTitle } from '@site/src/data/roadmapStages';
import type { MilestoneMeta } from '@site/src/data/milestones';
import styles from './styles.module.css';

/**
 * Groups the given milestones by Learning Roadmap stage and renders one
 * compact ProgressTracker per stage that has at least one milestone,
 * linking each stage heading back to its roadmap page.
 */
export default function RoadmapStageProgress({
  milestones,
}: {
  milestones: MilestoneMeta[];
}): React.ReactElement {
  const { i18n } = useDocusaurusContext();

  return (
    <div className={styles.stageList}>
      {roadmapStages.map((stage) => {
        const stageMilestones = milestones.filter((m) => m.roadmapStage === stage.id);
        if (stageMilestones.length === 0) {
          return null;
        }
        return (
          <div key={stage.id} className={styles.stageBlock}>
            <Link to={stage.href} className={styles.stageLink}>
              Stage {stage.number} — {localizeStageTitle(stage.id, i18n.currentLocale)}
            </Link>
            <ProgressTracker milestones={stageMilestones} />
          </div>
        );
      })}
    </div>
  );
}
