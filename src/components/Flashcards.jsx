import { useState, useCallback } from 'react';
import { alphabet } from '../data/alphabet';
import { words } from '../data/words';
import { speak } from '../utils/speak';

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Flashcards() {
  const [mode, setMode] = useState('letters'); // 'letters' | 'words'
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [deck, setDeck] = useState(alphabet);

  const switchMode = (newMode) => {
    setMode(newMode);
    setIsFlipped(false);
    setCurrentIndex(0);
    setDeck(newMode === 'letters' ? alphabet : words);
  };

  const handleShuffle = useCallback(() => {
    setDeck((prev) => shuffleArray(prev));
    setCurrentIndex(0);
    setIsFlipped(false);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((i) => (i > 0 ? i - 1 : deck.length - 1));
    setIsFlipped(false);
  };

  const handleNext = () => {
    setCurrentIndex((i) => (i < deck.length - 1 ? i + 1 : 0));
    setIsFlipped(false);
  };

  const handleFlip = () => setIsFlipped((f) => !f);

  const card = deck[currentIndex];

  const handleSpeak = () => {
    if (mode === 'letters') {
      speak(card.name);
    } else {
      speak(card.russian);
    }
  };

  return (
    <div className="flashcards-page">
      <div className="page-header">
        <h1>Flashcards</h1>
        <p>Click the card or the Flip button to reveal the answer!</p>
      </div>

      <div className="mode-switcher">
        <button
          className={`mode-btn ${mode === 'letters' ? 'mode-btn-active' : ''}`}
          onClick={() => switchMode('letters')}
        >
          🔤 Letters
        </button>
        <button
          className={`mode-btn ${mode === 'words' ? 'mode-btn-active' : ''}`}
          onClick={() => switchMode('words')}
        >
          📚 Words
        </button>
      </div>

      <div className="progress-bar-row">
        <span className="progress-text">
          Card {currentIndex + 1} of {deck.length}
        </span>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="flashcard-scene" onClick={handleFlip}>
        <div className={`flashcard ${isFlipped ? 'flashcard-flipped' : ''}`}>
          {/* Front */}
          <div className="flashcard-face flashcard-front">
            {mode === 'letters' ? (
              <>
                <div className="fc-letter-display">
                  <span className="fc-upper">{card.upper}</span>
                  <span className="fc-lower">{card.lower}</span>
                </div>
                <p className="fc-hint">Tap to flip!</p>
              </>
            ) : (
              <>
                <div className="fc-word-display">
                  <span className="fc-russian">{card.russian}</span>
                </div>
                <p className="fc-hint">Tap to flip!</p>
              </>
            )}
          </div>
          {/* Back */}
          <div className="flashcard-face flashcard-back">
            {mode === 'letters' ? (
              <>
                <div className="fc-back-content">
                  <p className="fc-back-label">Letter name:</p>
                  <p className="fc-back-name">«{card.name}»</p>
                  <p className="fc-back-label">Sounds like:</p>
                  <p className="fc-back-sound">{card.sound}</p>
                  <div className="fc-divider" />
                  <p className="fc-back-label">Example:</p>
                  <p className="fc-back-example">{card.example}</p>
                  <p className="fc-back-meaning">({card.exampleMeaning})</p>
                </div>
              </>
            ) : (
              <>
                <div className="fc-back-content">
                  <p className="fc-back-label">English:</p>
                  <p className="fc-back-name">{card.english}</p>
                  <p className="fc-back-label">Syllables:</p>
                  <p className="fc-back-syllables">{card.syllables}</p>
                  <p className="fc-back-label">Category:</p>
                  <p className="fc-back-category">{card.category}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flashcard-controls">
        <button className="btn btn-ghost" onClick={handlePrev}>
          ← Prev
        </button>
        <button className="btn btn-secondary" onClick={handleFlip}>
          🔄 Flip
        </button>
        <button className="btn btn-primary" onClick={handleSpeak}>
          🔊 Speak
        </button>
        <button className="btn btn-ghost" onClick={handleShuffle}>
          🔀 Shuffle
        </button>
        <button className="btn btn-ghost" onClick={handleNext}>
          Next →
        </button>
      </div>
    </div>
  );
}
