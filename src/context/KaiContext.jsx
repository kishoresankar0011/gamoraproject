import { createContext, useContext, useState, useEffect } from 'react';

const KaiContext = createContext();

export function KaiProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('gamora_user');
    return saved ? JSON.parse(saved) : { name: '', preference: '', isOnboarded: false };
  });

  const [points, setPoints] = useState(() => {
    const saved = localStorage.getItem('gamora_points');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [completedTasks, setCompletedTasks] = useState(() => {
    const saved = localStorage.getItem('gamora_completed');
    return saved ? JSON.parse(saved) : [];
  });

  const [submittedLinks, setSubmittedLinks] = useState(() => {
    const saved = localStorage.getItem('gamora_links');
    return saved ? JSON.parse(saved) : {};
  });

  const [badges] = useState([
    { id: 'beginner', name: 'Beginner', desc: 'Complete 1 task', threshold: 1, icon: '🌱' },
    { id: 'active', name: 'Active User', desc: 'Complete 3 tasks', threshold: 3, icon: '🔥' },
    { id: 'expert', name: 'Task Master', desc: 'Complete 6 tasks', threshold: 6, icon: '🚀' },
    { id: 'consistent', name: 'High Flyer', desc: 'Complete 10 tasks', threshold: 10, icon: '🦅' },
  ]);

  const [tasks] = useState([
    { id: 1, title: 'Create a feedback form using Kai AI', desc: 'Generate a professional feedback form to gather user insights.', points: 2, type: 'form' },
    { id: 2, title: 'Generate a task tracker sheet using Kai AI', desc: 'Create a collaborative sheet to track your project progress.', points: 2, type: 'sheet' },
    { id: 3, title: 'Ask Kai AI to plan your day', desc: 'Get a personalized schedule optimized for your goals.', points: 1, type: 'ai' },
    { id: 4, title: 'Organize your notes using AI', desc: 'Automatically categorize and summarize your digital notes.', points: 1, type: 'ai' },
    { id: 5, title: 'Review your data permissions', desc: 'Audit and manage which services have access to your data.', points: 1, type: 'privacy' },
    { id: 6, title: 'Set up a reminder using Kai AI', desc: 'Never miss a deadline with AI-powered smart reminders.', points: 1, type: 'ai' },
    { id: 7, title: 'Create a survey form using Kai AI', desc: 'Build an engaging survey to collect diverse data points.', points: 2, type: 'form' },
  ]);

  const [rewards] = useState([
    { id: 'bag', name: 'Gamora Backpack', pts: 500, img: '/assets/backpack.png' },
    { id: 'bottle', name: 'Gamora Water Bottle', pts: 250, img: '/assets/bottle.png' },
    { id: 'power', name: 'Gamora Power Bank', pts: 400, img: '/assets/powerbank.png' },
    { id: 'lamp', name: 'Gamora Desk Lamp', pts: 350, img: '/assets/lamp.png' },
    { id: 'tshirt', name: 'Gamora T-Shirt', pts: 150, img: '/assets/tshirt.png' },
    { id: 'hoodie', name: 'Gamora Hoodie', pts: 300, img: '/assets/hoodie.png' },
  ]);

  const [messages, setMessages] = useState([
    { role: 'kai', text: 'Hello! I am Kai AI. How can I assist you today?' }
  ]);

  // Persist state
  useEffect(() => {
    localStorage.setItem('gamora_user', JSON.stringify(user));
    localStorage.setItem('gamora_points', points.toString());
    localStorage.setItem('gamora_completed', JSON.stringify(completedTasks));
    localStorage.setItem('gamora_links', JSON.stringify(submittedLinks));
  }, [user, points, completedTasks, submittedLinks]);

  const completeTask = (id, taskPoints, link = '') => {
    if (!completedTasks.includes(id)) {
      setCompletedTasks(prev => [...prev, id]);
      if (link) {
        setSubmittedLinks(prev => ({ ...prev, [id]: link }));
      }
      setPoints(prev => prev + taskPoints);
    }
  };

  const redeemReward = (id, cost) => {
    if (points >= cost) {
      setPoints(prev => prev - cost);
      alert('Success! Your reward request has been received.');
      return true;
    }
    alert('Not enough points for this reward.');
    return false;
  };

  const getBadgesEarned = () => {
    return badges.filter(b => completedTasks.length >= b.threshold);
  };

  const sendMessage = (text) => {
    const userMsg = { role: 'user', text };
    setMessages(prev => [...prev, userMsg]);

    setTimeout(() => {
      const responses = [
        "I'm analyzing your productivity stats. Excellent progress!",
        "Based on your habits, you should focus on completing more tasks.",
        "Consistency is key to a efficient workflow.",
        "Your point balance is growing steadily. Keep it up!",
        "I'm Kai AI, your coach. What specific task can we optimize?"
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setMessages(prev => [...prev, { role: 'kai', text: randomResponse }]);
    }, 1000);
  };

  return (
    <KaiContext.Provider value={{
      user, setUser, points, setPoints, completedTasks, tasks,
      badges, getBadgesEarned, rewards, redeemReward, messages, sendMessage,
      submittedLinks
    }}>
      {children}
    </KaiContext.Provider>
  );
}

export const useKai = () => useContext(KaiContext);
