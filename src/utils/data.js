// ──────────────────────────────────────────
// Static dummy data for the Arcade app
// ──────────────────────────────────────────

export const currentUser = {
  name: "Alex Rivera",
  username: "@alex.dev",
  avatar: "AR",
  level: 12,
  xp: 3840,
  xpNext: 5000,
  streak: 7,
  rank: "Gold",
  coins: 2450,
  joinDate: "January 2024",
};

export const stats = [
  { label: "Tasks Done", value: "142", icon: "✅", change: "+12 this week", color: "#6366f1" },
  { label: "XP Earned", value: "3,840", icon: "⚡", change: "+320 today", color: "#22d3ee" },
  { label: "Day Streak", value: "7", icon: "🔥", change: "Personal best!", color: "#f472b6" },
  { label: "Coins", value: "2,450", icon: "🪙", change: "+180 this week", color: "#fbbf24" },
];

export const tasks = [
  {
    id: 1,
    title: "Complete React Router setup",
    description: "Set up navigation and protected routes for the app.",
    category: "Development",
    priority: "high",
    status: "in-progress",
    xp: 120,
    due: "Today",
    tags: ["react", "routing"],
  },
  {
    id: 2,
    title: "Design system tokens",
    description: "Define CSS variables for colors, spacing, and typography.",
    category: "Design",
    priority: "medium",
    status: "done",
    xp: 80,
    due: "Yesterday",
    tags: ["css", "design"],
  },
  {
    id: 3,
    title: "Write unit tests",
    description: "Cover core utility functions with Jest tests.",
    category: "Testing",
    priority: "low",
    status: "todo",
    xp: 60,
    due: "Tomorrow",
    tags: ["jest", "testing"],
  },
  {
    id: 4,
    title: "API integration",
    description: "Connect the frontend to the REST API endpoints.",
    category: "Backend",
    priority: "high",
    status: "todo",
    xp: 200,
    due: "Mar 28",
    tags: ["api", "fetch"],
  },
  {
    id: 5,
    title: "Accessibility audit",
    description: "Run axe-core audit and fix WCAG AA violations.",
    category: "QA",
    priority: "medium",
    status: "in-progress",
    xp: 90,
    due: "Mar 30",
    tags: ["a11y", "wcag"],
  },
  {
    id: 6,
    title: "Performance optimisation",
    description: "Lazy-load routes and code-split heavy components.",
    category: "Development",
    priority: "high",
    status: "todo",
    xp: 150,
    due: "Apr 1",
    tags: ["vite", "perf"],
  },
];

export const rewards = [
  {
    id: 1,
    name: "Dark Theme Pro",
    description: "Unlock premium dark themes for your workspace.",
    cost: 500,
    icon: "🎨",
    category: "Theme",
    owned: true,
    rarity: "common",
  },
  {
    id: 2,
    name: "XP Booster x2",
    description: "Double your XP gains for 24 hours.",
    cost: 800,
    icon: "⚡",
    category: "Boost",
    owned: false,
    rarity: "rare",
  },
  {
    id: 3,
    name: "Streak Shield",
    description: "Protect your streak for one missed day.",
    cost: 300,
    icon: "🛡️",
    category: "Protection",
    owned: false,
    rarity: "common",
  },
  {
    id: 4,
    name: "Gold Badge",
    description: "Show off an exclusive gold badge on your profile.",
    cost: 1200,
    icon: "🥇",
    category: "Cosmetic",
    owned: false,
    rarity: "epic",
  },
  {
    id: 5,
    name: "Focus Mode",
    description: "Minimalist UI mode to enter deep work state.",
    cost: 600,
    icon: "🎯",
    category: "Feature",
    owned: true,
    rarity: "rare",
  },
  {
    id: 6,
    name: "Custom Avatar Frame",
    description: "Animated frame for your profile avatar.",
    cost: 900,
    icon: "💫",
    category: "Cosmetic",
    owned: false,
    rarity: "epic",
  },
  {
    id: 7,
    name: "Task Bulk Import",
    description: "Import tasks from CSV or Notion in one click.",
    cost: 1500,
    icon: "📥",
    category: "Feature",
    owned: false,
    rarity: "legendary",
  },
  {
    id: 8,
    name: "Weekend Warrior",
    description: "Bonus for completing tasks on weekends.",
    cost: 400,
    icon: "🏆",
    category: "Boost",
    owned: false,
    rarity: "common",
  },
];

// ── Point-based vouchers (redeemed with gamification points, level-gated) ──────
export const voucherRewards = [
  { id: 'v1', name: '₹50 Gift Voucher',    description: 'Redeemable at any partner store. Valid 30 days.',     pointsCost: 50,  requiredLevel: 'Bronze', icon: '🎫', brand: 'Arcade Store', category: 'Voucher',       highlight: false },
  { id: 'v2', name: 'Zomato ₹100',         description: 'Order from your favourite restaurants on Zomato.',     pointsCost: 100, requiredLevel: 'Bronze', icon: '🍕', brand: 'Zomato',       category: 'Food',          highlight: false },
  { id: 'v3', name: 'Starbucks ₹150',      description: 'Treat yourself to a premium coffee experience.',       pointsCost: 150, requiredLevel: 'Silver', icon: '☕', brand: 'Starbucks',    category: 'Food',          highlight: false },
  { id: 'v4', name: 'Amazon ₹200',         description: 'Shop millions of products at Amazon India.',           pointsCost: 200, requiredLevel: 'Silver', icon: '📦', brand: 'Amazon',       category: 'Shopping',      highlight: true  },
  { id: 'v5', name: 'Netflix 1 Month',     description: 'One month of unlimited streaming on Netflix.',         pointsCost: 300, requiredLevel: 'Gold',   icon: '🎬', brand: 'Netflix',      category: 'Entertainment', highlight: true  },
  { id: 'v6', name: 'Premium Voucher ₹500',description: 'The ultimate reward. Valid at 500+ partner brands.',   pointsCost: 350, requiredLevel: 'Gold',   icon: '💎', brand: 'Arcade VIP',   category: 'Premium',       highlight: true  },
];

export const messages = [
  {
    id: 1,
    sender: "Maya Chen",
    avatar: "MC",
    text: "Hey! Just saw you hit Level 12 🎉 Congrats!",
    time: "10:42 AM",
    mine: false,
  },
  {
    id: 2,
    sender: "You",
    avatar: "AR",
    text: "Thanks Maya! Took me a while but finally made it 😄",
    time: "10:44 AM",
    mine: true,
  },
  {
    id: 3,
    sender: "Maya Chen",
    avatar: "MC",
    text: "Have you tried the XP Booster from the rewards store? It's totally worth it.",
    time: "10:45 AM",
    mine: false,
  },
  {
    id: 4,
    sender: "You",
    avatar: "AR",
    text: "Not yet, saving up for the Gold Badge first 🥇",
    time: "10:47 AM",
    mine: true,
  },
  {
    id: 5,
    sender: "Maya Chen",
    avatar: "MC",
    text: "Smart move. The badge looks amazing on the leaderboard!",
    time: "10:48 AM",
    mine: false,
  },
];

export const chatContacts = [
  { id: 1, name: "Maya Chen", avatar: "MC", status: "online", lastMsg: "Smart move. The badge...", time: "10:48 AM", unread: 0 },
  { id: 2, name: "Jordan Lee", avatar: "JL", status: "online", lastMsg: "Can you review my PR?", time: "9:30 AM", unread: 3 },
  { id: 3, name: "Sam Patel", avatar: "SP", status: "away", lastMsg: "See you at standup!", time: "Yesterday", unread: 0 },
  { id: 4, name: "Riley Kim", avatar: "RK", status: "offline", lastMsg: "Great session today.", time: "Mon", unread: 0 },
];

export const activityFeed = [
  { id: 1, text: "Completed task React Router setup", xp: "+120 XP", time: "2 min ago", icon: "✅" },
  { id: 2, text: "Earned Streak Shield reward", xp: "-300 coins", time: "1 hr ago", icon: "🛡️" },
  { id: 3, text: "Level up! Reached Level 12", xp: "🎉", time: "3 hr ago", icon: "⚡" },
  { id: 4, text: "7-day streak milestone", xp: "+50 XP bonus", time: "Today 06:00", icon: "🔥" },
];

export const leaderboard = [
  { rank: 1, name: "Jordan Lee", avatar: "JL", xp: 5200, level: 15 },
  { rank: 2, name: "Maya Chen", avatar: "MC", xp: 4800, level: 14 },
  { rank: 3, name: "Alex Rivera", avatar: "AR", xp: 3840, level: 12, isMe: true },
  { rank: 4, name: "Sam Patel", avatar: "SP", xp: 3100, level: 11 },
  { rank: 5, name: "Riley Kim", avatar: "RK", xp: 2700, level: 10 },
];
