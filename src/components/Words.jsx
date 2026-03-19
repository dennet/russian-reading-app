import { useState } from 'react';
import { words, categories } from '../data/words';
import { speak } from '../utils/speak';

const categoryEmoji = {
  animals: '🐾',
  family: '👨‍👩‍👧‍👦',
  food: '🍎',
  body: '🙋',
  colors: '🎨',
  numbers: '🔢',
  nature: '🌿',
  home: '🏠',
};

const categoryLabel = {
  animals: 'Animals',
  family: 'Family',
  food: 'Food',
  body: 'Body Parts',
  colors: 'Colors',
  numbers: 'Numbers',
  nature: 'Nature',
  home: 'Home',
};

export default function Words() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [speakingWord, setSpeakingWord] = useState(null);

  const filtered =
    activeCategory === 'all' ? words : words.filter((w) => w.category === activeCategory);

  const handleSpeak = (word) => {
    setSpeakingWord(word.russian);
    speak(word.russian);
    setTimeout(() => setSpeakingWord(null), 1500);
  };

  return (
    <div className="words-page">
      <div className="page-header">
        <h1>Word Practice</h1>
        <p>Click any card to hear the word in Russian!</p>
      </div>

      <div className="category-filters">
        <button
          className={`cat-btn ${activeCategory === 'all' ? 'cat-btn-active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          ✨ All Words
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`cat-btn ${activeCategory === cat ? 'cat-btn-active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {categoryEmoji[cat]} {categoryLabel[cat]}
          </button>
        ))}
      </div>

      <div className="words-count">
        Showing <strong>{filtered.length}</strong> words
        {activeCategory !== 'all' && ` in ${categoryLabel[activeCategory]}`}
      </div>

      <div className="words-grid">
        {filtered.map((word, idx) => (
          <div
            key={idx}
            className={`word-card ${speakingWord === word.russian ? 'word-card-speaking' : ''}`}
            onClick={() => handleSpeak(word)}
          >
            <button
              className="word-card-speaker"
              onClick={(e) => {
                e.stopPropagation();
                handleSpeak(word);
              }}
              title="Hear pronunciation"
            >
              🔊
            </button>
            <div className="word-category-badge">
              {categoryEmoji[word.category]}
            </div>
            <p className="word-russian">{word.russian}</p>
            <p className="word-syllables">{word.syllables}</p>
            <p className="word-english">{word.english}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
