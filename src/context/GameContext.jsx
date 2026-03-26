import { createContext, useContext, useState, useCallback } from 'react';
import { currentUser } from '../utils/data';

// ─── Constants ─────────────────────────────────────────────────────────────────

export const LEVELS = [
  { name: 'Bronze', min: 0,   max: 100, color: '#cd7f32', bg: 'rgba(205,127,50,0.15)',  border: 'rgba(205,127,50,0.35)',  icon: '🥉' },
  { name: 'Silver', min: 100, max: 300, color: '#94a3b8', bg: 'rgba(148,163,184,0.15)', border: 'rgba(148,163,184,0.35)', icon: '🥈' },
  { name: 'Gold',   min: 300, max: Infinity, color: '#fbbf24', bg: 'rgba(251,191,36,0.15)', border: 'rgba(251,191,36,0.35)', icon: '🥇' },
];

export const LEVEL_ORDER = { Bronze: 0, Silver: 1, Gold: 2 };

export const BADGES = [
  { id: 'starter',    name: 'Starter',   desc: 'Complete your first task', icon: '🌟', requiredTasks: 1,  rarity: 'common',    color: '#34d399' },
  { id: 'consistent', name: 'Consistent', desc: 'Complete 5 tasks',        icon: '🔥', requiredTasks: 5,  rarity: 'rare',      color: '#f97316' },
  { id: 'pro',        name: 'Pro User',   desc: 'Complete 10 tasks',       icon: '👑', requiredTasks: 10, rarity: 'legendary', color: '#fbbf24' },
];

// Referral bonus amounts
const REFERRAL_COIN_BONUS  = 150;
const REFERRAL_POINT_BONUS = 25;

// ─── Context ───────────────────────────────────────────────────────────────────

const GameContext = createContext(null);

export function GameProvider({ children }) {
  // ── Core game state ────────────────────────────────────────────────────────
  const [points, setPoints]               = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [streak, setStreak]               = useState(3);
  const [checkedInToday, setCheckedInToday] = useState(false);

  // ── Economy ────────────────────────────────────────────────────────────────
  const [coins, setCoins]                 = useState(currentUser.coins);  // 2450
  const [redeemedVoucherIds, setRedeemedVoucherIds] = useState([]);

  // ── Referral ───────────────────────────────────────────────────────────────
  const [referralCount, setReferralCount] = useState(0);
  const [referralBonusTotal, setReferralBonusTotal] = useState(0);

  // ── Badges & notifications ─────────────────────────────────────────────────
  const [unlockedIds, setUnlockedIds]   = useState([]);
  const [pendingBadge, setPendingBadge] = useState(null);
  const [levelUpMsg, setLevelUpMsg]     = useState(null);
  const [prevLevelName, setPrevLevelName] = useState('Bronze');

  // ── Notifications queue (generic toasts) ──────────────────────────────────
  const [notification, setNotification] = useState(null); // { msg, type: 'success'|'error'|'info' }

  const showNotif = useCallback((msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  }, []);

  // ── Derived: level ─────────────────────────────────────────────────────────
  const currentLevel =
    LEVELS.find(l => points >= l.min && points < l.max) ?? LEVELS[LEVELS.length - 1];

  const nextLevel = LEVELS[LEVELS.indexOf(currentLevel) + 1] ?? null;

  const levelProgress = nextLevel
    ? Math.min(100, ((points - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100)
    : 100;

  // ── Badge check ────────────────────────────────────────────────────────────
  const checkBadges = useCallback((newCount, currentUnlocked) => {
    let updated = [...currentUnlocked];
    BADGES.forEach(badge => {
      if (newCount >= badge.requiredTasks && !updated.includes(badge.id)) {
        updated = [...updated, badge.id];
        setPendingBadge(badge);
        setTimeout(() => setPendingBadge(null), 4000);
      }
    });
    return updated;
  }, []);

  // ── Level-up check ─────────────────────────────────────────────────────────
  const checkLevelUp = useCallback((newPoints, oldLevelName) => {
    const newLevel = LEVELS.find(l => newPoints >= l.min && newPoints < l.max)
      ?? LEVELS[LEVELS.length - 1];
    if (newLevel.name !== oldLevelName) {
      setLevelUpMsg(`${newLevel.icon} ${newLevel.name}`);
      setTimeout(() => setLevelUpMsg(null), 4000);
    }
    return newLevel.name;
  }, []);

  // ── earnXP ─────────────────────────────────────────────────────────────────
  const earnXP = useCallback((xp) => {
    setPoints(prev => {
      const next = prev + xp;
      setPrevLevelName(oldName => {
        checkLevelUp(next, oldName);
        return (LEVELS.find(l => next >= l.min && next < l.max) ?? LEVELS[LEVELS.length - 1]).name;
      });
      return next;
    });
    setCompletedCount(prev => {
      const next = prev + 1;
      setUnlockedIds(curr => checkBadges(next, curr));
      return next;
    });
  }, [checkBadges, checkLevelUp]);

  // ── loseXP ────────────────────────────────────────────────────────────────
  const loseXP = useCallback((xp) => {
    setPoints(prev => Math.max(0, prev - xp));
    setCompletedCount(prev => Math.max(0, prev - 1));
  }, []);

  // ── Streak check-in ────────────────────────────────────────────────────────
  const checkIn = useCallback(() => {
    if (!checkedInToday) {
      setStreak(s => s + 1);
      setCheckedInToday(true);
    }
  }, [checkedInToday]);

  // ── Redeem a COIN-based store reward ──────────────────────────────────────
  const redeemCoins = useCallback((cost) => {
    if (coins < cost) return false;
    setCoins(c => c - cost);
    return true;
  }, [coins]);

  // ── Redeem a POINTS-based voucher ─────────────────────────────────────────
  const redeemVoucher = useCallback((voucher) => {
    const requiredRank = LEVEL_ORDER[voucher.requiredLevel] ?? 0;
    const currentRank  = LEVEL_ORDER[currentLevel.name] ?? 0;

    if (currentRank < requiredRank) {
      showNotif(`🔒 Requires ${voucher.requiredLevel} level to redeem.`, 'error');
      return false;
    }
    if (points < voucher.pointsCost) {
      showNotif(`❌ Not enough points. Need ${voucher.pointsCost} pts.`, 'error');
      return false;
    }
    setPoints(p => Math.max(0, p - voucher.pointsCost));
    setRedeemedVoucherIds(prev => [...prev, voucher.id]);
    showNotif(`🎉 "${voucher.name}" redeemed successfully!`, 'success');
    return true;
  }, [points, currentLevel, showNotif]);

  // ── Referral bonus ─────────────────────────────────────────────────────────
  const addReferral = useCallback(() => {
    setReferralCount(c => c + 1);
    setCoins(c => c + REFERRAL_COIN_BONUS);
    setPoints(p => {
      const next = p + REFERRAL_POINT_BONUS;
      setPrevLevelName(oldName => {
        checkLevelUp(next, oldName);
        return (LEVELS.find(l => next >= l.min && next < l.max) ?? LEVELS[LEVELS.length - 1]).name;
      });
      return next;
    });
    setReferralBonusTotal(t => t + REFERRAL_COIN_BONUS);
    showNotif(`🎉 Referral bonus! +${REFERRAL_COIN_BONUS} coins & +${REFERRAL_POINT_BONUS} pts added!`, 'success');
  }, [checkLevelUp, showNotif]);

  return (
    <GameContext.Provider
      value={{
        // State
        points,
        completedCount,
        streak,
        checkedInToday,
        coins,
        referralCount,
        referralBonusTotal,
        redeemedVoucherIds,
        unlockedIds,
        pendingBadge,
        levelUpMsg,
        notification,
        // Derived
        currentLevel,
        nextLevel,
        levelProgress,
        // Actions
        earnXP,
        loseXP,
        checkIn,
        redeemCoins,
        redeemVoucher,
        addReferral,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);
