import { useState, useEffect, useCallback } from 'react';
import DPadNav, { DPadButton } from './DPadNav';
import AboutCard from './AboutCard';
import ExperienceCard from './ExperienceCard';

const CARDS = [
  { id: 'about', label: 'ABOUT', Component: AboutCard },
  { id: 'experience', label: 'EXPERIENCE', Component: ExperienceCard },
];

export default function CardCarousel({ onBack, isMuted, toggleSound }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [accentColor, setAccentColor] = useState('#22c55e');
  const [isDark, setIsDark] = useState(false);

  const bg = isDark ? '#0a0a0a' : '#ffffff';
  const mutedText = isDark ? '#a3a3a3' : '#9ca3af';

  // CSS custom properties for selection styling
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accentColor);
    const selectionText = isDark ? '#0a0a0a' : '#ffffff';
    document.documentElement.style.setProperty('--selection-text', selectionText);
    return () => {
      document.documentElement.style.removeProperty('--accent');
      document.documentElement.style.removeProperty('--selection-text');
    };
  }, [accentColor, isDark]);

  // ESC to go back to landing
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  const canGoRight = activeIndex < CARDS.length - 1;
  const canGoLeft = activeIndex > 0;

  const goRight = useCallback(() => {
    if (!canGoRight) return;
    setActiveIndex((prev) => prev + 1);
  }, [canGoRight]);

  const goLeft = useCallback(() => {
    if (!canGoLeft) return;
    setActiveIndex((prev) => prev - 1);
  }, [canGoLeft]);

  const ActiveComponent = CARDS[activeIndex].Component;

  return (
    <div
      className="h-screen w-screen flex flex-col items-center justify-start pt-12 px-6 md:px-12 pb-12 overflow-y-auto overflow-x-hidden transition-colors duration-300"
      style={{ backgroundColor: bg }}
    >
      {/* Hidden DPadNav for keyboard arrow handling */}
      <div className="hidden">
        <DPadNav
          onLeft={canGoLeft ? goLeft : null}
          onRight={canGoRight ? goRight : null}
          accentColor={accentColor}
          isDark={isDark}
        />
      </div>
      <div className="max-w-4xl w-full">
        <ActiveComponent
          accentColor={accentColor}
          setAccentColor={setAccentColor}
          isDark={isDark}
          setIsDark={setIsDark}
          isMuted={isMuted}
          toggleSound={toggleSound}
          isActive={true}
        />
      </div>

      {/* Navigation arrow */}
      <div className="mt-4">
        {canGoRight && (
          <DPadButton
            direction="right"
            onClick={goRight}
            accentColor={accentColor}
            isDark={isDark}
          />
        )}
        {canGoLeft && (
          <DPadButton
            direction="left"
            onClick={goLeft}
            accentColor={accentColor}
            isDark={isDark}
          />
        )}
      </div>
    </div>
  );
}
