import React from 'react';
import Translate from '@docusaurus/Translate';
import styles from './styles.module.css';

export default function TimeEstimate({ minutes }: { minutes: number }): React.ReactElement {
  return (
    <span className={styles.badge}>
      <span aria-hidden="true">⏱</span>
      <Translate id="timeEstimate.label" values={{ minutes }}>
        {'~{minutes} min'}
      </Translate>
    </span>
  );
}
