import { useEffect } from 'react';
import finalScreenshot from '../assets/fifa_updated.png';

export default function LandingPage({ onEnter, isMuted, toggleSound }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter') onEnter();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onEnter]);

  return (
    <div
      className="h-screen w-screen bg-black flex items-center justify-center overflow-hidden cursor-pointer relative"
      onClick={onEnter}
    >
      <img
        src={finalScreenshot}
        alt="ANSHU EST 2000"
        className="max-w-full max-h-full object-contain"
        style={{ imageRendering: 'pixelated' }}
        draggable={false}
      />

      {/* Sound toggle */}
      <button
        onClick={toggleSound}
        className="absolute top-4 right-4 font-pixel text-gray-400 hover:text-white transition-colors cursor-pointer"
        style={{ fontSize: 'clamp(10px, 1.5vw, 16px)' }}
      >
        {isMuted ? '♫ OFF' : '♫ ON'}
      </button>

      {/* Press ENTER overlay */}
      <span
        className="absolute bottom-[12%] font-pixel text-white animate-blink"
        style={{ fontSize: 'clamp(8px, 1.2vw, 14px)' }}
      >
        Press ENTER.
      </span>
    </div>
  );
}
