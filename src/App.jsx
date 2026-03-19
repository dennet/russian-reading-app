import { useState } from 'react';
import Nav from './components/Nav';
import Home from './components/Home';
import Alphabet from './components/Alphabet';
import Flashcards from './components/Flashcards';
import Quiz from './components/Quiz';
import Words from './components/Words';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'alphabet':
        return <Alphabet />;
      case 'flashcards':
        return <Flashcards />;
      case 'quiz':
        return <Quiz />;
      case 'words':
        return <Words />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <Nav currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
      <footer className="footer">
        <p>🇷🇺 Учимся читать по-русски! — Learning to read in Russian!</p>
      </footer>
    </div>
  );
}
