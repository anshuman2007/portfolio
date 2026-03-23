import { useState } from 'react';
import LandingPage from './components/LandingPage';
import AboutPage from './components/AboutPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [transitioning, setTransitioning] = useState(false);

  const navigate = (page) => {
    setTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      setTransitioning(false);
    }, 500);
  };

  return (
    <div
      className={`transition-opacity duration-500 ${transitioning ? 'opacity-0' : 'opacity-100'}`}
    >
      {currentPage === 'landing' && (
        <LandingPage onEnter={() => navigate('about')} />
      )}
      {currentPage === 'about' && (
        <AboutPage onBack={() => navigate('landing')} />
      )}
    </div>
  );
}
