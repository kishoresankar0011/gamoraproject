import { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { tasks } from '../utils/data';
import { useGame } from '../context/GameContext';
import './TasksPage.css';

const FILTERS = ['All', 'Todo', 'In Progress', 'Done'];
const PRIORITIES = { high: '#f87171', medium: '#fbbf24', low: '#34d399' };

export default function TasksPage() {
  const [filter, setFilter] = useState('All');
  const [taskList, setTaskList] = useState(tasks);
  const { earnXP, loseXP, completedCount } = useGame();

  const filtered = filter === 'All'
    ? taskList
    : taskList.filter(t => {
        if (filter === 'Todo')        return t.status === 'todo';
        if (filter === 'In Progress') return t.status === 'in-progress';
        if (filter === 'Done')        return t.status === 'done';
        return true;
      });

  const sessionDone  = taskList.filter(t => t.status === 'done').length;
  const sessionInProg = taskList.filter(t => t.status === 'in-progress').length;
  const sessionXP    = taskList.filter(t => t.status === 'done').reduce((s, t) => s + t.xp, 0);

  const toggleDone = (task) => {
    const isDone = task.status === 'done';
    setTaskList(prev =>
      prev.map(t =>
        t.id === task.id
          ? { ...t, status: isDone ? 'todo' : 'done' }
          : t
      )
    );
    if (isDone) {
      loseXP(task.xp);
    } else {
      earnXP(task.xp);
    }
  };

  return (
    <div>
      <div className="page-header fade-in">
        <h1>My <span className="gradient-text">Tasks</span></h1>
        <p>Complete tasks to earn XP and unlock badges.</p>
      </div>

      {/* Summary row */}
      <div className="task-summary fade-in fade-in-1">
        <div className="task-summary-chip">
          <span>📋</span> {taskList.length} Total
        </div>
        <div className="task-summary-chip done">
          <span>✅</span> {sessionDone} Done
        </div>
        <div className="task-summary-chip wip">
          <span>⏳</span> {sessionInProg} In Progress
        </div>
        <div className="task-summary-chip xp">
          <span>⚡</span> {sessionXP} XP
        </div>
        <div className="task-summary-chip xp" style={{ background: 'rgba(244,114,182,0.1)', borderColor: 'rgba(244,114,182,0.25)', color: '#f472b6' }}>
          <span>🏅</span> {completedCount} completed this session
        </div>
      </div>

      {/* Filter tabs */}
      <div className="task-filters fade-in fade-in-1">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="task-grid fade-in fade-in-2">
        {filtered.map(task => (
          <Card
            key={task.id}
            className={`task-card ${task.status === 'done' ? 'task-done' : ''}`}
            padding="md"
          >
            <div className="task-top">
              <div className="task-meta">
                <span
                  className="task-priority"
                  style={{
                    background: `${PRIORITIES[task.priority]}22`,
                    color: PRIORITIES[task.priority],
                  }}
                >
                  {task.priority}
                </span>
                <span className="task-category">{task.category}</span>
              </div>
              <button
                className={`task-check ${task.status === 'done' ? 'checked' : ''}`}
                onClick={() => toggleDone(task)}
                title={task.status === 'done' ? 'Mark incomplete' : 'Mark done'}
              >
                {task.status === 'done' ? '✓' : ''}
              </button>
            </div>

            <h3 className="task-title">{task.title}</h3>
            <p className="task-desc">{task.description}</p>

            <div className="task-tags">
              {task.tags.map(tag => (
                <span key={tag} className="task-tag">#{tag}</span>
              ))}
            </div>

            <div className="task-footer">
              <span className="task-due">📅 {task.due}</span>
              <span className="task-xp">⚡ {task.xp} XP</span>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state fade-in">
          <span>🎉</span>
          <p>No tasks here! Try a different filter.</p>
        </div>
      )}
    </div>
  );
}
