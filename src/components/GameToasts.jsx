import { useEffect, useState } from 'react';
import { useGame } from '../context/GameContext';
import './GameToasts.css';

// ── Badge unlock toast ─────────────────────────────────────────────────────────
function BadgeToast({ badge, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="game-toast badge-toast">
      <div className="gt-particles">
        {[...Array(8)].map((_, i) => (
          <span key={i} className="gt-particle" style={{ '--i': i }} />
        ))}
      </div>
      <span className="gt-icon">{badge.icon}</span>
      <div className="gt-body">
        <p className="gt-title">Badge Unlocked!</p>
        <p className="gt-sub">{badge.name} — {badge.desc}</p>
      </div>
      <button className="gt-close" onClick={onClose}>✕</button>
    </div>
  );
}

// ── Level-up toast ─────────────────────────────────────────────────────────────
function LevelUpToast({ msg, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="game-toast levelup-toast">
      <span className="gt-icon">⚡</span>
      <div className="gt-body">
        <p className="gt-title">Level Up!</p>
        <p className="gt-sub">{msg}</p>
      </div>
      <button className="gt-close" onClick={onClose}>✕</button>
    </div>
  );
}

// ── Generic notification ───────────────────────────────────────────────────────
function GenericNotif({ notif, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  const style = notif.type === 'error'
    ? { borderColor: 'rgba(248,113,113,0.35)', background: 'rgba(17,24,39,0.92)', boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 30px rgba(248,113,113,0.15)' }
    : { borderColor: 'rgba(52,211,153,0.35)', background: 'rgba(17,24,39,0.92)', boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 30px rgba(52,211,153,0.15)' };

  return (
    <div className="game-toast generic-toast" style={style}>
      <span className="gt-icon" style={{ fontSize: '1.4rem' }}>
        {notif.type === 'error' ? '❌' : '✅'}
      </span>
      <div className="gt-body">
        <p className="gt-sub" style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{notif.msg}</p>
      </div>
      <button className="gt-close" onClick={onClose}>✕</button>
    </div>
  );
}

export default function GameToasts() {
  const { pendingBadge, levelUpMsg, notification } = useGame();
  const [dismissedBadge, setDismissedBadge] = useState(false);
  const [dismissedLevel, setDismissedLevel] = useState(false);
  const [dismissedNotif, setDismissedNotif] = useState(false);

  useEffect(() => { if (pendingBadge)  setDismissedBadge(false); }, [pendingBadge]);
  useEffect(() => { if (levelUpMsg)    setDismissedLevel(false); }, [levelUpMsg]);
  useEffect(() => { if (notification)  setDismissedNotif(false); }, [notification]);

  return (
    <div className="game-toasts-container">
      {pendingBadge && !dismissedBadge && (
        <BadgeToast badge={pendingBadge} onClose={() => setDismissedBadge(true)} />
      )}
      {levelUpMsg && !dismissedLevel && (
        <LevelUpToast msg={levelUpMsg} onClose={() => setDismissedLevel(true)} />
      )}
      {notification && !dismissedNotif && (
        <GenericNotif notif={notification} onClose={() => setDismissedNotif(true)} />
      )}
    </div>
  );
}
