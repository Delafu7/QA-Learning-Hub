import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

interface ChecklistProps {
  /** Unique id for this checklist, used as the localStorage key. */
  id: string;
  items: string[];
}

function storageKey(id: string): string {
  return `qa-hub:checklist:${id}`;
}

function readChecked(id: string, length: number): boolean[] {
  if (typeof window === 'undefined') {
    return new Array(length).fill(false);
  }
  try {
    const raw = window.localStorage.getItem(storageKey(id));
    const parsed = raw ? (JSON.parse(raw) as boolean[]) : [];
    return new Array(length).fill(false).map((_, i) => parsed[i] ?? false);
  } catch {
    return new Array(length).fill(false);
  }
}

export default function Checklist({ id, items }: ChecklistProps): React.ReactElement {
  const [checked, setChecked] = useState<boolean[]>(() => new Array(items.length).fill(false));

  useEffect(() => {
    setChecked(readChecked(id, items.length));
    // Re-hydrate if the same component is reused with a different id/items.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, items.length]);

  const toggle = (index: number) => {
    setChecked((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(storageKey(id), JSON.stringify(next));
      }
      return next;
    });
  };

  return (
    <div className={styles.checklist}>
      {items.map((item, index) => {
        const inputId = `${id}-${index}`;
        return (
          <label key={inputId} htmlFor={inputId} className={styles.item}>
            <input
              id={inputId}
              type="checkbox"
              checked={checked[index] ?? false}
              onChange={() => toggle(index)}
            />
            <span className={clsx(checked[index] && styles.checked)}>{item}</span>
          </label>
        );
      })}
    </div>
  );
}
