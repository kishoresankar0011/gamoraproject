import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from './Card';
import Button from './Button';
import { getRecommendedTasks } from '../utils/aiEngine';
import { tasks } from '../utils/data';
import { useGame } from '../context/GameContext';
import './RecommendedTasks.css';

const PRIORITY_COLORS = {
  high:   { color: '#f87171', bg: 'rgba(248,113,113,0.12)', border: 'rgba(248,113,113,0.25)' },
  medium: { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)',  border: 'rgba(251,191,36,0.25)' },
  low:    { color: '#34d399', bg: 'rgba(52,211,153,0.12)',  border: 'rgba(52,211,153,0.25)' },
};

export default function RecommendedTasks() {
  const navigate = useNavigate();
  const { earnXP } = useGame();
  const [taskList, setTaskList] = useState(() => tasks);
  const [dismissed, setDismissed] = useState([]);
  const [expanded, setExpanded] = useState(null);

  const recommended = getRecommendedTasks(
    taskList.filter(t => !dismissed.includes(t.id))
  );

  const markDone = (task) => {
    setTaskList(prev =>
      prev.map(t => t.id === task.id ? { ...t, status: 'done' } : t)
    );
    earnXP(task.xp);
  };

  const dismiss = (id) => {
    setDismissed(prev => [...prev, id]);
  };

  if (recommended.length === 0) {
    return (
      <Card padding="md" className="rec-empty">
        <span>🎉</span>
        <p>All caught up! No pending tasks to recommend.</p>
        <Button variant="secondary" size="sm" onClick={() => navigate('/tasks')}>
          View All Tasks
        </Button>
      </Card>
    );
  }

  return (
    <div className="rec-tasks-wrap">
      <div className="rec-header">
        <div className="rec-header-left">
          <div className="rec-ai-chip">
            <span>🤖</span> AI Recommended
          </div>
          <p className="rec-subtitle">Based on your activity and priorities</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/tasks')}
        >
          View All →
        </Button>
      </div>

      <div className="rec-list">
        {recommended.map((task, idx) => {
          const pc   = PRIORITY_COLORS[task.priority];
          const open = expanded === task.id;

          return (
            <Card
              key={task.id}
              padding="md"
              className={`rec-card ${task.status === 'done' ? 'rec-done' : ''}`}
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              {/* Confidence badge */}
              <div className="rec-card-top">
                <span
                  className="rec-priority-tag"
                  style={{ background: pc.bg, borderColor: pc.border, color: pc.color }}
                >
                  {task.priority}
                </span>
                <span className="rec-confidence">
                  🤖 {task.confidence}% match
                </span>
              </div>

              {/* Task title */}
              <h3 className="rec-task-title">{task.title}</h3>

              {/* AI reason */}
              <div className="rec-ai-reason">
                <span className="rec-ai-icon">💡</span>
                <p>{task.aiReason}</p>
              </div>

              {/* Expand details */}
              {open && (
                <div className="rec-details">
                  <p className="rec-task-desc">{task.description}</p>
                  <div className="rec-tags">
                    {task.tags.map(tag => (
                      <span key={tag} className="task-tag">#{tag}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer actions */}
              <div className="rec-footer">
                <div className="rec-meta">
                  <span className="rec-due">📅 {task.due}</span>
                  <span className="rec-xp">⚡ {task.xp} XP</span>
                </div>
                <div className="rec-actions">
                  <button
                    className="rec-toggle"
                    onClick={() => setExpanded(open ? null : task.id)}
                  >
                    {open ? 'Less ▲' : 'Details ▼'}
                  </button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => dismiss(task.id)}
                  >
                    Dismiss
                  </Button>
                  {task.status !== 'done' ? (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => markDone(task)}
                      icon="✓"
                    >
                      Complete
                    </Button>
                  ) : (
                    <span className="rec-done-chip">✓ Done</span>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
