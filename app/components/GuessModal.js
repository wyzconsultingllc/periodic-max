'use client';

import { useEffect, useRef } from 'react';
import styles from './GuessModal.module.css';
import { CATEGORY_COLORS } from './PeriodicTable';

export default function GuessModal({
  element,
  level,
  guess,
  onGuessChange,
  onSubmit,
  onClose,
  onNext,
  attemptsLeft,
  feedback,       // null | 'wrong' | 'correct' | 'revealed'
  lastWrongGuess,
  onWrongAnimEnd,
  score,
  streak,
  answered,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!answered && inputRef.current) {
      inputRef.current.focus();
    }
  }, [answered, element, attemptsLeft]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') answered ? onNext() : onSubmit();
    if (e.key === 'Escape') onClose();
  };

  const categoryColor = CATEGORY_COLORS[element.category];
  const isEasy = level === 'easy';

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className={styles.modal}
        style={{ borderColor: `${categoryColor}88` }}
      >
        {/* Header */}
        <div className={styles.header}>
          <span
            className={styles.categoryTag}
            style={{ background: `${categoryColor}22`, color: categoryColor }}
          >
            {element.category.replace(/-/g, ' ')}
          </span>

          <div className={styles.scoreInfo}>
            {streak >= 2 && (
              <span className={styles.streak}>{streak} streak!</span>
            )}
            <span className={styles.score}>
              <span className={styles.scoreNum}>{score.right}</span>/{score.total}
            </span>
          </div>

          <button className={styles.closeBtn} onClick={onClose} title="Close (Esc)">
            &times;
          </button>
        </div>

        {/* Clue */}
        <div className={styles.clue}>
          <div className={styles.atomicLabel}>Atomic Number</div>
          <div className={styles.atomicNumber} style={{ color: categoryColor }}>
            {element.number}
          </div>
          {isEasy && (
            <div className={styles.elementName}>{element.name}</div>
          )}
        </div>

        {/* Attempt dots */}
        {!answered && (
          <div className={styles.attempts}>
            {[...Array(3)].map((_, i) => (
              <span
                key={i}
                className={`${styles.dot} ${i < attemptsLeft ? styles.dotFull : styles.dotEmpty}`}
              />
            ))}
            <span className={styles.attemptsLabel}>
              {attemptsLeft === 3
                ? 'Type the symbol'
                : `${attemptsLeft} ${attemptsLeft === 1 ? 'try' : 'tries'} left`}
            </span>
          </div>
        )}

        {/* Wrong-guess hint (animated, clears itself) */}
        {feedback === 'wrong' && lastWrongGuess && (
          <div className={styles.wrongHint} onAnimationEnd={onWrongAnimEnd}>
            &ldquo;{lastWrongGuess}&rdquo; is not correct — try again!
          </div>
        )}

        {/* Input */}
        {!answered && (
          <div className={styles.inputRow}>
            <input
              ref={inputRef}
              className={styles.input}
              type="text"
              maxLength={3}
              value={guess}
              onChange={(e) => onGuessChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g. Fe"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
            />
            <button className={styles.btnSubmit} onClick={onSubmit}>
              Submit
            </button>
          </div>
        )}

        {/* Correct feedback */}
        {feedback === 'correct' && (
          <div className={`${styles.feedback} ${styles.correct}`}>
            Correct! The symbol is <strong>{element.symbol}</strong>
          </div>
        )}

        {/* Revealed (out of attempts) */}
        {feedback === 'revealed' && (
          <div className={`${styles.feedback} ${styles.revealed}`}>
            The answer was <strong>{element.symbol}</strong> &mdash; {element.name}
          </div>
        )}

        {/* Post-answer buttons */}
        {answered && (
          <div className={styles.actionRow}>
            <button className={styles.btnChoose} onClick={onClose}>
              Choose Element
            </button>
            <button className={styles.btnNext} onClick={onNext}>
              Random Next &rarr;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
