import { useGame } from '../context/GameContext';
import './LevelBar.css';

export default function LevelBar({ compact = false }) {
  const { points, currentLevel, nextLevel, levelProgress } = useGame();

  return (
    <div className={`level-bar ${compact ? 'level-bar-compact' : ''}`}>
      {/* Level badge */}
      <div
        className="level-badge"
        style={{
          background: currentLevel.bg,
          borderColor: currentLevel.border,
          color: currentLevel.color,
        }}
      >
        <span className="level-badge-icon">{currentLevel.icon}</span>
        {!compact && <span className="level-badge-name">{currentLevel.name}</span>}
      </div>

      {/* Bar + labels */}
      <div className="level-bar-body">
        {!compact && (
          <div className="level-bar-labels">
            <span style={{ color: currentLevel.color }} className="level-name">
              {currentLevel.name}
            </span>
            <span className="level-pts">
              {points} pts
              {nextLevel ? ` / ${nextLevel.min} for ${nextLevel.icon} ${nextLevel.name}` : ' — Max Level!'}
            </span>
          </div>
        )}

        <div className="level-track">
          <div
            className="level-fill"
            style={{
              width: `${levelProgress}%`,
              background: `linear-gradient(90deg, ${currentLevel.color}, ${nextLevel?.color ?? currentLevel.color})`,
              boxShadow: `0 0 10px ${currentLevel.color}66`,
            }}
          />
        </div>

        {!compact && (
          <div className="level-pct">{Math.round(levelProgress)}% to {nextLevel ? nextLevel.name : 'Max'}</div>
        )}
      </div>
    </div>
  );
}
