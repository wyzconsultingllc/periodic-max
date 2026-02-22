'use client';

import elements, { lanthanidePlaceholder, actinidePlaceholder } from '../data/elements';
import styles from './PeriodicTable.module.css';

const CATEGORY_COLORS = {
  'alkali-metal':     '#ff6b6b',
  'alkaline-earth':   '#ffa94d',
  'transition-metal': '#5c9ded',
  'post-transition':  '#69db7c',
  'metalloid':        '#3bc9db',
  'nonmetal':         '#ffd43b',
  'halogen':          '#cc5de8',
  'noble-gas':        '#f783ac',
  'lanthanide':       '#a9c9ff',
  'actinide':         '#ffb3b3',
};

const CATEGORY_LABELS = {
  'alkali-metal':     'Alkali Metal',
  'alkaline-earth':   'Alkaline Earth',
  'transition-metal': 'Transition Metal',
  'post-transition':  'Post-Transition',
  'metalloid':        'Metalloid',
  'nonmetal':         'Nonmetal',
  'halogen':          'Halogen',
  'noble-gas':        'Noble Gas',
  'lanthanide':       'Lanthanide',
  'actinide':         'Actinide',
};

function Legend() {
  return (
    <div className={styles.legend}>
      {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
        <div key={cat} className={styles.legendItem}>
          <span className={styles.legendSwatch} style={{ background: color }} />
          <span className={styles.legendLabel}>{CATEGORY_LABELS[cat]}</span>
        </div>
      ))}
    </div>
  );
}

export default function PeriodicTable({ onElementClick, activeElement, results = {} }) {
  return (
    <div>
      <div className={styles.wrapper}>
        <div className={styles.grid}>
          {/* Invisible spacer to hold row 8 open */}
          <div className={styles.gap} />

          {elements.map((el) => {
            const isActive = activeElement?.number === el.number;
            const color = CATEGORY_COLORS[el.category];
            const result = results[el.number]; // 'correct' | 'wrong' | undefined
            const resultClass = result === 'correct' ? styles.resultCorrect
                              : result === 'wrong'   ? styles.resultWrong
                              : '';
            return (
              <div
                key={el.number}
                title={`${el.number} – ${el.name} (${el.symbol})`}
                className={[
                  styles.cell,
                  isActive ? styles.active : '',
                  resultClass,
                  result ? styles.answered : '',
                ].join(' ')}
                style={{
                  gridRow: el.row,
                  gridColumn: el.col,
                  backgroundColor: color,
                  '--glow': color,
                }}
                onClick={() => onElementClick(el)}
              >
                {result && (
                  <div className={`${styles.resultOverlay} ${result === 'correct' ? styles.overlayCorrect : styles.overlayWrong}`} />
                )}
                <span className={styles.cellNum}>{el.number}</span>
              </div>
            );
          })}

          {/* Lanthanide placeholder (period 6, col 3) */}
          <div
            className={`${styles.cell} ${styles.placeholder}`}
            style={{ gridRow: lanthanidePlaceholder.row, gridColumn: lanthanidePlaceholder.col }}
          >
            {lanthanidePlaceholder.label}
          </div>

          {/* Actinide placeholder (period 7, col 3) */}
          <div
            className={`${styles.cell} ${styles.placeholder}`}
            style={{ gridRow: actinidePlaceholder.row, gridColumn: actinidePlaceholder.col }}
          >
            {actinidePlaceholder.label}
          </div>
        </div>
      </div>

      <Legend />
    </div>
  );
}

export { CATEGORY_COLORS, CATEGORY_LABELS };
