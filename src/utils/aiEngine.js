// ─────────────────────────────────────────────────────────────────────────────
// Arcade AI Engine — smart mock responses with keyword context matching
// ─────────────────────────────────────────────────────────────────────────────

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const RESPONSES = {
  greeting: [
    "Hey! 👋 I'm **Arcade AI**, your personal productivity co-pilot. Ask me anything about your tasks, XP, streaks, or rewards!",
    "Hello there! 🎮 Ready to level up today? I can help you prioritize tasks, strategize your XP gains, or just chat. What's on your mind?",
    "Good to see you! ⚡ I've been analyzing your recent activity. You're doing great — want some tips on hitting Gold level faster?",
  ],

  tasks: [
    "📋 To maximize your XP today, I'd recommend starting with **high-priority tasks** first. Your *API integration* task alone gives 200 XP — that's a big win!\n\n**Pro tip:** Completing tasks in the morning boosts your streak consistency by 67% based on behavioral patterns.",
    "Great question on tasks! Here's my analysis:\n\n• **High priority** tasks give the best XP-to-effort ratio\n• Your *Performance optimisation* task (150 XP) is a good next target\n• Completing 5 tasks unlocks the 🔥 **Consistent** badge\n\nWant me to order your task list by XP efficiency?",
    "Looking at your open tasks:\n\n1. 🔴 *API integration* — 200 XP (highest value!)\n2. 🔴 *Performance optimisation* — 150 XP\n3. 🟡 *Accessibility audit* — 90 XP\n\nI'd tackle them in that order. You'll hit Silver level after just the first one!",
  ],

  rewards: [
    "🎁 For your current coin balance (2,450 coins), here's my recommendation:\n\n• **Streak Shield** (300 coins) — great insurance for busy weeks\n• **XP Booster x2** (800 coins) — best ROI if you plan to do 5+ tasks soon\n\nSave the rest for the **Gold Badge** — it's worth it for leaderboard visibility! 🥇",
    "Smart question! The **XP Booster x2** is mathematically the best purchase if you have high-XP tasks queued. Pair it with your *API integration* task for a massive 400 XP boost in one shot! ⚡",
    "The **Streak Shield** is underrated! It's only 300 coins but saves your streak on those days when life gets busy. I'd grab that first before anything else. Think of it as streak insurance. 🛡️",
  ],

  streak: [
    "🔥 Your 3-day streak is building momentum! Here's how to protect it:\n\n1. **Check in daily** even if you only complete 1 small task\n2. Buy a **Streak Shield** from the rewards store\n3. Set a daily reminder for your easiest task\n\nStreaks compound — at 7 days you get a **50 XP bonus** automatically!",
    "Streaks are the most underrated feature! Once you hit 7 consecutive days, the XP multiplier kicks in. The fastest way to grow yours is to complete at least one *low-priority* task per day — even the 60 XP ones count! 💪",
    "Great focus on streaks! Fun fact: users who maintain a 5+ day streak complete **3x more tasks** on average. Your current streak of 3 days puts you in the top 40% already. Keep going! 🚀",
  ],

  level: [
    "⚡ Level system breakdown:\n\n• **Bronze** (0–100 pts) — where everyone starts\n• **Silver** (100–300 pts) — mid tier, unlocks better rewards\n• **Gold** (300+ pts) — elite status on the leaderboard\n\nYou're earning pts from every completed task. The *API integration* task alone is worth 200 pts — one task to potential Silver!",
    "Your XP strategy should be:\n\n1. Complete the **200 XP tasks** first (API integration)\n2. Use an **XP Booster** when you have 3–4 tasks lined up\n3. Maintain your streak for **daily bonuses**\n\nAt this pace, you could hit Gold tier by end of week! 🥇",
    "XP tip: Don't underestimate the *Streak Shield*! A broken streak means lost daily XP bonuses. The 300-coin shield pays for itself after 3 protected days. Smart players always keep one in reserve. 🧠",
  ],

  badge: [
    "🏅 Your badge roadmap:\n\n• **🌟 Starter** — Complete 1 task (easy!)\n• **🔥 Consistent** — Complete 5 tasks (great for mid-game)\n• **👑 Pro User** — Complete 10 tasks (elite status!)\n\nBadges don't just look cool — they unlock leaderboard perks. I'd aim for *Consistent* this week, it's very achievable!",
    "Badges are social proof on the leaderboard! The **🔥 Consistent** badge is the most impactful for your current stage. You need 5 task completions — that's totally doable in a single focused session. Want a task sequence to get there efficiently?",
  ],

  motivation: [
    "You've got this! 💪 Remember: every expert was once a beginner. The fact that you're here, building habits, already puts you ahead of 90% of people.\n\nSmall consistent actions > big occasional bursts. Trust the system!",
    "Here's something to fuel your session:\n\n> *\"Discipline is choosing between what you want now and what you want most.\"*\n\nYour long-term goal: **Gold tier + Pro User badge**. Short-term action: close one task right now. Let's go! 🚀",
    "Feeling stuck? Try the **2-minute rule**: if a task takes less than 2 minutes, do it immediately. Once you start, momentum kicks in. Your *Accessibility audit* task could be your entry point today! 🎯",
  ],

  tips: [
    "🧠 **Productivity tips from Arcade AI:**\n\n1. **Batch similar tasks** — group Dev tasks together for flow state\n2. **Time-box** — set 25-min sprints per task (Pomodoro)\n3. **High XP first** — start sessions with your biggest-ticket tasks\n4. **Daily check-in** — even 1 task keeps your streak alive\n\nWhich tip would you like me to expand on?",
    "**Leveling up fast guide:**\n\n• Morning: Complete 1 high-priority task (200 XP)\n• Afternoon: 2 medium tasks (90+80 XP)\n• Evening: Check in to preserve streak\n• Weekly: Check the reward store with excess coins\n\nThis routine could take you from Bronze to Gold in under a week! ⚡",
  ],

  leaderboard: [
    "🏆 Leaderboard analysis:\n\n• **Jordan Lee** (Rank 1) is 1360 XP ahead of you\n• **Maya Chen** (Rank 2) is 960 XP ahead\n• The gap is closable! Focus on high-XP tasks + XP Booster combo\n\nAt your current pace + XP Booster, you could jump to Rank 2 within 2 focused sessions!",
    "Climbing the leaderboard requires consistency over sprints. Jordan Lee likely completes tasks every day. My advice: close the XP gap gradually with daily completions rather than all-in sessions. Sustainability wins long-term. 📈",
  ],

  default: [
    "Interesting! 🤔 I'm here to help you maximize your productivity, XP gains, and reward strategy. Try asking me about:\n\n• **Tasks** — which to tackle first\n• **XP strategy** — maximizing level progress\n• **Badges** — how to unlock them faster\n• **Rewards** — best coins-to-value picks\n• **Motivation** — when you need a boost 💪",
    "Great question! While I analyze that, consider this: your biggest opportunity right now is the **API integration** task — 200 XP in one shot. What else would you like to know? 🎮",
    "I'm Arcade AI, powered by your activity data! 🤖 I can help with task prioritization, XP strategy, badge tracking, and motivation. What's your current focus?",
    "Got it! Here's my quick take: focus on what moves the needle most. For you right now, that's completing high-priority tasks to climb to Gold tier. Ask me anything more specific and I'll dive deeper! ⚡",
  ],
};

// ── Keyword matcher ────────────────────────────────────────────────────────────
export function getAIResponse(userMessage) {
  const msg = userMessage.toLowerCase();

  if (/\b(hi|hello|hey|good\s*(morning|evening|afternoon)|howdy|greetings)\b/.test(msg))
    return pick(RESPONSES.greeting);

  if (/\b(task|todo|to-do|complete|finish|done|work)\b/.test(msg))
    return pick(RESPONSES.tasks);

  if (/\b(reward|badge|coin|shop|buy|purchase|store)\b/.test(msg) && !/badge/.test(msg))
    return pick(RESPONSES.rewards);

  if (/\b(badge|starter|consistent|pro user|unlock)\b/.test(msg))
    return pick(RESPONSES.badge);

  if (/\b(streak|daily|check.?in|consecutive)\b/.test(msg))
    return pick(RESPONSES.streak);

  if (/\b(level|xp|experience|point|progress|bronze|silver|gold)\b/.test(msg))
    return pick(RESPONSES.level);

  if (/\b(motivat|inspir|stuck|help|struggling|tired|hard)\b/.test(msg))
    return pick(RESPONSES.motivation);

  if (/\b(tip|advice|strategy|how to|guide|best|optimize)\b/.test(msg))
    return pick(RESPONSES.tips);

  if (/\b(leaderboard|rank|rank|top|position|jordan|maya)\b/.test(msg))
    return pick(RESPONSES.leaderboard);

  return pick(RESPONSES.default);
}

// ── Simulate streaming delay (word-by-word) ────────────────────────────────────
export function simulateTypingDelay(text) {
  // Base delay: 600ms + 15ms per word, capped at 2500ms
  const words = text.split(' ').length;
  return Math.min(600 + words * 15, 2500);
}

// ── Recommended tasks logic ───────────────────────────────────────────────────
const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

const AI_REASONS = {
  high: [
    "This task is recommended based on your activity — high-priority items give the most XP and move you up the leaderboard fastest.",
    "AI analysis: High-priority tasks are your fastest route to Gold tier. Don't leave this on the table!",
    "Recommended because you haven't started this high-value task yet. Completing it now maximizes today's XP output.",
  ],
  medium: [
    "This task is recommended based on your activity — medium tasks keep your momentum going between the big wins.",
    "AI suggestion: Completing this builds your streak and pushes you closer to the 🔥 Consistent badge.",
    "Based on your recent pattern, a medium task is the perfect momentum-builder right now.",
  ],
  low: [
    "This task is recommended based on your activity — quick wins build confidence and daily streak consistency.",
    "AI insight: Low-effort tasks completed daily are the #1 driver of long streaks. Great for your check-in!",
    "Recommended as a daily habit task. Small consistent actions compound into big XP gains over time.",
  ],
};

export function getRecommendedTasks(taskList, count = 3) {
  const undone = taskList.filter(t => t.status !== 'done');
  const sorted = [...undone].sort(
    (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
  );

  return sorted.slice(0, count).map(task => ({
    ...task,
    aiReason: pick(AI_REASONS[task.priority]),
    confidence: task.priority === 'high' ? 98 : task.priority === 'medium' ? 84 : 72,
  }));
}
