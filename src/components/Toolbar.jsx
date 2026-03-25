import { useEffect, useState, useRef } from 'react';

const COLORS = [
  { name: 'green', hex: '#22c55e' },
  { name: 'red', hex: '#ef4444' },
  { name: 'blue', hex: '#3b82f6' },
  { name: 'purple', hex: '#a855f7' },
  { name: 'orange', hex: '#f97316' },
];

function DarkLightToggle({ isDark, setIsDark, borderColor, accentColor }) {
  const iconColor = isDark ? '#ffffff' : '#000000';
  const activeBg = accentColor + '4D';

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

export default function Toolbar({ accentColor, setAccentColor, isDark, setIsDark, isMuted, toggleSound }) {
  const borderAccent = accentColor + '80';

  return (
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
  );
}
