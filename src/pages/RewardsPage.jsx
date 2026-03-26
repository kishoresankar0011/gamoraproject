import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { rewards, voucherRewards } from '../utils/data';
import { useGame, LEVELS, LEVEL_ORDER } from '../context/GameContext';
import './RewardsPage.css';

// ── Helpers ───────────────────────────────────────────────────────────────────
const RARITY_COLORS = {
  common:    { color: '#94a3b8', bg: 'rgba(148,163,184,0.1)', border: 'rgba(148,163,184,0.25)' },
  rare:      { color: '#818cf8', bg: 'rgba(99,102,241,0.12)',  border: 'rgba(99,102,241,0.3)' },
  epic:      { color: '#f472b6', bg: 'rgba(244,114,182,0.12)', border: 'rgba(244,114,182,0.3)' },
  legendary: { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)',  border: 'rgba(251,191,36,0.3)' },
};

const VOUCHER_LEVEL_COLORS = {
  Bronze: { color: '#cd7f32', bg: 'rgba(205,127,50,0.12)', border: 'rgba(205,127,50,0.3)' },
  Silver: { color: '#94a3b8', bg: 'rgba(148,163,184,0.12)', border: 'rgba(148,163,184,0.3)' },
  Gold:   { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)', border: 'rgba(251,191,36,0.3)' },
};

const TABS = ['Vouchers', 'Store', 'Referrals'];

// ─── Referral code (mocked) ────────────────────────────────────────────────────
const REFERRAL_CODE = 'ARCADE-ALEX42';
const REFERRAL_STEPS = [
  { icon: '📤', title: 'Share your code', desc: 'Send your unique referral link to friends.' },
  { icon: '✅', title: 'Friend signs up', desc: 'They join Arcade and complete their first task.' },
  { icon: '🎁', title: 'Both get rewarded', desc: 'You earn 150 coins + 25 pts per referral.' },
];

// ─── Vouchers tab ─────────────────────────────────────────────────────────────
function VouchersTab() {
  const { points, currentLevel, redeemedVoucherIds, redeemVoucher } = useGame();

  return (
    <div>
      {/* Points balance */}
      <Card padding="md" className="voucher-balance-card">
        <div className="vbc-left">
          <span className="vbc-icon">⚡</span>
          <div>
            <p className="vbc-pts">{points} <span>pts</span></p>
            <p className="vbc-sub">Available gamification points</p>
          </div>
        </div>
        <div className="vbc-level" style={{ background: VOUCHER_LEVEL_COLORS[currentLevel.name].bg, borderColor: VOUCHER_LEVEL_COLORS[currentLevel.name].border, color: VOUCHER_LEVEL_COLORS[currentLevel.name].color }}>
          {currentLevel.icon} {currentLevel.name} Level
        </div>
      </Card>

      {/* Level unlock map */}
      <div className="level-map">
        {LEVELS.map(lvl => {
          const lc = VOUCHER_LEVEL_COLORS[lvl.name];
          const unlocked = LEVEL_ORDER[currentLevel.name] >= LEVEL_ORDER[lvl.name];
          const count = voucherRewards.filter(v => v.requiredLevel === lvl.name).length;
          return (
            <div key={lvl.name} className={`level-map-step ${unlocked ? 'level-map-unlocked' : ''}`} style={unlocked ? { borderColor: lc.border, background: lc.bg } : {}}>
              <span style={{ color: unlocked ? lc.color : 'var(--text-muted)' }}>{lvl.icon}</span>
              <span className="lm-name" style={{ color: unlocked ? lc.color : 'var(--text-muted)' }}>{lvl.name}</span>
              <span className="lm-count">{count} rewards</span>
              {unlocked && <span className="lm-check">✓</span>}
            </div>
          );
        })}
      </div>

      {/* Voucher grid */}
      <div className="voucher-grid">
        {voucherRewards.map(v => {
          const redeemed  = redeemedVoucherIds.includes(v.id);
          const userRank  = LEVEL_ORDER[currentLevel.name] ?? 0;
          const reqRank   = LEVEL_ORDER[v.requiredLevel] ?? 0;
          const locked    = userRank < reqRank;
          const canAfford = points >= v.pointsCost;
          const lc        = VOUCHER_LEVEL_COLORS[v.requiredLevel];

          return (
            <Card
              key={v.id}
              padding="md"
              className={`voucher-card ${locked ? 'voucher-locked' : ''} ${redeemed ? 'voucher-redeemed' : ''} ${v.highlight && !locked ? 'voucher-highlight' : ''}`}
            >
              {v.highlight && !locked && <span className="voucher-featured-tag">⭐ Popular</span>}
              {locked && <span className="voucher-lock-tag">🔒 {v.requiredLevel}</span>}

              <div className={`voucher-icon ${locked ? 'voucher-icon-locked' : ''}`}>{v.icon}</div>
              <h3 className="voucher-name">{v.name}</h3>
              <p className="voucher-brand">{v.brand}</p>
              <p className="voucher-desc">{v.description}</p>

              {/* Required level chip */}
              <span className="voucher-level-chip" style={{ background: lc.bg, borderColor: lc.border, color: lc.color }}>
                {v.requiredLevel} required
              </span>

              <div className="voucher-footer">
                <span className="voucher-cost">⚡ {v.pointsCost} pts</span>
                {redeemed ? (
                  <span className="voucher-redeemed-chip">✓ Redeemed</span>
                ) : locked ? (
                  <Button variant="ghost" size="sm" disabled>🔒 Locked</Button>
                ) : (
                  <Button
                    variant={canAfford ? 'primary' : 'ghost'}
                    size="sm"
                    disabled={!canAfford}
                    onClick={() => redeemVoucher(v)}
                  >
                    {canAfford ? 'Redeem' : 'Need pts'}
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─── Store tab (coin-based) ──────────────────────────────────────────────────
const STORE_CATS = ['All', 'Theme', 'Boost', 'Protection', 'Cosmetic', 'Feature'];

function StoreTab() {
  const { coins, redeemCoins } = useGame();
  const [ownedIds, setOwnedIds] = useState(rewards.filter(r => r.owned).map(r => r.id));
  const [cat, setCat]           = useState('All');
  const [localCoins, setLocalCoins] = useState(coins);

  const filtered = cat === 'All' ? rewards : rewards.filter(r => r.category === cat);

  const purchase = (reward) => {
    if (ownedIds.includes(reward.id)) return;
    const ok = redeemCoins(reward.cost);
    if (!ok) return;
    setLocalCoins(c => c - reward.cost);
    setOwnedIds(prev => [...prev, reward.id]);
  };

  const displayCoins = coins; // use live context value

  return (
    <div>
      <Card padding="md" className="voucher-balance-card" style={{ marginBottom: '1.25rem' }}>
        <div className="vbc-left">
          <span className="vbc-icon">🪙</span>
          <div>
            <p className="vbc-pts">{displayCoins.toLocaleString()} <span>coins</span></p>
            <p className="vbc-sub">Earn by completing tasks & referrals</p>
          </div>
        </div>
      </Card>

      <div className="reward-cats">
        {STORE_CATS.map(c => (
          <button key={c} className={`filter-tab ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      <div className="rewards-grid">
        {filtered.map(r => {
          const owned  = ownedIds.includes(r.id);
          const rc     = RARITY_COLORS[r.rarity];
          return (
            <Card key={r.id} padding="md" className={`reward-card ${owned ? 'reward-owned' : ''}`} style={{ borderColor: owned ? 'rgba(52,211,153,0.3)' : undefined }}>
              <span className="rarity-tag" style={{ background: rc.bg, borderColor: rc.border, color: rc.color }}>{r.rarity}</span>
              <div className="reward-icon">{r.icon}</div>
              <h3 className="reward-name">{r.name}</h3>
              <p className="reward-desc">{r.description}</p>
              <div className="reward-footer">
                <span className="reward-cost">🪙 {r.cost.toLocaleString()}</span>
                {owned
                  ? <span className="reward-owned-badge">✓ Owned</span>
                  : <Button variant="secondary" size="sm" onClick={() => purchase(r)} disabled={displayCoins < r.cost}>Buy</Button>
                }
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─── Referrals tab ────────────────────────────────────────────────────────────
function ReferralsTab() {
  const { referralCount, referralBonusTotal, coins, addReferral } = useGame();
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard?.writeText(REFERRAL_CODE).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="referral-wrap">
      {/* Hero */}
      <Card padding="lg" className="referral-hero-card">
        <div className="rh-blobs">
          <div className="rh-blob rh-blob-1" />
          <div className="rh-blob rh-blob-2" />
        </div>
        <div className="rh-content">
          <span className="rh-emoji">🤝</span>
          <h2>Invite Friends, Earn Rewards</h2>
          <p>Share your referral code and earn <strong>150 coins + 25 pts</strong> for every friend who joins Arcade.</p>
        </div>
      </Card>

      {/* Stats row */}
      <div className="ref-stats-row">
        <Card padding="md" className="ref-stat-card">
          <span className="ref-stat-icon">👥</span>
          <span className="ref-stat-val">{referralCount}</span>
          <span className="ref-stat-lbl">Friends Referred</span>
        </Card>
        <Card padding="md" className="ref-stat-card">
          <span className="ref-stat-icon">🪙</span>
          <span className="ref-stat-val">{referralBonusTotal}</span>
          <span className="ref-stat-lbl">Coins from Referrals</span>
        </Card>
        <Card padding="md" className="ref-stat-card">
          <span className="ref-stat-icon">🪙</span>
          <span className="ref-stat-val">{coins.toLocaleString()}</span>
          <span className="ref-stat-lbl">Total Coin Balance</span>
        </Card>
      </div>

      {/* Referral code */}
      <Card padding="lg" className="ref-code-card">
        <p className="ref-code-label">Your Referral Code</p>
        <div className="ref-code-box">
          <span className="ref-code-text">{REFERRAL_CODE}</span>
          <button className={`ref-copy-btn ${copied ? 'copied' : ''}`} onClick={copyCode}>
            {copied ? '✓ Copied!' : '📋 Copy'}
          </button>
        </div>
        <p className="ref-code-note">Share this code with friends. They'll get 100 coins on sign-up!</p>
      </Card>

      {/* How it works */}
      <div className="ref-steps-row">
        {REFERRAL_STEPS.map((step, i) => (
          <Card key={i} padding="md" className="ref-step-card">
            <span className="ref-step-num">{i + 1}</span>
            <span className="ref-step-icon">{step.icon}</span>
            <h4>{step.title}</h4>
            <p>{step.desc}</p>
          </Card>
        ))}
      </div>

      {/* Simulate referral */}
      <Card padding="lg" className="ref-simulate-card">
        <div className="ref-sim-left">
          <h3>🧪 Simulate a Referral</h3>
          <p>Test the referral system — click to simulate a friend joining via your code.</p>
        </div>
        <Button variant="primary" size="md" icon="🎁" onClick={addReferral}>
          Claim Referral Bonus
        </Button>
      </Card>
    </div>
  );
}

// ─── Main RewardsPage ─────────────────────────────────────────────────────────
export default function RewardsPage() {
  const [activeTab, setActiveTab] = useState('Vouchers');
  const { completedCount } = useGame();

  return (
    <div>
      {/* Daily summary banner */}
      {completedCount > 0 && (
        <div className="daily-summary-banner fade-in">
          <span className="dsb-icon">📊</span>
          <div>
            <p className="dsb-text">
              You completed <strong>{completedCount} task{completedCount !== 1 ? 's' : ''}</strong> today
              {completedCount >= 5 ? ' — incredible focus! 🏆' : completedCount >= 3 ? ' — great work! 🔥' : ' — great start! 💪'}
            </p>
            <p className="dsb-sub">Keep going to unlock more rewards.</p>
          </div>
        </div>
      )}

      <div className="page-header fade-in">
        <h1>Reward <span className="gradient-text">Hub</span></h1>
        <p>Redeem your points, shop with coins, and grow through referrals.</p>
      </div>

      {/* Tabs */}
      <div className="reward-tabs fade-in fade-in-1">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`reward-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'Vouchers' && '🎫 '}
            {tab === 'Store'    && '🛍️ '}
            {tab === 'Referrals' && '🤝 '}
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="fade-in fade-in-2">
        {activeTab === 'Vouchers'  && <VouchersTab />}
        {activeTab === 'Store'     && <StoreTab />}
        {activeTab === 'Referrals' && <ReferralsTab />}
      </div>
    </div>
  );
}
