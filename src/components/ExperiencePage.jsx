import { useEffect, useState } from 'react';
import DPadNav from './DPadNav';

export default function ExperiencePage({ onBack, onNavigate, isMuted, toggleSound }) {
  const [accentColor, setAccentColor] = useState('#22c55e');
  const [isDark, setIsDark] = useState(true);

  const bg = isDark ? '#111' : '#ffffff';
  const bodyText = isDark ? '#ffffff' : '#000000';
  const borderAccent = accentColor + '80';
  const borderLight = accentColor + '4D';
  const mutedText = isDark ? '#4b5563' : '#9ca3af';

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accentColor);
    const selectionText = isDark ? '#111' : '#ffffff';
    document.documentElement.style.setProperty('--selection-text', selectionText);
    return () => {
      document.documentElement.style.removeProperty('--accent');
      document.documentElement.style.removeProperty('--selection-text');
    };
  }, [accentColor, isDark]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  return (
    <div
      className="min-h-screen w-screen flex flex-col items-center justify-center p-6 md:p-12 overflow-auto transition-colors duration-300"
      style={{ backgroundColor: bg }}
    >
      {/* Scoreboard card */}
      <div
        className="border-2 p-8 md:p-12 max-w-4xl w-full transition-colors duration-300"
        style={{ borderColor: borderAccent }}
      >
        <h1
          className="font-pixel text-center text-lg md:text-2xl mb-8 transition-colors duration-300"
          style={{ color: accentColor }}
        >
          EXPERIENCE
        </h1>

        <div
          className="border-t-2 mb-8 transition-colors duration-300"
          style={{ borderColor: borderLight }}
        />

        <p
          className="text-center text-sm transition-colors duration-300"
          style={{
            color: bodyText,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace',
          }}
        >
          Coming soon.
        </p>
      </div>

      {/* D-Pad Navigation */}
      <DPadNav
        onLeft={() => onNavigate('about')}
        onRight={null}
        accentColor={accentColor}
        isDark={isDark}
        currentLabel="EXPERIENCE"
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
