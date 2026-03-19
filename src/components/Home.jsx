export default function Home({ setCurrentPage }) {
  const sections = [
    {
      id: 'alphabet',
      icon: '🔤',
      title: 'Alphabet',
      subtitle: 'Learn all 33 letters',
      color: 'var(--purple)',
    },
    {
      id: 'flashcards',
      icon: '🃏',
      title: 'Flashcards',
      subtitle: 'Flip & practice',
      color: 'var(--green)',
    },
    {
      id: 'quiz',
      icon: '🧠',
      title: 'Quiz',
      subtitle: 'Test your knowledge',
      color: 'var(--orange)',
    },
    {
      id: 'words',
      icon: '📚',
      title: 'Words',
      subtitle: 'Learn common words',
      color: 'var(--pink)',
    },
  ];

  return (
    <div className="home">
      <div className="home-hero">
        <div className="home-flag">🇷🇺</div>
        <h1 className="home-title">Learn to Read Russian!</h1>
        <p className="home-tagline">Учимся читать по-русски!</p>
        <p className="home-subtitle">
          Start your adventure with the Russian alphabet — 33 amazing letters!
        </p>
      </div>

      <div className="home-grid">
        {sections.map((section) => (
          <button
            key={section.id}
            className="home-card"
            style={{ '--card-color': section.color }}
            onClick={() => setCurrentPage(section.id)}
          >
            <span className="home-card-icon">{section.icon}</span>
            <span className="home-card-title">{section.title}</span>
            <span className="home-card-sub">{section.subtitle}</span>
          </button>
        ))}
      </div>

      <div className="home-fun-facts">
        <h2>Did you know?</h2>
        <div className="fun-facts-grid">
          <div className="fun-fact">
            <span className="fun-fact-num">33</span>
            <span className="fun-fact-label">Letters in the Russian alphabet</span>
          </div>
          <div className="fun-fact">
            <span className="fun-fact-num">~170M</span>
            <span className="fun-fact-label">People speak Russian worldwide</span>
          </div>
          <div className="fun-fact">
            <span className="fun-fact-num">1000+</span>
            <span className="fun-fact-label">Years of written Russian history</span>
          </div>
        </div>
      </div>
    </div>
  );
}
