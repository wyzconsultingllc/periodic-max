'use client';

import { useEffect, useRef } from 'react';
import styles from './GamePanel.module.css';
import { CATEGORY_COLORS } from './PeriodicTable';

export default function GamePanel({
  element,
  level,
  guess,
  onGuessChange,
  onSubmit,
  feedback,
  score,
  streak,
  onNext,
  answered,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!answered && inputRef.current) {
      inputRef.current.focus();
    }
  }, [answered, element]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      answered ? onNext() : onSubmit();
    }
  };

  const categoryColor = CATEGORY_COLORS[element.category];
  const isEasy = level === 'easy';
  const levelColor = isEasy ? '#69db7c' : '#ff6b6b';
  const levelBadgeStyle = {
    background: `${levelColor}22`,
    color: levelColor,
    border: `1px solid ${levelColor}55`,
  };
  const categoryTagStyle = {
    background: `${categoryColor}22`,
    color: categoryColor,
    border: `1px solid ${categoryColor}55`,
  };

  return (
    <div
      className={styles.panel}
      style={{ borderColor: answered ? (feedback === 'correct' ? '#69db7c' : '#ff6b6b') : 'rgba(255,255,255,0.12)' }}
    >
      {/* Score + streak row */}
      <div className={styles.scoreRow}>
        <span className={styles.score}>
          Score: <span className={styles.scoreNum}>{score.right}</span>/{score.total}
        </span>
        {streak >= 2 && (
          <span className={styles.streak}>
            {streak} streak!
          </span>
        )}
        <span className={styles.levelBadge} style={levelBadgeStyle}>
          {isEasy ? 'Easy' : 'Hard'}
        </span>
      </div>

      {/* Category tag */}
      <div className={styles.categoryTag} style={categoryTagStyle}>
        {element.category.replace(/-/g, ' ')}
      </div>

      {/* Clue */}
      <div className={styles.clue}>
        <div className={styles.atomicLabel}>Atomic Number</div>
        <div className={styles.atomicNumber}>{element.number}</div>
        {level === 'easy' && (
          <div className={styles.elementName}>{element.name}</div>
        )}
      </div>

      <div className={styles.prompt}>What is the element symbol?</div>

      {/* Input + Submit */}
      <div className={styles.inputRow}>
        <input
          ref={inputRef}
          className={`${styles.input} ${feedback === 'wrong' ? styles.shake : ''}`}
          type="text"
          maxLength={3}
          value={guess}
          onChange={(e) => onGuessChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={answered}
          placeholder="e.g. Fe"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
        {!answered && (
          <button className={`${styles.btn} ${styles.btnSubmit}`} onClick={onSubmit}>
            Submit
          </button>
        )}
      </div>

      {/* Feedback */}
      {feedback === 'correct' && (
        <div className={`${styles.feedback} ${styles.correct} ${styles.pop}`}>
          Correct! The symbol is <strong>{element.symbol}</strong>
        </div>
      )}
      {feedback === 'wrong' && (
        <div className={`${styles.feedback} ${styles.wrong}`}>
          Not quite! The answer is <strong>{element.symbol}</strong> ({element.name})
        </div>
      )}

      {/* Next button */}
      {answered && (
        <button className={`${styles.btn} ${styles.btnNext}`} onClick={onNext}>
          Next Element &rarr;
        </button>
      )}
    </div>
  );
}
