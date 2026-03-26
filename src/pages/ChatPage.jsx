import { useState, useRef, useEffect, useCallback } from 'react';
import Button from '../components/Button';
import { getAIResponse, simulateTypingDelay } from '../utils/aiEngine';
import { currentUser } from '../utils/data';
import './ChatPage.css';

// ── Starter suggestions ────────────────────────────────────────────────────────
const SUGGESTIONS = [
  "Which tasks should I do first?",
  "How do I reach Gold level fast?",
  "What's the best reward to buy?",
  "How can I maintain my streak?",
  "Give me a tip to earn more XP",
];

// ── Format markdown-lite (bold, bullets) ─────────────────────────────────────
function formatMessage(text) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    // Bold: **text**
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={j}>{part.slice(2, -2)}</strong>;
      }
      // Italic: *text*
      const italParts = part.split(/(\*[^*]+\*)/g).map((p, k) => {
        if (p.startsWith('*') && p.endsWith('*') && p.length > 2) {
          return <em key={k}>{p.slice(1, -1)}</em>;
        }
        return p;
      });
      return italParts;
    });
    return (
      <span key={i}>
        {parts}
        {i < lines.length - 1 && <br />}
      </span>
    );
  });
}

// ── Typing indicator ──────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="msg-row msg-ai">
      <div className="msg-ai-avatar">
        <span>🤖</span>
      </div>
      <div className="typing-indicator">
        <span /><span /><span />
      </div>
    </div>
  );
}

// ── Single message bubble ─────────────────────────────────────────────────────
function MessageBubble({ msg }) {
  return (
    <div className={`msg-row ${msg.role === 'user' ? 'msg-user' : 'msg-ai'}`}>
      {msg.role === 'ai' && (
        <div className="msg-ai-avatar">
          <span>🤖</span>
          <div className="ai-avatar-ring" />
        </div>
      )}

      <div className="msg-bubble-wrap">
        {msg.role === 'ai' && <span className="msg-sender-label">Arcade AI</span>}

        <div className={`msg-bubble ${msg.role === 'user' ? 'bubble-user' : 'bubble-ai'}`}>
          {msg.role === 'ai' ? formatMessage(msg.text) : msg.text}
        </div>

        <span className="msg-timestamp">{msg.time}</span>
      </div>

      {msg.role === 'user' && (
        <div className="msg-user-avatar">{currentUser.avatar}</div>
      )}
    </div>
  );
}

// ── Main ChatPage ─────────────────────────────────────────────────────────────
export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'ai',
      text: "Hey! 👋 I'm **Arcade AI**, your personal productivity co-pilot. I can help you prioritize tasks, maximize XP, choose the best rewards, or just keep you motivated.\n\nWhat would you like to work on today?",
      time: 'Just now',
    },
  ]);
  const [draft, setDraft]     = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef             = useRef(null);
  const inputRef              = useRef(null);

  const now = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = useCallback(async (text) => {
    const userText = text.trim();
    if (!userText || isTyping) return;

    // Add user message
    const userMsg = { id: Date.now(), role: 'user', text: userText, time: now() };
    setMessages(prev => [...prev, userMsg]);
    setDraft('');
    setIsTyping(true);

    // Simulate AI thinking
    const response  = getAIResponse(userText);
    const delay     = simulateTypingDelay(response);

    await new Promise(r => setTimeout(r, delay));

    setIsTyping(false);
    setMessages(prev => [
      ...prev,
      { id: Date.now() + 1, role: 'ai', text: response, time: now() },
    ]);

    inputRef.current?.focus();
  }, [isTyping]);

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(draft);
    }
  };

  const handleSuggestion = (s) => {
    if (!isTyping) sendMessage(s);
  };

  return (
    <div className="chat-page-wrap">
      {/* Header */}
      <div className="page-header fade-in">
        <h1><span className="gradient-text">AI</span> Assistant</h1>
        <p>Ask me anything about tasks, XP strategy, rewards, or motivation.</p>
      </div>

      <div className="ai-chat-layout fade-in fade-in-1">
        {/* ── LEFT: AI info panel ──────────────────────────────── */}
        <aside className="ai-info-panel">
          {/* AI Card */}
          <div className="ai-identity-card glass">
            <div className="ai-avatar-lg">
              🤖
              <div className="ai-status-ring" />
            </div>
            <h3>Arcade AI</h3>
            <p>Your personal productivity co-pilot</p>
            <span className="ai-online-chip">● Online</span>
          </div>

          {/* Capabilities */}
          <div className="ai-caps glass">
            <p className="ai-caps-title">I can help with</p>
            <ul>
              {[
                { icon: '📋', label: 'Task prioritization' },
                { icon: '⚡', label: 'XP strategy' },
                { icon: '🏅', label: 'Badge roadmap' },
                { icon: '🎁', label: 'Reward picks' },
                { icon: '🔥', label: 'Streak advice' },
                { icon: '💪', label: 'Motivation boosts' },
              ].map(c => (
                <li key={c.label}>
                  <span>{c.icon}</span>
                  <span>{c.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick suggestions */}
          <div className="ai-suggestions-panel">
            <p className="ai-caps-title">Quick asks</p>
            {SUGGESTIONS.map(s => (
              <button
                key={s}
                className="suggestion-pill"
                onClick={() => handleSuggestion(s)}
                disabled={isTyping}
              >
                {s}
              </button>
            ))}
          </div>
        </aside>

        {/* ── RIGHT: Chat window ───────────────────────────────── */}
        <div className="ai-chat-window glass">
          {/* Chat header */}
          <div className="chat-win-topbar">
            <div className="chat-win-ai-info">
              <div className="chat-ai-dot-avatar">🤖</div>
              <div>
                <p className="chat-win-name">Arcade AI</p>
                <p className="chat-win-status">
                  {isTyping ? (
                    <span className="status-typing">typing…</span>
                  ) : (
                    <span className="status-online">● Online</span>
                  )}
                </p>
              </div>
            </div>
            <div className="chat-win-actions">
              <span className="chat-win-badge">GPT-style mock</span>
            </div>
          </div>

          {/* Messages */}
          <div className="ai-messages-area">
            {messages.map(msg => (
              <MessageBubble key={msg.id} msg={msg} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>

          {/* Inline suggestions (while empty-ish) */}
          {messages.length <= 2 && !isTyping && (
            <div className="inline-suggestions">
              {SUGGESTIONS.slice(0, 3).map(s => (
                <button
                  key={s}
                  className="inline-suggestion-btn"
                  onClick={() => handleSuggestion(s)}
                >
                  {s} →
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="ai-input-area">
            <textarea
              ref={inputRef}
              className="ai-input"
              placeholder="Ask Arcade AI anything…"
              value={draft}
              onChange={e => setDraft(e.target.value)}
              onKeyDown={handleKey}
              rows={1}
              disabled={isTyping}
            />
            <Button
              variant="primary"
              size="sm"
              onClick={() => sendMessage(draft)}
              disabled={!draft.trim() || isTyping}
              icon="➤"
            >
              Send
            </Button>
          </div>

          <p className="ai-disclaimer">
            AI responses are mock-generated for demonstration purposes.
          </p>
        </div>
      </div>
    </div>
  );
}
