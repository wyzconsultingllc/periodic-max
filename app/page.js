'use client';

import { useState } from 'react';
import PeriodicTable from './components/PeriodicTable';
import GuessModal from './components/GuessModal';
import elements from './data/elements';

function pickRandom(exclude, results = {}) {
  const pool = elements.filter(el => !results[el.number] && el.number !== exclude?.number);
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ── Start screen ──────────────────────────────────────────────────────────────

const FEATURED = [
  { symbol: 'H',  color: '#ffd43b' },
  { symbol: 'He', color: '#f783ac' },
  { symbol: 'Li', color: '#ff6b6b' },
  { symbol: 'C',  color: '#ffd43b' },
  { symbol: 'O',  color: '#ffd43b' },
  { symbol: 'Na', color: '#ff6b6b' },
  { symbol: 'Fe', color: '#5c9ded' },
  { symbol: 'Cu', color: '#5c9ded' },
  { symbol: 'Au', color: '#5c9ded' },
  { symbol: 'Xe', color: '#f783ac' },
];

function ElementTile({ symbol, color }) {
  return (
    <div style={{
      width: 52, height: 52, borderRadius: 8,
      background: color, display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontWeight: 900, fontSize: '1.2rem',
      color: 'rgba(0,0,0,0.55)', flexShrink: 0,
    }}>
      {symbol}
    </div>
  );
}

function LevelCard({ title, color, emoji, description, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `${color}18` : 'rgba(255,255,255,0.05)',
        border: `2px solid ${color}`,
        borderRadius: 16, padding: '28px 30px', cursor: 'pointer',
        color: '#fff', width: 220, textAlign: 'center',
        transition: 'transform 0.15s, box-shadow 0.15s, background 0.15s',
        transform: hovered ? 'scale(1.06)' : 'scale(1)',
        boxShadow: hovered ? `0 0 24px ${color}55` : 'none',
        fontFamily: 'var(--font-nunito), Arial, sans-serif',
      }}
    >
      <div style={{ fontSize: '2rem', marginBottom: 8 }}>{emoji}</div>
      <div style={{ fontSize: '1.6rem', fontWeight: 900, color, marginBottom: 10 }}>{title}</div>
      <div style={{ fontSize: '0.88rem', color: '#ccc', lineHeight: 1.5 }}>{description}</div>
    </button>
  );
}

function StartScreen({ onStart }) {
  return (
    <main style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '28px',
      padding: '24px',
      background: 'radial-gradient(ellipse at 50% 0%, #1a1a5e 0%, #0a0a2e 60%)',
    }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 400, opacity: 0.85 }}>
        {FEATURED.map((f) => <ElementTile key={f.symbol} {...f} />)}
      </div>

      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(2.4rem, 7vw, 4rem)', fontWeight: 900, letterSpacing: '4px', lineHeight: 1.1 }}>
          Periodic Max
        </h1>
        <p style={{ color: '#aaa', fontSize: '1rem', marginTop: 8 }}>
          How well do you know the periodic table?
        </p>
      </div>

      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
        <LevelCard title="Easy" color="#69db7c" emoji="🟢"
          description="You get the atomic number AND the element name. Type the symbol!"
          onClick={() => onStart('easy')} />
        <LevelCard title="Hard" color="#ff6b6b" emoji="🔴"
          description="You only get the atomic number. Type the symbol from memory!"
          onClick={() => onStart('hard')} />
      </div>

      <p style={{ color: '#555', fontSize: '0.8rem' }}>
        Click any element on the table &nbsp;•&nbsp; 3 tries per question &nbsp;•&nbsp; 118 elements
      </p>
    </main>
  );
}

// ── Game screen ───────────────────────────────────────────────────────────────

export default function Home() {
  const [appPhase, setAppPhase] = useState('start'); // 'start' | 'game'
  const [level, setLevel] = useState(null);

  // Per-element modal state
  const [selectedElement, setSelectedElement] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [guessPhase, setGuessPhase] = useState('idle'); // 'guessing' | 'answered'
  const [guess, setGuess] = useState('');
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [lastWrongGuess, setLastWrongGuess] = useState('');
  const [feedback, setFeedback] = useState(null); // null | 'wrong' | 'correct' | 'revealed'

  // Session stats
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [streak, setStreak] = useState(0);
  const [results, setResults] = useState({}); // { [elementNumber]: 'correct' | 'wrong' }
  const [menuOpen, setMenuOpen] = useState(false);

  const openElement = (el) => {
    setSelectedElement(el);
    setGuess('');
    setAttemptsLeft(3);
    setLastWrongGuess('');
    setFeedback(null);
    setGuessPhase('guessing');
    setModalOpen(true);
  };

  const handleElementClick = (el) => {
    if (results[el.number]) return; // already answered — locked
    openElement(el);
  };

  const handleSelectRandom = () => {
    const el = pickRandom(selectedElement, results);
    if (el) openElement(el);
  };

  const handleClose = () => {
    setModalOpen(false);
    setGuessPhase('idle');
  };

  const handleSubmit = () => {
    if (!guess.trim()) return;
    const isCorrect = guess.trim().toLowerCase() === selectedElement.symbol.toLowerCase();

    if (isCorrect) {
      setFeedback('correct');
      setScore((s) => ({ right: s.right + 1, total: s.total + 1 }));
      setStreak((s) => s + 1);
      setResults((r) => ({ ...r, [selectedElement.number]: 'correct' }));
      setGuessPhase('answered');
    } else {
      const next = attemptsLeft - 1;
      setLastWrongGuess(guess.trim());
      setGuess('');
      setAttemptsLeft(next);
      if (next === 0) {
        setFeedback('revealed');
        setScore((s) => ({ ...s, total: s.total + 1 }));
        setStreak(0);
        setResults((r) => ({ ...r, [selectedElement.number]: 'wrong' }));
        setGuessPhase('answered');
      } else {
        setFeedback('wrong');
      }
    }
  };

  // After the shake animation ends, clear 'wrong' so it can fire again next attempt
  const handleWrongAnimEnd = () => {
    if (feedback === 'wrong') setFeedback(null);
  };

  const handleNext = () => {
    const el = pickRandom(selectedElement, results);
    if (el) openElement(el);
  };

  const resetScore = () => {
    setScore({ right: 0, total: 0 });
    setStreak(0);
    setResults({});
    setMenuOpen(false);
  };

  if (appPhase === 'start') {
    return (
      <StartScreen
        onStart={(lvl) => {
          setLevel(lvl);
          setScore({ right: 0, total: 0 });
          setStreak(0);
          setResults({});
          setSelectedElement(null);
          setModalOpen(false);
          setMenuOpen(false);
          setAppPhase('game');
        }}
      />
    );
  }

  const answered = guessPhase === 'answered';

  return (
    <main style={{
      padding: '12px 16px 24px', minHeight: '100vh',
      display: 'flex', flexDirection: 'column', gap: '10px',
      background: 'radial-gradient(ellipse at 50% 0%, #1a1a5e 0%, #0a0a2e 60%)',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 900, letterSpacing: '2px', flex: 1 }}>
          Periodic Max
        </h1>

        {/* Score display */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', fontWeight: 700 }}>
          <span style={{ color: '#69db7c' }}>✓ {score.right}</span>
          <span style={{ color: '#ff6b6b' }}>✗ {score.total - score.right}</span>
        </div>

        <button
          onClick={handleSelectRandom}
          style={{
            background: '#5c9ded', border: 'none', color: '#fff',
            borderRadius: 8, padding: '7px 16px', cursor: 'pointer',
            fontSize: '0.88rem', fontWeight: 700,
            fontFamily: 'var(--font-nunito), Arial, sans-serif',
          }}
        >
          Select Random
        </button>

        {/* Menu button + dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              background: menuOpen ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff', borderRadius: 8, padding: '7px 14px', cursor: 'pointer',
              fontSize: '0.88rem', fontWeight: 700,
              fontFamily: 'var(--font-nunito), Arial, sans-serif',
            }}
          >
            Menu ▾
          </button>

          {menuOpen && (
            <>
              {/* Click-away backdrop */}
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 99 }}
                onClick={() => setMenuOpen(false)}
              />
              <div style={{
                position: 'absolute', right: 0, top: 'calc(100% + 6px)',
                background: '#0d1240', border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: 12, padding: 8, minWidth: 180, zIndex: 100,
                boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
                display: 'flex', flexDirection: 'column', gap: 4,
              }}>
                {[
                  { label: 'Resume',       action: () => setMenuOpen(false),    color: '#fff' },
                  { label: 'Reset Score',  action: resetScore,                  color: '#ffd43b' },
                  { label: 'Change Level', action: () => setAppPhase('start'),  color: '#ff6b6b' },
                ].map(({ label, action, color }) => (
                  <button key={label} onClick={action} style={{
                    background: 'none', border: 'none', color,
                    borderRadius: 8, padding: '9px 14px', cursor: 'pointer',
                    fontSize: '0.9rem', fontWeight: 700, textAlign: 'left',
                    fontFamily: 'var(--font-nunito), Arial, sans-serif',
                    transition: 'background 0.1s',
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Periodic table */}
      <PeriodicTable
        activeElement={selectedElement}
        onElementClick={handleElementClick}
        results={results}
      />

      {/* Instruction strip when nothing is selected */}
      {!modalOpen && (
        <p style={{ textAlign: 'center', color: '#666', fontSize: '0.85rem', marginTop: 4 }}>
          Click any element on the table above, or press <strong style={{ color: '#5c9ded' }}>Select Random</strong>
        </p>
      )}

      {/* Floating modal */}
      {modalOpen && selectedElement && (
        <GuessModal
          element={selectedElement}
          level={level}
          guess={guess}
          onGuessChange={setGuess}
          onSubmit={handleSubmit}
          onClose={handleClose}
          onNext={handleNext}
          attemptsLeft={attemptsLeft}
          feedback={feedback}
          lastWrongGuess={lastWrongGuess}
          onWrongAnimEnd={handleWrongAnimEnd}
          score={score}
          streak={streak}
          answered={answered}
        />
      )}
    </main>
  );
}
