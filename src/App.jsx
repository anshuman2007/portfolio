import { useState, useEffect, useRef } from 'react';
import LandingPage from './components/LandingPage';
import AboutPage from './components/AboutPage';
import audioClip from './assets/audio_clip.mp3';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [transitioning, setTransitioning] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(audioClip);
    audio.loop = true;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const toggleSound = (e) => {
    if (e) e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted) {
      audio.play();
    } else {
      audio.pause();
    }
    setIsMuted(!isMuted);
  };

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
        <LandingPage
          onEnter={() => navigate('about')}
          isMuted={isMuted}
          toggleSound={toggleSound}
        />
      )}
      {currentPage === 'about' && (
        <AboutPage
          onBack={() => navigate('landing')}
          isMuted={isMuted}
          toggleSound={toggleSound}
        />
      )}
    </div>
  );
}
