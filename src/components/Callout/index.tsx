import React, { type ReactNode } from 'react';
import { translate } from '@docusaurus/Translate';
import clsx from 'clsx';
import styles from './styles.module.css';

export type CalloutType = 'tip' | 'warning' | 'pitfall' | 'best-practice' | 'qa-insight';

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}

const ICONS: Record<CalloutType, string> = {
  tip: '💡',
  warning: '⚠️',
  pitfall: '🕳️',
  'best-practice': '✅',
  'qa-insight': '🔍',
};

function defaultTitle(type: CalloutType): string {
  switch (type) {
    case 'tip':
      return translate({ id: 'callout.title.tip', message: 'Tip' });
    case 'warning':
      return translate({ id: 'callout.title.warning', message: 'Warning' });
    case 'pitfall':
      return translate({ id: 'callout.title.pitfall', message: 'Pitfall' });
    case 'best-practice':
      return translate({ id: 'callout.title.bestPractice', message: 'Best practice' });
    case 'qa-insight':
      return translate({ id: 'callout.title.qaInsight', message: 'QA insight' });
    default:
      return '';
  }
}

export default function Callout({
  type = 'tip',
  title,
  children,
}: CalloutProps): React.ReactElement {
  return (
    <div className={clsx(styles.callout, styles[type])}>
      <div className={styles.header}>
        <span className={styles.icon} aria-hidden="true">
          {ICONS[type]}
        </span>
        <span>{title ?? defaultTitle(type)}</span>
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
