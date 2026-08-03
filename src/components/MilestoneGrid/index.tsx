import React, { type ReactNode } from 'react';
import styles from './styles.module.css';

export default function MilestoneGrid({ children }: { children: ReactNode }): React.ReactElement {
  return <div className={styles.grid}>{children}</div>;
}
