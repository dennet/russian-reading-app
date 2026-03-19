import { useState, useEffect, useCallback } from 'react';
import { alphabet } from '../data/alphabet';
import { speak } from '../utils/speak';

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getRandomOptions(correct, pool, key, count = 4) {
  const others = pool.filter((item) => item[key] !== correct[key]);
  const shuffled = shuffleArray(others).slice(0, count - 1);
  return shuffleArray([correct, ...shuffled]);
}

const TOTAL_QUESTIONS = 10;

function getEncouragement(score) {
  if (score === TOTAL_QUESTIONS) return '🏆 Perfect score! Incredible!';
  if (score >= 8) return '🌟 Amazing job! You are a Russian star!';
  if (score >= 6) return '👍 Great work! Keep practising!';
  if (score >= 4) return '😊 Good effort! Try again to improve!';
  return '💪 Keep going! Practice makes perfect!';
}

export default function Quiz() {
  const [mode, setMode] = useState('letterSound'); // 'letterSound' | 'findLetter'
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answered, setAnswered] = useState(false);

  const buildQuestions = useCallback(
    (m) => {
      const shuffled = shuffleArray(alphabet).slice(0, TOTAL_QUESTIONS);
      return shuffled.map((letter) => {
        if (m === 'letterSound') {
          // Show letter, pick correct sound
          const options = getRandomOptions(letter, alphabet, 'sound');
          return { letter, options, correctKey: 'sound' };
        } else {
          // Show sound description, pick correct letter
          const options = getRandomOptions(letter, alphabet, 'upper');
          return { letter, options, correctKey: 'upper' };
        }
      });
    },
    []
  );

  const startQuiz = useCallback(
    (m) => {
      setMode(m);
      setQuestions(buildQuestions(m));
      setCurrentQ(0);
      setSelected(null);
      setScore(0);
      setFinished(false);
      setAnswered(false);
    },
    [buildQuestions]
  );

  useEffect(() => {
    startQuiz('letterSound');
  }, []);

  const handleAnswer = (option) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    const q = questions[currentQ];
    const isCorrect = option[q.correctKey] === q.letter[q.correctKey];
    if (isCorrect) setScore((s) => s + 1);

    // Speak the letter
    speak(q.letter.name);

    setTimeout(() => {
      if (currentQ + 1 >= TOTAL_QUESTIONS) {
        setFinished(true);
      } else {
        setCurrentQ((q) => q + 1);
        setSelected(null);
        setAnswered(false);
      }
    }, 1200);
  };

  const switchMode = (m) => startQuiz(m);

  if (!questions.length) return null;

  if (finished) {
    return (
      <div className="quiz-page">
        <div className="quiz-results">
          <div className="results-icon">
            {score >= 8 ? '🏆' : score >= 5 ? '🌟' : '💪'}
          </div>
          <h2 className="results-title">Quiz Complete!</h2>
          <div className="results-score">
            {score} / {TOTAL_QUESTIONS}
          </div>
          <p className="results-encouragement">{getEncouragement(score)}</p>
          <div className="results-actions">
            <button className="btn btn-primary" onClick={() => startQuiz(mode)}>
              🔄 Play Again
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => switchMode(mode === 'letterSound' ? 'findLetter' : 'letterSound')}
            >
              Switch Mode
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[currentQ];

  return (
    <div className="quiz-page">
      <div className="page-header">
        <h1>Quiz</h1>
        <p>Test your Russian letter knowledge!</p>
      </div>

      <div className="mode-switcher">
        <button
          className={`mode-btn ${mode === 'letterSound' ? 'mode-btn-active' : ''}`}
          onClick={() => switchMode('letterSound')}
        >
          🔤 Letter → Sound
        </button>
        <button
          className={`mode-btn ${mode === 'findLetter' ? 'mode-btn-active' : ''}`}
          onClick={() => switchMode('findLetter')}
        >
          🔊 Sound → Letter
        </button>
      </div>

      <div className="quiz-status">
        <span className="quiz-score">Score: {score}/{TOTAL_QUESTIONS}</span>
        <span className="quiz-progress">Question {currentQ + 1} of {TOTAL_QUESTIONS}</span>
      </div>

      <div className="quiz-progress-bar">
        <div
          className="quiz-progress-fill"
          style={{ width: `${((currentQ) / TOTAL_QUESTIONS) * 100}%` }}
        />
      </div>

      <div className="quiz-card">
        {mode === 'letterSound' ? (
          <div className="quiz-prompt">
            <p className="quiz-prompt-label">What sound does this letter make?</p>
            <div className="quiz-big-letter">
              <span className="quiz-letter-upper">{q.letter.upper}</span>
              <span className="quiz-letter-lower">{q.letter.lower}</span>
            </div>
            <button className="btn-speak-small" onClick={() => speak(q.letter.name)}>
              🔊 Hear it
            </button>
          </div>
        ) : (
          <div className="quiz-prompt">
            <p className="quiz-prompt-label">Which letter makes this sound?</p>
            <div className="quiz-sound-display">
              <p className="quiz-sound-text">{q.letter.sound}</p>
            </div>
            <button className="btn-speak-small" onClick={() => speak(q.letter.name)}>
              🔊 Hear it
            </button>
          </div>
        )}
      </div>

      <div className="quiz-options">
        {q.options.map((option, idx) => {
          let optionClass = 'quiz-option';
          if (answered) {
            const isCorrect = option[q.correctKey] === q.letter[q.correctKey];
            const isSelected = selected && selected[q.correctKey] === option[q.correctKey];
            if (isCorrect) optionClass += ' quiz-option-correct';
            else if (isSelected) optionClass += ' quiz-option-wrong';
          }
          return (
            <button
              key={idx}
              className={optionClass}
              onClick={() => handleAnswer(option)}
              disabled={answered}
            >
              {mode === 'letterSound' ? (
                <span className="option-sound">{option.sound}</span>
              ) : (
                <span className="option-letter">{option.upper} {option.lower}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
