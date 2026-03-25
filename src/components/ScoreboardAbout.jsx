import { useEffect, useState, useRef } from 'react';
import useTextScramble from '../hooks/useTextScramble';
import DPadNav from './DPadNav';

const COLORS = [
  { name: 'green', hex: '#22c55e' },
  { name: 'red', hex: '#ef4444' },
  { name: 'blue', hex: '#3b82f6' },
  { name: 'purple', hex: '#a855f7' },
  { name: 'orange', hex: '#f97316' },
];

function AnimatedLink({ href, children, highlightColor }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline cursor-pointer font-bold"
      style={{ color: highlightColor }}
    >
      {children}
    </a>
  );
}

function DarkLightToggle({ isDark, setIsDark, borderColor, accentColor }) {
  const iconColor = isDark ? '#ffffff' : '#000000';
  const activeBg = accentColor + '4D'; // 30% opacity

  return (
    <div
      className="flex items-center border overflow-hidden h-[34px]"
      style={{ borderColor }}
    >
      <button
        onClick={() => setIsDark(false)}
        className="h-full px-2 cursor-pointer transition-colors duration-200 text-xs flex items-center justify-center"
        style={{
          color: iconColor,
          backgroundColor: !isDark ? activeBg : 'transparent',
        }}
      >
        ☀
      </button>
      <button
        onClick={() => setIsDark(true)}
        className="h-full px-2 cursor-pointer transition-colors duration-200 text-xs flex items-center justify-center"
        style={{
          color: iconColor,
          backgroundColor: isDark ? activeBg : 'transparent',
        }}
      >
        ☾
      </button>
    </div>
  );
}

function ColorPicker({ accentColor, setAccentColor, isDark, borderColor }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const chevronColor = isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 border cursor-pointer transition-colors h-[34px]"
        style={{ borderColor }}
      >
        <span
          className="inline-block w-3 h-3 rounded-full"
          style={{ backgroundColor: accentColor }}
        />
        <span className="text-[10px]" style={{ color: chevronColor }}>▼</span>
      </button>

      {open && (
        <div
          className="absolute top-full right-0 mt-2 py-2 rounded border min-w-[140px] z-50"
          style={{
            borderColor,
            backgroundColor: isDark ? '#111' : '#ffffff',
          }}
        >
          {COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => {
                setAccentColor(c.hex);
                setOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-2 cursor-pointer transition-colors font-pixel text-[10px]"
              style={{
                color: isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span
                className="inline-block w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: c.hex }}
              />
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ScoreboardAbout({ onBack, onNavigate, isMuted, toggleSound }) {
  const [accentColor, setAccentColor] = useState('#22c55e');
  const [isDark, setIsDark] = useState(true);
  const { text: scrambledName } = useTextScramble('ANSHUMAN MAHALLEY');

  const bg = isDark ? '#111' : '#ffffff';
  const bodyText = isDark ? '#ffffff' : '#000000';
  const highlightText = accentColor;
  const borderAccent = accentColor + '80';
  const borderLight = accentColor + '4D';
  const mutedText = isDark ? '#4b5563' : '#9ca3af';
  const selectionText = isDark ? '#111' : '#ffffff';

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accentColor);
    document.documentElement.style.setProperty('--selection-text', selectionText);
    return () => {
      document.documentElement.style.removeProperty('--accent');
      document.documentElement.style.removeProperty('--selection-text');
    };
  }, [accentColor, selectionText]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onBack();
      const key = e.key.toLowerCase();
      if (key === 'l') window.open('https://linkedin.com/in/anshumahalley', '_blank');
      if (key === 'e') window.location.href = 'mailto:mahalleyanshuman@gmail.com';
      if (key === 'g') window.open('https://www.goodreads.com/review/list/168197447', '_blank');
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
        className="border-2 p-8 md:p-12 max-w-4xl w-full transition-colors duration-300 relative"
        style={{ borderColor: borderAccent }}
      >
        {/* Name + Toolbar row */}
        <div className="flex items-center justify-between mb-8">
          {/* Spacer for centering name */}
          <div className="flex items-center gap-2 invisible">
            <ColorPicker accentColor={accentColor} setAccentColor={setAccentColor} isDark={isDark} borderColor={borderAccent} />
            <DarkLightToggle isDark={isDark} setIsDark={setIsDark} borderColor={borderAccent} accentColor={accentColor} />
            <button className="h-[34px] px-3 border font-pixel text-[10px]">♫</button>
          </div>

          {/* Name */}
          <h1
            className="font-pixel text-center text-lg md:text-2xl leading-relaxed transition-colors duration-300"
            style={{ color: accentColor }}
          >
            {scrambledName}
          </h1>

          {/* Toolbar */}
          <div className="flex items-center gap-2">
            <ColorPicker
              accentColor={accentColor}
              setAccentColor={setAccentColor}
              isDark={isDark}
              borderColor={borderAccent}
            />
            <DarkLightToggle
              isDark={isDark}
              setIsDark={setIsDark}
              borderColor={borderAccent}
              accentColor={accentColor}
            />
            <button
              onClick={toggleSound}
              className="h-[34px] px-3 border cursor-pointer font-pixel text-[10px] transition-colors duration-300"
              style={{
                borderColor: borderAccent,
                color: isDark ? '#ffffff' : '#000000',
              }}
            >
              {isMuted ? '♫ OFF' : '♫ ON'}
            </button>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t-2 mb-8 transition-colors duration-300"
          style={{ borderColor: borderLight }}
        />

        {/* About me */}
        <div
          className="text-[10px] md:text-sm leading-loose space-y-8 transition-colors duration-300"
          style={{ color: bodyText, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace' }}
        >
          {/* Currently */}
          <div>
            <h2
              className="font-pixel mb-4 transition-colors duration-300"
              style={{ color: accentColor }}
            >
              ABOUT ME
            </h2>
            <ul className="space-y-3 list-none">
              <li>
                product manager at{' '}
                <AnimatedLink href="https://creators.tixr.com/products/tixr" highlightColor={highlightText}>
                  tixr
                </AnimatedLink>
                , building consumer products for live entertainment - memberships, benefits, & loyalty experiences for sports teams & their fans
              </li>
              <li>
                finished my{' '}
                <AnimatedLink href="https://master.stat.ucla.edu/" highlightColor={highlightText}>
                  ms in applied statistics
                </AnimatedLink>
                {' '}at <span style={{ color: highlightText }}>ucla</span>, where i wrote my master&apos;s thesis on fraud detection with asymmetric costs
              </li>
              <li>
                research at the intersection of{' '}
ai agents & memory
              </li>
            </ul>
          </div>

          {/* Previously */}
          <div>
            <h2
              className="font-pixel mb-4 transition-colors duration-300"
              style={{ color: accentColor }}
            >
              PREVIOUSLY
            </h2>
            <ul className="space-y-3 list-none">
              <li>
                data product manager at{' '}
                <AnimatedLink href="https://www.zoominfo.com/" highlightColor={highlightText}>
                  zoominfo
                </AnimatedLink>
                , shipped everything from internal AB testing platforms, automating sales signals generation using LLMs and data labeling workflows for HITL workflows
              </li>
              <li>worked across product analytics, data science & product management roles from series A to enterprise companies</li>
              <li>studied statistics at ucla</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t-2 my-8 transition-colors duration-300"
          style={{ borderColor: borderLight }}
        />

        {/* Links with keyboard hints */}
        <div className="flex justify-center gap-6 md:gap-8 font-pixel text-[10px] md:text-xs">
          <a
            href="https://linkedin.com/in/anshumahalley"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300"
            style={{ color: accentColor }}
          >
            [L] LINKEDIN
          </a>
          <a
            href="mailto:mahalleyanshuman@gmail.com"
            className="transition-colors duration-300"
            style={{ color: accentColor }}
          >
            [E] EMAIL
          </a>
          <a
            href="https://www.goodreads.com/review/list/168197447"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300"
            style={{ color: accentColor }}
          >
            [G] GOODREADS
          </a>
        </div>
      </div>

      {/* D-Pad Navigation */}
      <DPadNav
        onLeft={null}
        onRight={onNavigate ? () => onNavigate('experience') : null}
        accentColor={accentColor}
        isDark={isDark}
        currentLabel="ABOUT"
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
