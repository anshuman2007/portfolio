import { useState, useEffect, useRef } from 'react';
import Toolbar from './Toolbar';
import useTextScramble from '../hooks/useTextScramble';
import feedback1 from '../assets/feedback1.png';
import feedback2 from '../assets/feedback2.png';
import feedback3 from '../assets/feedback3.png';

const MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace';

// ──── SWITCH THIS TO COMPARE: 'evidence' | 'borderless' ────
const FRAME_STYLE = 'borderless';

const EXHIBITS = [
  { src: feedback3, label: 'user feedback (i didn\'t pay these people)' },
  { src: feedback2, label: 'user feedback (i didn\'t pay these people)' },
  { src: feedback1, label: 'user feedback (i didn\'t pay these people)' },
];

// ──── Evidence Exhibit Frame ────
function EvidenceFrame({ exhibit, fading, onNext, exhibitIndex, total, accentColor, isDark, bodyText, borderAccent, borderLight }) {
  return (
    <div
      className="mt-6 border-2 p-4 transition-colors duration-300"
      style={{
        borderColor: borderAccent,
        backgroundColor: isDark ? '#0a0a0a' : '#f5f5f5',
        transform: 'rotate(-1deg)',
        boxShadow: isDark ? '4px 4px 0 rgba(0,0,0,0.4)' : '4px 4px 0 rgba(0,0,0,0.1)',
      }}
    >
      <span className="font-pixel text-[10px] transition-colors duration-300" style={{ color: accentColor }}>
        {exhibit.label}
      </span>
      <div
        className="mt-3 mb-3 border overflow-hidden transition-opacity duration-200"
        style={{ borderColor: borderLight, backgroundColor: '#000', opacity: fading ? 0 : 1 }}
      >
        <img src={exhibit.src} alt={exhibit.label} className="w-full max-h-[300px] object-contain" draggable={false} />
      </div>
      <div className="flex items-center justify-between">
        <span className="font-pixel text-[8px] md:text-[10px]" style={{ color: bodyText, opacity: 0.5 }}>
          {String(exhibitIndex + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
        </span>
        <button onClick={onNext} className="font-pixel text-[10px] md:text-xs cursor-pointer transition-colors duration-300" style={{ color: accentColor, background: 'none', border: 'none', padding: 0 }}>
          [N] NEXT
        </button>
      </div>
    </div>
  );
}

// ──── MAIN COMPONENT ────
export default function ExperienceCard({ accentColor, setAccentColor, isDark, setIsDark, isMuted, toggleSound, isActive }) {
  const { text: scrambledTitle } = useTextScramble('EXPERIENCE');
  const [exhibitIndex, setExhibitIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const fadeTimer = useRef(null);

  const bodyText = isDark ? '#d9d9d9' : '#000000';
  const mutedText = isDark ? '#a3a3a3' : '#9ca3af';
  const borderAccent = accentColor + '80';
  const borderLight = accentColor + '4D';

  const cycleExhibit = () => {
    if (fading) return;
    setFading(true);
    fadeTimer.current = setTimeout(() => {
      setExhibitIndex((prev) => (prev + 1) % EXHIBITS.length);
      setFading(false);
    }, 200);
  };

  useEffect(() => {
    return () => { if (fadeTimer.current) clearTimeout(fadeTimer.current); };
  }, []);

  useEffect(() => {
    if (!isActive) return;
    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === 'n') cycleExhibit();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, fading]);

  const exhibit = EXHIBITS[exhibitIndex];
  const frameProps = {
    exhibit, fading, onNext: cycleExhibit, exhibitIndex, total: EXHIBITS.length,
    accentColor, isDark, bodyText, borderAccent, borderLight,
  };

  const isBorderless = FRAME_STYLE === 'borderless';

  return (
    <div
      className={`w-full transition-colors duration-300 ${isBorderless ? 'p-4 md:p-8' : 'border-2 p-8 md:p-12'}`}
      style={{
        borderColor: isBorderless ? 'transparent' : borderAccent,
        backgroundColor: isBorderless ? 'transparent' : (isDark ? '#111' : '#ffffff'),
      }}
    >
      <div className="flex items-center justify-between mb-8">
        <h1
          className="font-pixel text-lg md:text-2xl transition-colors duration-300"
          style={{ color: accentColor }}
        >
          {scrambledTitle}
        </h1>
        <Toolbar
          accentColor={accentColor}
          setAccentColor={setAccentColor}
          isDark={isDark}
          setIsDark={setIsDark}
          isMuted={isMuted}
          toggleSound={toggleSound}
        />
      </div>

      <div className="border-t mb-10 transition-colors duration-300" style={{ borderColor: borderLight }} />

      <div
        className="text-[10px] md:text-sm leading-loose transition-colors duration-300"
        style={{ color: bodyText, fontFamily: MONO_FONT }}
      >
        {/* TIXR */}
        <div className="mb-10">
          <h2 className="font-pixel mb-1 transition-colors duration-300" style={{ color: accentColor }}>
            TIXR — product manager
          </h2>
          <p className="text-[9px] md:text-xs mb-6" style={{ color: mutedText, fontFamily: MONO_FONT }}>
            sept 2024 - present
          </p>

          <div className="space-y-4">
            <p>* built a benefits product from scratch used by enterprise clients to enable fans to get early access, discounts, and credits</p>
            <p>* shipped the benefits experience on the native app; 50k+ users discovered and redeemed benefits at launch</p>
            <p>* led development of an internal text-to-sql tool using rag that automates client reporting; cut the data team&apos;s request backlog by 40%</p>
          </div>

          {/* Evidence Exhibit */}
          <EvidenceFrame {...frameProps} />
        </div>

        {/* Divider */}
        <div className="border-t mb-10 transition-colors duration-300" style={{ borderColor: borderLight }} />

        {/* ZOOMINFO */}
        <div>
          <h2 className="font-pixel mb-1 transition-colors duration-300" style={{ color: accentColor }}>
            ZOOMINFO — product manager, data platform
          </h2>
          <p className="text-[9px] md:text-xs mb-6" style={{ color: mutedText, fontFamily: MONO_FONT }}>
            oct 2021 - aug 2024
          </p>

          <div className="space-y-4">
            <p>* owned the data tools platform used by 250+ contributors to label, edit, and enrich a 600m+ contacts database</p>
            <p>* integrated gpt-3.5 into the data pipeline to auto-generate sales intelligence signals, 4x-ing contributor productivity</p>
            <p>* launched a self-serve annotation platform so the ops team could spin up data labeling workflows on demand</p>
            <p>* owned post-acquisition integration of comparably&apos;s datasets; shipped the &ldquo;likely to listen&rdquo; engagement signal</p>
          </div>
        </div>
      </div>
    </div>
  );
}
