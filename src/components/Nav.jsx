export default function Nav({ currentPage, setCurrentPage }) {
  const navItems = [
    { id: 'home', label: '🏠 Home' },
    { id: 'alphabet', label: '🔤 Alphabet' },
    { id: 'flashcards', label: '🃏 Flashcards' },
    { id: 'quiz', label: '🧠 Quiz' },
    { id: 'words', label: '📚 Words' },
  ];

  return (
    <nav className="nav">
      <div className="nav-brand" onClick={() => setCurrentPage('home')}>
        <span className="nav-logo">🇷🇺</span>
        <span className="nav-title">Учимся читать!</span>
      </div>
      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              className={`nav-btn ${currentPage === item.id ? 'nav-btn-active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
