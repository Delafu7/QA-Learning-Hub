import React, { type ReactNode } from 'react';
import { translate } from '@docusaurus/Translate';
import clsx from 'clsx';
import styles from './styles.module.css';

export function GoodBad({ children }: { children: ReactNode }): React.ReactElement {
  return <div className={styles.grid}>{children}</div>;
}

interface ExampleProps {
  title?: string;
  children: ReactNode;
}

export function GoodExample({ title, children }: ExampleProps): React.ReactElement {
  return (
    <div className={clsx(styles.example, styles.good)}>
      <div className={styles.header}>
        <span aria-hidden="true">✓</span>
        {title ?? translate({ id: 'goodBad.doThis', message: 'Do this' })}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}

export function BadExample({ title, children }: ExampleProps): React.ReactElement {
  return (
    <div className={clsx(styles.example, styles.bad)}>
      <div className={styles.header}>
        <span aria-hidden="true">✗</span>
        {title ?? translate({ id: 'goodBad.notThis', message: 'Not this' })}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
