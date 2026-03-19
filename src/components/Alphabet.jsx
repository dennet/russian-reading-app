import { useState } from 'react';
import { alphabet } from '../data/alphabet';
import { speak } from '../utils/speak';

export default function Alphabet() {
  const [activeLetter, setActiveLetter] = useState(null);

  const handleLetterClick = (letter) => {
    setActiveLetter(letter);
    speak(letter.name);
  };

  return (
    <div className="alphabet-page">
      <div className="page-header">
        <h1>The Russian Alphabet</h1>
        <p>Click any letter to hear how it sounds!</p>
      </div>

      <div className="alphabet-layout">
        <div className="alphabet-grid">
          {alphabet.map((letter, idx) => (
            <button
              key={idx}
              className={`letter-card ${activeLetter === letter ? 'letter-card-active' : ''}`}
              onClick={() => handleLetterClick(letter)}
              title={`Click to hear "${letter.name}"`}
            >
              <span className="letter-upper">{letter.upper}</span>
              <span className="letter-lower">{letter.lower}</span>
            </button>
          ))}
        </div>

        <div className={`letter-detail-panel ${activeLetter ? 'letter-detail-panel-visible' : ''}`}>
          {activeLetter ? (
            <>
              <div className="detail-letter-display">
                <span className="detail-upper">{activeLetter.upper}</span>
                <span className="detail-lower">{activeLetter.lower}</span>
              </div>
              <div className="detail-info">
                <div className="detail-row">
                  <span className="detail-label">Name:</span>
                  <span className="detail-value detail-name">«{activeLetter.name}»</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Sound:</span>
                  <span className="detail-value">{activeLetter.sound}</span>
                </div>
                <div className="detail-divider" />
                <div className="detail-example-block">
                  <span className="detail-label">Example word:</span>
                  <span className="detail-example-word">{activeLetter.example}</span>
                  <span className="detail-example-meaning">= {activeLetter.exampleMeaning}</span>
                </div>
              </div>
              <div className="detail-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => speak(activeLetter.name)}
                >
                  🔊 Hear Letter
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => speak(activeLetter.example)}
                >
                  🔊 Hear Word
                </button>
              </div>
            </>
          ) : (
            <div className="detail-placeholder">
              <span className="detail-placeholder-icon">👆</span>
              <p>Click a letter to see details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
