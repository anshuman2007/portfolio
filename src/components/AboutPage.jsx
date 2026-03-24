import ScoreboardAbout from './ScoreboardAbout';

export default function AboutPage({ onBack, isMuted, toggleSound }) {
  return <ScoreboardAbout onBack={onBack} isMuted={isMuted} toggleSound={toggleSound} />;
}
