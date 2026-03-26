import Card from '../components/Card';
import Button from '../components/Button';
import LevelBar from '../components/LevelBar';
import BadgeShelf from '../components/BadgeShelf';
import RecommendedTasks from '../components/RecommendedTasks';
import { stats, activityFeed, leaderboard, currentUser } from '../utils/data';
import { useGame } from '../context/GameContext';
import './DashboardPage.css';

export default function DashboardPage() {
  const xpPct = Math.round((currentUser.xp / currentUser.xpNext) * 100);
  const {
    points,
    completedCount,
    streak,
    checkedInToday,
    currentLevel,
    checkIn,
  } = useGame();

  return (
    <div>
      {/* Header */}
      <div className="page-header fade-in">
        <h1>
          Good morning, <span className="gradient-text">{currentUser.name.split(' ')[0]}</span> 👋
        </h1>
        <p>Here's your performance overview for today.</p>
      </div>

      {/* ── Gamification hero row ─────────────────────────────────────────── */}
      <div className="gami-hero fade-in fade-in-1">
        {/* Level progress card */}
        <Card padding="lg" glow className="gami-level-card">
          <div className="gami-level-top">
            <div>
              <p className="gami-label">Current Level</p>
              <h2 className="gami-level-name" style={{ color: currentLevel.color }}>
                {currentLevel.icon} {currentLevel.name}
              </h2>
            </div>
            <div className="gami-pts-badge">
              <span className="gami-pts-num">{points}</span>
              <span className="gami-pts-lbl">pts</span>
            </div>
          </div>
          <LevelBar />
          <div className="gami-level-tiers">
            {[
              { name: 'Bronze', icon: '🥉', min: 0 },
              { name: 'Silver', icon: '🥈', min: 100 },
              { name: 'Gold',   icon: '🥇', min: 300 },
            ].map(t => (
              <div key={t.name} className={`gami-tier ${points >= t.min ? 'gami-tier-reached' : ''}`}>
                <span>{t.icon}</span>
                <span>{t.name}</span>
                <span className="gami-tier-min">{t.min}+</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Streak card */}
        <Card padding="lg" className="gami-streak-card">
          <div className="streak-flame-wrap">
            <span className="streak-flame">🔥</span>
            <div className="streak-ring" />
          </div>
          <div className="streak-count">{streak}</div>
          <div className="streak-label">Day Streak</div>
          <p className="streak-tip">
            {checkedInToday
              ? '✅ You checked in today — keep it up!'
              : 'Check in to protect your streak!'}
          </p>
          <Button
            variant={checkedInToday ? 'ghost' : 'primary'}
            size="sm"
            fullWidth
            onClick={checkIn}
            disabled={checkedInToday}
            icon={checkedInToday ? '✓' : '📅'}
          >
            {checkedInToday ? 'Checked In' : 'Check In Today'}
          </Button>
        </Card>

        {/* Session stats card */}
        <Card padding="lg" className="gami-session-card">
          <p className="gami-label">This Session</p>
          <div className="session-stats">
            <div className="session-stat">
              <span className="session-stat-icon">✅</span>
              <span className="session-stat-val">{completedCount}</span>
              <span className="session-stat-lbl">Tasks Done</span>
            </div>
            <div className="session-divider" />
            <div className="session-stat">
              <span className="session-stat-icon">⚡</span>
              <span className="session-stat-val">{points}</span>
              <span className="session-stat-lbl">XP Earned</span>
            </div>
          </div>
          <p className="session-tip">
            {completedCount === 0
              ? 'Complete tasks to start earning XP!'
              : completedCount < 5
              ? `${5 - completedCount} more task${5 - completedCount !== 1 ? 's' : ''} to unlock Consistent badge`
              : completedCount < 10
              ? `${10 - completedCount} more task${10 - completedCount !== 1 ? 's' : ''} to unlock Pro User badge`
              : '🏆 All badges unlocked — you\'re a legend!'}
          </p>
        </Card>
      </div>

      {/* ── Badges + Stat cards ──────────────────────────────────────────────── */}
      <div className="dash-mid-row fade-in fade-in-2">
        {/* Badge shelf */}
        <Card padding="lg" className="badge-card-wrap">
          <BadgeShelf />
        </Card>

        {/* Quick stats column */}
        <div className="quick-stats-col">
          {stats.map((s, i) => (
            <Card key={i} className="stat-card-sm" padding="sm">
              <div className="stat-icon-sm" style={{ background: `${s.color}22`, color: s.color }}>
                {s.icon}
              </div>
              <div>
                <div className="stat-val-sm">{s.value}</div>
                <div className="stat-lbl-sm">{s.label}</div>
                <div className="stat-chg-sm">{s.change}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* ── AI Recommended Tasks ──────────────────────────────────────────── */}
      <div className="dash-recommended fade-in fade-in-3">
        <Card padding="lg" className="rec-card-outer">
          <RecommendedTasks />
        </Card>
      </div>

      {/* ── XP Progress (profile level) + Activity ────────────────────────── */}
      <div className="dash-bottom fade-in fade-in-4">
        {/* Profile XP bar */}
        <Card padding="lg" className="xp-card">
          <div className="xp-header">
            <div>
              <h2 className="section-title">Level {currentUser.level}</h2>
              <p className="xp-sub">{currentUser.xp.toLocaleString()} / {currentUser.xpNext.toLocaleString()} XP</p>
            </div>
            <div className="rank-badge">
              <span>🏅</span> {currentUser.rank}
            </div>
          </div>
          <div className="xp-bar-track">
            <div className="xp-bar-fill" style={{ width: `${xpPct}%` }} />
          </div>
          <div className="xp-footer">
            <span>{xpPct}% to Level {currentUser.level + 1}</span>
            <span>{(currentUser.xpNext - currentUser.xp).toLocaleString()} XP remaining</span>
          </div>
        </Card>

        {/* Activity + Leaderboard */}
        <Card padding="md" className="activity-card">
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>Recent Activity</h2>
          <ul className="activity-list">
            {activityFeed.map(a => (
              <li key={a.id} className="activity-item">
                <span className="activity-icon">{a.icon}</span>
                <div className="activity-info">
                  <p>{a.text}</p>
                  <span className="activity-time">{a.time}</span>
                </div>
                <span className="activity-xp">{a.xp}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card padding="md" className="leaderboard-card">
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>Leaderboard</h2>
          <ul className="lb-list">
            {leaderboard.map(p => (
              <li key={p.rank} className={`lb-item ${p.isMe ? 'lb-me' : ''}`}>
                <span className="lb-rank">
                  {p.rank === 1 ? '🥇' : p.rank === 2 ? '🥈' : p.rank === 3 ? '🥉' : `#${p.rank}`}
                </span>
                <div className="lb-avatar">{p.avatar}</div>
                <div className="lb-info">
                  <span className="lb-name">{p.name}{p.isMe ? ' (You)' : ''}</span>
                  <span className="lb-xp">{p.xp.toLocaleString()} XP</span>
                </div>
                <span className="lb-level">Lv.{p.level}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
