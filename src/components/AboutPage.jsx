import ScoreboardAbout from './ScoreboardAbout';

export default function AboutPage({ onBack, onNavigate, isMuted, toggleSound }) {
  return <ScoreboardAbout onBack={onBack} onNavigate={onNavigate} isMuted={isMuted} toggleSound={toggleSound} />;
}
