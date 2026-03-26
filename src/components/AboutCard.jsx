import { useEffect } from 'react';
import useTextScramble from '../hooks/useTextScramble';
import Toolbar from './Toolbar';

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

export default function AboutCard({ accentColor, setAccentColor, isDark, setIsDark, isMuted, toggleSound, isActive }) {
  const { text: scrambledName } = useTextScramble('ANSHUMAN MAHALLEY');

  const bodyText = isDark ? '#d9d9d9' : '#000000';
  const highlightText = accentColor;
  const borderAccent = accentColor + '80';
  const borderLight = accentColor + '4D';

  useEffect(() => {
    if (!isActive) return;
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (key === 'l') window.open('https://linkedin.com/in/anshumahalley', '_blank');
      if (key === 'e') window.location.href = 'mailto:mahalleyanshuman@gmail.com';
      if (key === 'g') window.open('https://www.goodreads.com/review/list/168197447', '_blank');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive]);

  return (
    <div
      className="w-full p-4 md:p-8 transition-colors duration-300"
      style={{
        borderColor: 'transparent',
        backgroundColor: 'transparent',
      }}
    >
      {/* Name + Toolbar */}
      <div className="flex items-center justify-between mb-8">
        <h1
          className="font-pixel text-lg md:text-2xl transition-colors duration-300"
          style={{ color: accentColor }}
        >
          {scrambledName}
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

      {/* Divider */}
      <div
        className="border-t mb-8 transition-colors duration-300"
        style={{ borderColor: borderLight }}
      />

      {/* About me */}
      <div
        className="text-[10px] md:text-sm leading-loose space-y-8 transition-colors duration-300"
        style={{ color: bodyText, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace' }}
      >
        {/* About Me */}
        <div>
          <h2
            className="font-pixel mb-4 transition-colors duration-300"
            style={{ color: accentColor }}
          >
            ABOUT ME
          </h2>
          <p className="mb-4">
            i&apos;m a product manager interested in applied ai research, building consumer products, and designing software that feels good to use.
          </p>
          <ul className="space-y-3 list-none [&>li]:pl-[2ch] [&>li]:[text-indent:-2ch]">
            <li>
              * product manager at{' '}
              <AnimatedLink href="https://creators.tixr.com/products/tixr" highlightColor={highlightText}>
                tixr
              </AnimatedLink>
              {' '}&mdash; building benefits & loyalty products for live entertainment fans
            </li>
            <li>
              * previously led product at{' '}
              <AnimatedLink href="https://www.zoominfo.com/" highlightColor={highlightText}>
                zoominfo
              </AnimatedLink>
              {' '}&mdash; automated sales signal generation using llms and built internal tooling for data editing & enrichment
            </li>
            <li>
              * bs + ms in{' '}
              <AnimatedLink href="https://master.stat.ucla.edu/" highlightColor={highlightText}>
                applied statistics
              </AnimatedLink>
              {' '}from <span style={{ color: highlightText }}>ucla</span>
            </li>
          </ul>
        </div>

        {/* What I'm Into */}
        <div>
          <h2
            className="font-pixel mb-4 transition-colors duration-300"
            style={{ color: accentColor }}
          >
            WHAT I&apos;M INTO
          </h2>
          <ul className="space-y-3 list-none [&>li]:pl-[2ch] [&>li]:[text-indent:-2ch]">
            <li>* applied ai &mdash; curious about agent memory, evals, and retrieval systems. reading papers, not writing them (yet)</li>
            <li>* design as craft &mdash; learning and building apps (with lots of coffee and claude code)</li>
            <li>* in my free time, i&apos;m training for an open water swim race or watching the premier league</li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div
        className="border-t my-8 transition-colors duration-300"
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
  );
}
