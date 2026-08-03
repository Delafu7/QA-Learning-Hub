import React from 'react';
import { translate } from '@docusaurus/Translate';
import clsx from 'clsx';
import styles from './styles.module.css';

export type Level = 'beginner' | 'intermediate' | 'advanced';

const DOTS: Record<Level, string> = {
  beginner: '●',
  intermediate: '●●',
  advanced: '●●●',
};

function label(level: Level): string {
  switch (level) {
    case 'beginner':
      return translate({ id: 'levelBadge.beginner', message: 'Beginner' });
    case 'intermediate':
      return translate({ id: 'levelBadge.intermediate', message: 'Intermediate' });
    case 'advanced':
      return translate({ id: 'levelBadge.advanced', message: 'Advanced' });
    default:
      return level;
  }
}

export default function LevelBadge({ level }: { level: Level }): React.ReactElement {
  return (
    <span className={clsx(styles.badge, styles[level])}>
      <span aria-hidden="true">{DOTS[level]}</span>
      {label(level)}
    </span>
  );
}
