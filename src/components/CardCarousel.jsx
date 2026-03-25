import { useState, useEffect, useCallback } from 'react';
import Toolbar from './Toolbar';
import DPadNav from './DPadNav';
import AboutCard from './AboutCard';
import ExperienceCard from './ExperienceCard';

const CARDS = [
  { id: 'about', label: 'ABOUT', Component: AboutCard },
  { id: 'experience', label: 'EXPERIENCE', Component: ExperienceCard },
];

function getCardStyle(stackPosition, animDirection) {
  const baseOffset = stackPosition * 20;
  const baseScale = 1 - stackPosition * 0.05;
  const zIndex = 10 - stackPosition;
  const baseOpacity = stackPosition === 0 ? 1 : stackPosition === 1 ? 0.7 : 0.4;

  const base = {
    position: stackPosition === 0 ? 'relative' : 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    transformOrigin: 'top left',
    pointerEvents: stackPosition === 0 ? 'auto' : 'none',
    overflow: stackPosition === 0 ? 'visible' : 'hidden',
    maxHeight: stackPosition === 0 ? 'none' : '100%',
  };

  // --- RIGHT animation: top card flies out, others shift forward ---
  if (animDirection === 'right') {
    if (stackPosition === 0) {
      return {
        ...base,
        position: 'absolute',
        transform: 'translateX(-120%) translateY(-20px) scale(0.9) rotate(-3deg)',
        opacity: 0,
        zIndex: 11,
        transition: 'all 500ms cubic-bezier(0.4, 0, 0.2, 1)',
      };
    }
    const targetOffset = (stackPosition - 1) * 20;
    const targetScale = 1 - (stackPosition - 1) * 0.05;
    return {
      ...base,
      position: 'absolute',
      transform: `translate(${targetOffset}px, ${targetOffset}px) scale(${targetScale})`,
      zIndex: zIndex + 1,
      opacity: stackPosition === 1 ? 1 : 0.7,
      transition: 'all 500ms cubic-bezier(0.4, 0, 0.2, 1)',
    };
  }

  // --- LEFT-PREP: incoming card placed off-screen, no transition ---
  if (animDirection === 'left-prep') {
    if (stackPosition === -1) {
      return {
        ...base,
        position: 'absolute',
        transform: 'translateX(-120%) translateY(-20px) scale(0.9) rotate(-3deg)',
        opacity: 0,
        zIndex: 11,
        transition: 'none',
      };
    }
    return {
      ...base,
      position: stackPosition === 0 ? 'relative' : 'absolute',
      transform: `translate(${baseOffset}px, ${baseOffset}px) scale(${baseScale})`,
      zIndex,
      opacity: baseOpacity,
      transition: 'none',
    };
  }

  // --- LEFT: incoming card flies in, others shift back ---
  if (animDirection === 'left') {
    if (stackPosition === -1) {
      return {
        ...base,
        position: 'absolute',
        transform: 'translate(0px, 0px) scale(1)',
        opacity: 1,
        zIndex: 11,
        transition: 'all 500ms cubic-bezier(0.4, 0, 0.2, 1)',
      };
    }
    const targetOffset = (stackPosition + 1) * 20;
    const targetScale = 1 - (stackPosition + 1) * 0.05;
    return {
      ...base,
      position: stackPosition === 0 ? 'relative' : 'absolute',
      transform: `translate(${targetOffset}px, ${targetOffset}px) scale(${targetScale})`,
      zIndex: zIndex - 1,
      opacity: stackPosition === 0 ? 0.7 : 0.4,
      transition: 'all 500ms cubic-bezier(0.4, 0, 0.2, 1)',
    };
  }

  // --- Resting state ---
  return {
    ...base,
    transform: `translate(${baseOffset}px, ${baseOffset}px) scale(${baseScale})`,
    zIndex,
    opacity: baseOpacity,
    transition: 'all 500ms cubic-bezier(0.4, 0, 0.2, 1)',
  };
}

export default function CardCarousel({ onBack, isMuted, toggleSound }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animDirection, setAnimDirection] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [accentColor, setAccentColor] = useState('#22c55e');
  const [isDark, setIsDark] = useState(true);

  const bg = isDark ? '#111' : '#ffffff';
  const mutedText = isDark ? '#4b5563' : '#9ca3af';

  // CSS custom properties for selection styling
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accentColor);
    const selectionText = isDark ? '#111' : '#ffffff';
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
    if (animating || !canGoRight) return;
    setAnimating(true);
    setAnimDirection('right');
    setTimeout(() => {
      setActiveIndex((prev) => prev + 1);
      setAnimDirection(null);
      setAnimating(false);
    }, 500);
  }, [animating, canGoRight]);

  const goLeft = useCallback(() => {
    if (animating || !canGoLeft) return;
    setAnimating(true);
    setAnimDirection('left-prep');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimDirection('left');
        setTimeout(() => {
          setActiveIndex((prev) => prev - 1);
          setAnimDirection(null);
          setAnimating(false);
        }, 500);
      });
    });
  }, [animating, canGoLeft]);

  // Build visible cards array
  const getVisibleCards = () => {
    const cards = [];

    // During left animation, include the incoming card at stackPosition -1
    if ((animDirection === 'left-prep' || animDirection === 'left') && activeIndex > 0) {
      const incoming = CARDS[activeIndex - 1];
      cards.push({ ...incoming, stackPosition: -1 });
    }

    // Current active card + up to 2 behind
    for (let i = 0; i < 3 && activeIndex + i < CARDS.length; i++) {
      cards.push({ ...CARDS[activeIndex + i], stackPosition: i });
    }

    return cards;
  };

  const visibleCards = getVisibleCards();

  return (
    <div
      className="h-screen w-screen flex flex-col items-center justify-start pt-12 px-6 md:px-12 pb-12 overflow-y-auto overflow-x-hidden transition-colors duration-300"
      style={{ backgroundColor: bg }}
    >
      {/* Toolbar above the stack */}
      <div className="mb-6">
        <Toolbar
          accentColor={accentColor}
          setAccentColor={setAccentColor}
          isDark={isDark}
          setIsDark={setIsDark}
          isMuted={isMuted}
          toggleSound={toggleSound}
        />
      </div>

      {/* Card stack container */}
      <div
        className="relative max-w-4xl w-full"
        style={{ paddingRight: '40px', paddingBottom: '40px' }}
      >
        {visibleCards.map((card) => {
          const { id, Component, stackPosition } = card;
          const style = getCardStyle(stackPosition, animDirection);
          return (
            <div key={id} style={style}>
              <Component
                accentColor={accentColor}
                isDark={isDark}
                isActive={stackPosition === 0 && !animating}
              />
            </div>
          );
        })}
      </div>

      {/* D-Pad Navigation */}
      <DPadNav
        onLeft={canGoLeft ? goLeft : null}
        onRight={canGoRight ? goRight : null}
        accentColor={accentColor}
        isDark={isDark}
        currentLabel={CARDS[activeIndex].label}
      />

      {/* Press ESC */}
      <span
        className="font-pixel text-[8px] md:text-[10px] animate-blink cursor-pointer mt-4 transition-colors duration-300"
        style={{ color: mutedText }}
        onClick={onBack}
      >
        Press ESC.
      </span>
    </div>
  );
}
