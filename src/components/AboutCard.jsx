import { useEffect } from 'react';
import useTextScramble from '../hooks/useTextScramble';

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

export default function AboutCard({ accentColor, isDark, isActive }) {
  const { text: scrambledName } = useTextScramble('ANSHUMAN MAHALLEY');

  const bodyText = isDark ? '#ffffff' : '#000000';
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
      className="border-2 p-8 md:p-12 w-full transition-colors duration-300"
      style={{
        borderColor: borderAccent,
        backgroundColor: isDark ? '#111' : '#ffffff',
      }}
    >
      {/* Name */}
      <div className="flex items-center justify-center mb-8">
        <h1
          className="font-pixel text-center text-lg md:text-2xl leading-relaxed transition-colors duration-300"
          style={{ color: accentColor }}
        >
          {scrambledName}
        </h1>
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
  );
}
