import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { KaiProvider, useKai } from './context/KaiContext';
import TaskDetailsPage from './pages/TaskDetailsPage';

// --- Shared Components ---

const Card = ({ children, className = '' }) => (
  <div className={`card ${className}`}>{children}</div>
);

const Button = ({ children, onClick, disabled, variant = 'primary', className = '' }) => (
  <button className={`btn ${variant} ${className}`} onClick={onClick} disabled={disabled}>
    {children}
  </button>
);

const GlobalBanner = () => (
  <div className="global-privacy-banner">
    <div className="container">
      <span>🔒 Powered by Hushh AI – Your data is private and fully controlled by you</span>
    </div>
  </div>
);

const Navigation = () => {
  const { user } = useKai();
  const location = useLocation();
  if (!user.isOnboarded) return null;

  return (
    <nav className="nav">
      <div className="container nav-content">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/dashboard" className="logo">Gamora</Link>
          <span className="privacy-pill">Privacy-first AI</span>
        </div>
        <div className="nav-links">
          {['dashboard', 'tasks', 'leaderboard', 'rewards', 'chat'].map(path => (
            <Link
              key={path}
              to={`/${path}`}
              className={`nav-link ${location.pathname === `/${path}` ? 'active' : ''}`}
            >
              {path.charAt(0).toUpperCase() + path.slice(1)}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

// --- Pages ---

const OnboardingPage = () => {
  const { user, setUser } = useKai();
  const [name, setName] = useState('');
  const [pref, setPref] = useState('Productivity');

  if (user.isOnboarded) return <Navigate to="/dashboard" />;

  return (
    <div className="container onboard fade-in">
      <span className="privacy-pill" style={{ marginBottom: '1.5rem' }}>Privacy-first AI</span>
      <h1>Welcome to Gamora</h1>
      <p>A simple, gamified AI assistant powered by Kai AI.</p>
      <div style={{ marginTop: '2.5rem', maxWidth: '400px', width: '100%' }}>
        <input type="text" placeholder="What is your name?" value={name} onChange={e => setName(e.target.value)} className="input" />
        <select value={pref} onChange={e => setPref(e.target.value)} className="input">
          <option>Productivity</option>
          <option>Learning</option>
          <option>Self-care</option>
        </select>
        <Button onClick={() => name.trim() && setUser({ name, preference: pref, isOnboarded: true })} className="w-full">
          Get Started
        </Button>
      </div>
      <div className="consent-footer">Consent-driven system powered by Hushh</div>
    </div>
  );
};

const DashboardPage = () => {
  const { points, user, completedTasks, badges, getBadgesEarned } = useKai();
  const earnedBadges = getBadgesEarned();
  const rank = points > 100 ? 1 : points > 50 ? 2 : 3;

  return (
    <div className="container fade-in">
      <div className="dash-welcome">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1>Hi, {user.name} 👋</h1>
            <p>Your personal AI assistant powered by Hushh</p>
          </div>
          <span className="privacy-pill">Privacy-first AI</span>
        </div>
        <div className="trust-message">Kai AI uses only your consented data</div>
      </div>

      <div className="dash-content">
        <div className="stat-grid">
          <Card className="stat-card">
            <h3>Total Points</h3>
            <span className="stat-value">{points}</span>
          </Card>
          <Card className="stat-card">
            <h3>Badges Earned</h3>
            <span className="stat-value">{earnedBadges.length}</span>
          </Card>
          <Card className="stat-card">
            <h3>Leaderboard Rank</h3>
            <span className="stat-value">#{rank}</span>
          </Card>
        </div>

        <Card className="insight-card">
          <div className="insight-content">
            <span className="insight-icon">💡</span>
            <div className="insight-text">
              <h2 style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>Kai AI Insight</h2>
              <p style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                {completedTasks.length === 0 
                  ? "Welcome! Start your first task to begin your productivity roadmap." 
                  : `You completed ${completedTasks.length} tasks so far. Stay consistent to unlock rewards.`}
              </p>
            </div>
          </div>
        </Card>

        <section style={{ marginTop: '3.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 800 }}>Quick Actions</h2>
          <div className="quick-grid">
            <Link to="/tasks" className="quick-action-card">
              <div className="qa-icon">📋</div>
              <div className="qa-info">
                <span className="qa-label">Daily Tasks</span>
                <span className="qa-sub">Earn XP now</span>
              </div>
            </Link>
            <Link to="/leaderboard" className="quick-action-card">
              <div className="qa-icon">🏆</div>
              <div className="qa-info">
                <span className="qa-label">Leaderboard</span>
                <span className="qa-sub">View rankings</span>
              </div>
            </Link>
            <Link to="/rewards" className="quick-action-card">
              <div className="qa-icon">🎁</div>
              <div className="qa-info">
                <span className="qa-label">Redeem</span>
                <span className="qa-sub">Get rewards</span>
              </div>
            </Link>
          </div>
        </section>

        <section className="achievement-section" style={{ marginTop: '3.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>My Achievements</h2>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{earnedBadges.length} / {badges.length} Unlocked</span>
          </div>
          <div className="badge-grid">
            {badges.map(b => {
              const isEarned = earnedBadges.some(eb => eb.id === b.id);
              return (
                <div key={b.id} className={`badge-card ${isEarned ? 'earned' : 'locked'}`}>
                  <div className="badge-icon-wrap">
                    <span className="badge-icon">{b.icon}</span>
                    {!isEarned && <span className="lock-overlay">🔒</span>}
                  </div>
                  <h4>{b.name}</h4>
                  <p className="badge-desc">{b.desc}</p>
                </div>
              );
            })}
          </div>
          {earnedBadges.length === 0 && (
            <p className="empty-msg">No achievements yet — complete tasks to unlock badges</p>
          )}
        </section>
      </div>
    </div>
  );
};

const TasksPage = () => {
  const { tasks, completedTasks, submittedLinks } = useKai();
  const navigate = useNavigate();

  return (
    <div className="container fade-in">
      <div className="dash-header">
        <div>
          <h1>Tasks</h1>
          <p>Refine your daily habits with AI-powered suggestions.</p>
        </div>
        <span className="privacy-pill">Consent-driven system</span>
      </div>

      <div className="tasks-section" style={{ marginTop: '2.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 800 }}>Recommended by Kai AI</h2>
        <div className="task-grid">
          {tasks.map(task => {
            const isDone = completedTasks.includes(task.id);
            return (
              <Card key={task.id} className={`task-card-premium ${isDone ? 'is-complete' : ''}`}>
                <div className="task-body">
                  <div className="task-header-row">
                    <h3 style={{ display: 'flex', alignItems: 'center' }}>
                      {task.title}
                      {isDone && <span style={{ color: '#10b981', marginLeft: '0.75rem', fontSize: '1.25rem' }}>✓</span>}
                    </h3>
                    <div className="task-reason">Based on your activity</div>
                  </div>
                  <p className="task-desc">{task.desc}</p>
                  <div className="task-footer">
                    <span className="task-points">+{task.points} pts</span>
                  </div>
                </div>
                <div className="task-action">
                  {isDone ? (
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ color: '#10b981', fontWeight: 800, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        ✓ Completed
                      </span>
                      {submittedLinks[task.id] && (
                        <a 
                          href={submittedLinks[task.id]} 
                          target="_blank" 
                          rel="noreferrer"
                          style={{ fontSize: '0.625rem', color: 'var(--primary)', textDecoration: 'none', fontWeight: 700, marginTop: '4px', display: 'block' }}
                        >
                          View Submission ↗
                        </a>
                      )}
                    </div>
                  ) : (
                    <Button 
                      variant="primary" 
                      onClick={() => navigate(`/tasks/${task.id}`)}
                    >
                      Start Task
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const LeaderboardPage = () => {
  const { points, user } = useKai();
  const allPlayers = [
    { name: 'Jordan', points: 450, avatar: 'J' },
    { name: 'Maya', points: 380, avatar: 'M' },
    { name: 'You', points: points, isMe: true, avatar: user.name.charAt(0) || 'U' },
    { name: 'Alex', points: 290, avatar: 'A' },
    { name: 'Riley', points: 150, avatar: 'R' },
    { name: 'Sam', points: 120, avatar: 'S' },
    { name: 'Casey', points: 90, avatar: 'C' },
  ].sort((a,b) => b.points - a.points);

  const top3 = allPlayers.slice(0, 3);
  const others = allPlayers.slice(3);

  return (
    <div className="container fade-in">
      <div className="dash-header">
        <div>
          <h1>Global Ranking</h1>
          <p>Celebrate the achievements of our community.</p>
        </div>
        <span className="privacy-pill">Privacy-first AI</span>
      </div>

      <div className="top-3-container">
        {top3.map((p, i) => (
          <div key={p.name} className={`top3-card rank-${i + 1} ${p.isMe ? 'is-me' : ''}`}>
            <div className="rank-indicator">
              {i === 0 ? <span className="trophy">🥇</span> : i === 1 ? <span className="trophy">🥈</span> : <span className="trophy">🥉</span>}
            </div>
            <div className="avatar-container">
              <div className="avatar">{p.avatar}</div>
              <div className="rank-number">#{i + 1}</div>
            </div>
            <div className="top3-info">
              <div className="name">{p.name} {p.isMe && '(You)'}</div>
              <div className="pts">{p.points.toLocaleString()} pts</div>
            </div>
          </div>
        ))}
      </div>

      <div className="lb-list-premium">
        {others.map((p, i) => (
          <div key={p.name} className={`lb-row ${p.isMe ? 'is-me' : ''}`}>
            <span className="row-rank">#{i + 4}</span>
            <div className="row-avatar">{p.avatar}</div>
            <div className="row-main">
              <span className="row-name">{p.name} {p.isMe && '(You)'}</span>
              <span className="row-pts-small">{p.points.toLocaleString()} XP</span>
            </div>
            <span className="row-pts">{p.points.toLocaleString()} pts</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const RewardsPage = () => {
  const { points, rewards, redeemReward } = useKai();

  return (
    <div className="container fade-in">
      <div className="dash-header">
        <div>
          <h1>Premium Rewards</h1>
          <div className="current-pts">Your Balance: {points} pts</div>
        </div>
        <span className="privacy-pill">Consent-driven system</span>
      </div>
      <p style={{ marginBottom: '3rem' }}>Collect points from tasks to unlock exclusive Gamora merchandise.</p>

      <div className="reward-store-grid">
        {rewards.map(item => {
          const isLocked = points < item.pts;
          return (
            <div key={item.id} className={`reward-item-card ${isLocked ? 'locked' : 'available'}`}>
              <div className="reward-status-tag">
                {isLocked ? '🔒 Locked' : '✨ Available'}
              </div>
              <div className="reward-img-container">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="reward-info">
                <h3>{item.name}</h3>
                <div className="reward-price">
                  <span className="price-val">{item.pts}</span>
                  <span className="price-lbl">pts</span>
                </div>
                <Button 
                  className="w-full" 
                  variant={isLocked ? 'secondary' : 'primary'} 
                  disabled={isLocked}
                  onClick={() => redeemReward(item.id, item.pts)}
                >
                  {isLocked ? `Need ${item.pts - points} more` : 'Redeem Now'}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ChatPage = () => {
  const { messages, sendMessage } = useKai();
  const [inp, setInp] = useState('');

  const handleSend = () => {
    if (inp.trim()) {
      sendMessage(inp);
      setInp('');
    }
  };

  return (
    <div className="container fade-in">
      <div className="dash-header">
        <div>
          <h1>Kai AI – Your Personal Data Agent</h1>
          <p>Runs on Hushh AI</p>
        </div>
        <span className="privacy-pill">Privacy-first AI</span>
      </div>
      <div className="chat-box" style={{ marginTop: '1.5rem' }}>
        <div className="chat-msgs">
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>
              {m.role === 'kai' && <span className="ai-name">Kai AI Assistant</span>}
              {m.text}
            </div>
          ))}
        </div>
        <div className="chat-footer">
          <input type="text" placeholder="Type your message..." value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} className="input" />
          <Button onClick={handleSend}>Send</Button>
        </div>
      </div>
    </div>
  );
};

// --- App Shell ---

export default function App() {
  return (
    <KaiProvider>
      <BrowserRouter>
        <div className="app-shell" style={{ display: 'block' }}>
          <GlobalBanner />
          <Navigation />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<OnboardingPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/tasks/:id" element={<TaskDetailsPage />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
              <Route path="/rewards" element={<RewardsPage />} />
              <Route path="/chat" element={<ChatPage />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </KaiProvider>
  );
}
