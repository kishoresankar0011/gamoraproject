import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './OnboardingPage.css';

const steps = [
  { icon: '⚡', title: 'Earn XP', desc: 'Complete tasks to earn experience points and level up.' },
  { icon: '🔥', title: 'Keep Streaks', desc: 'Show up every day and grow your consecutive-day streak.' },
  { icon: '🎁', title: 'Unlock Rewards', desc: 'Spend your coins on themes, boosts, and exclusive cosmetics.' },
];

export default function OnboardingPage() {
  const navigate = useNavigate();

  return (
    <div className="onboarding-page">
      {/* BG Blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="onboarding-center">
        {/* Badge */}
        <div className="ob-badge fade-in">
          <span>🎮</span> Welcome to
        </div>

        {/* Logo */}
        <h1 className="ob-title fade-in fade-in-1">
          <span className="gradient-text">Arcade</span>
        </h1>

        <p className="ob-subtitle fade-in fade-in-2">
          Turn your productivity into a game. Complete tasks, build streaks,
          level up, and unlock insane rewards.
        </p>

        {/* Feature cards */}
        <div className="ob-features fade-in fade-in-3">
          {steps.map((s, i) => (
            <div key={i} className="ob-feature-card glass">
              <span className="ob-feature-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="ob-cta fade-in fade-in-4">
          <Button
            size="lg"
            onClick={() => navigate('/dashboard')}
            icon="🚀"
          >
            Start Playing
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => navigate('/dashboard')}
          >
            View Demo
          </Button>
        </div>

        <p className="ob-note fade-in fade-in-4">
          No sign-up required · 100% free to start
        </p>
      </div>
    </div>
  );
}
