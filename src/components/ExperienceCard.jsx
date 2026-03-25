export default function ExperienceCard({ accentColor, isDark }) {
  const bodyText = isDark ? '#ffffff' : '#000000';
  const borderAccent = accentColor + '80';
  const borderLight = accentColor + '4D';

  return (
    <div
      className="border-2 p-8 md:p-12 w-full transition-colors duration-300"
      style={{
        borderColor: borderAccent,
        backgroundColor: isDark ? '#111' : '#ffffff',
      }}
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
  );
}
