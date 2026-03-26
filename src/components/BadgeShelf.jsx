import { BADGES } from '../context/GameContext';
import { useGame } from '../context/GameContext';
import './BadgeShelf.css';

const RARITY_COLORS = {
  common:    { color: '#34d399', glow: 'rgba(52,211,153,0.4)' },
  rare:      { color: '#f97316', glow: 'rgba(249,115,22,0.4)' },
  legendary: { color: '#fbbf24', glow: 'rgba(251,191,36,0.45)' },
};

export default function BadgeShelf() {
  const { unlockedIds, completedCount } = useGame();

  return (
    <div className="badge-shelf">
      <div className="badge-shelf-header">
        <h2 className="section-title">Badges</h2>
        <span className="badge-shelf-count">
          {unlockedIds.length} / {BADGES.length} unlocked
        </span>
      </div>

      <div className="badge-grid">
        {BADGES.map(badge => {
          const unlocked = unlockedIds.includes(badge.id);
          const rc = RARITY_COLORS[badge.rarity];
          const progress = Math.min(100, (completedCount / badge.requiredTasks) * 100);

          return (
            <div
              key={badge.id}
              className={`badge-card ${unlocked ? 'badge-unlocked' : 'badge-locked'}`}
              style={unlocked ? { '--glow-color': rc.glow, '--badge-color': rc.color } : {}}
            >
              {/* Icon */}
              <div className={`badge-icon-wrap ${unlocked ? 'badge-icon-lit' : ''}`}>
                <span className="badge-icon">{badge.icon}</span>
                {unlocked && <div className="badge-glow-ring" />}
              </div>

              {/* Info */}
              <div className="badge-info">
                <p className="badge-name">{badge.name}</p>
                <p className="badge-desc">{badge.desc}</p>

                {/* Mini progress if locked */}
                {!unlocked && (
                  <div className="badge-progress-wrap">
                    <div className="badge-progress-track">
                      <div
                        className="badge-progress-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="badge-progress-label">
                      {Math.min(completedCount, badge.requiredTasks)}/{badge.requiredTasks}
                    </span>
                  </div>
                )}
              </div>

              {/* Status chip */}
              <span
                className="badge-status"
                style={unlocked
                  ? { background: `${rc.color}20`, color: rc.color, borderColor: `${rc.color}40` }
                  : {}}
              >
                {unlocked ? '✓ Earned' : '🔒 Locked'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
