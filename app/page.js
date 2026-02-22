'use client';

import { useState } from 'react';
import PeriodicTable from './components/PeriodicTable';
import GuessModal from './components/GuessModal';
import elements from './data/elements';

function pickRandom(exclude) {
  let el;
  do {
    el = elements[Math.floor(Math.random() * elements.length)];
  } while (el.number === exclude?.number);
  return el;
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

  const openElement = (el) => {
    setSelectedElement(el);
    setGuess('');
    setAttemptsLeft(3);
    setLastWrongGuess('');
    setFeedback(null);
    setGuessPhase('guessing');
    setModalOpen(true);
  };

  const handleElementClick = (el) => openElement(el);

  const handleSelectRandom = () => openElement(pickRandom(selectedElement));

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

  const handleNext = () => openElement(pickRandom(selectedElement));

  if (appPhase === 'start') {
    return (
      <StartScreen
        onStart={(lvl) => {
          setLevel(lvl);
          setScore({ right: 0, total: 0 });
          setStreak(0);
          setSelectedElement(null);
          setModalOpen(false);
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
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 900, letterSpacing: '2px', flex: 1 }}>
          Periodic Max
        </h1>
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
        <button
          onClick={() => setAppPhase('start')}
          style={{
            background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)',
            color: '#fff', borderRadius: 8, padding: '7px 14px', cursor: 'pointer',
            fontSize: '0.88rem', fontWeight: 700,
            fontFamily: 'var(--font-nunito), Arial, sans-serif',
          }}
        >
          Menu
        </button>
      </div>

      {/* Periodic table */}
      <PeriodicTable
        activeElement={selectedElement}
        onElementClick={handleElementClick}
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
