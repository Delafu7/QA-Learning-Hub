import React, { useState } from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

export interface QuizOption {
  text: string;
  correct: boolean;
  explanation: string;
}

interface QuizProps {
  question: string;
  options: QuizOption[];
}

export default function Quiz({ question, options }: QuizProps): React.ReactElement {
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const select = (index: number) => {
    setSelected((prev) => new Set(prev).add(index));
  };

  return (
    <div className={styles.quiz}>
      <div className={styles.question}>{question}</div>
      <div className={styles.options}>
        {options.map((option, index) => {
          const isSelected = selected.has(index);
          return (
            <div key={option.text}>
              <button
                type="button"
                className={clsx(
                  styles.option,
                  isSelected &&
                    (option.correct ? styles.selectedCorrect : styles.selectedIncorrect),
                )}
                aria-pressed={isSelected}
                onClick={() => select(index)}
              >
                {option.text}
              </button>
              {isSelected && (
                <div
                  className={clsx(
                    styles.explanation,
                    option.correct ? styles.explanationCorrect : styles.explanationIncorrect,
                  )}
                >
                  {option.correct ? '✓ ' : '✗ '}
                  {option.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
