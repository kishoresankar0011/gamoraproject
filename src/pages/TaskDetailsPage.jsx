import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useKai } from '../context/KaiContext';
import Button from '../components/Button';
import Card from '../components/Card';

export default function TaskDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, completeTask, completedTasks, submittedLinks } = useKai();
  const [submissionLink, setSubmissionLink] = useState('');
  const [error, setError] = useState('');
  
  const task = tasks.find(t => t.id === parseInt(id));
  
  if (!task) return (
    <div className="container" style={{ textAlign: 'center', marginTop: '5rem' }}>
      <h2>Task not found</h2>
      <Button onClick={() => navigate('/tasks')} style={{ marginTop: '1rem' }}>Back to Tasks</Button>
    </div>
  );

  const isCompleted = completedTasks.includes(task.id);
  const existingLink = submittedLinks[task.id];

  const getInstructions = (type) => {
    switch(type) {
      case 'form': return 'Use Kai AI to generate a simple form with 3 questions to collect relevant data.';
      case 'sheet': return 'Create a table with columns: Task, Status, Deadline to effectively manage your workflow.';
      case 'ai': return 'Ask Kai AI to suggest your daily plan based on your current priorities and habits.';
      case 'privacy': return 'Review and manage your data permissions to ensure your privacy is fully protected.';
      default: return 'Follow the on-screen instructions to complete this task using Kai AI.';
    }
  };

  const handleComplete = () => {
    if (!submissionLink.trim()) {
      setError('Please provide a valid link');
      return;
    }
    if (!submissionLink.trim().startsWith('http')) {
      setError('Links must start with http:// or https://');
      return;
    }

    completeTask(task.id, task.points, submissionLink.trim());
    alert('Task completed successfully 🎉');
    navigate('/tasks');
  };

  return (
    <div className="container fade-in" style={{ maxWidth: '700px' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Button variant="secondary" onClick={() => navigate('/tasks')} style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}>
          ← Back
        </Button>
      </div>
      
      <Card style={{ padding: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <span className="privacy-pill" style={{ marginBottom: '0.75rem' }}>{task.type.toUpperCase()} TASK</span>
            <h1 style={{ fontSize: '2rem', fontWeight: 900, marginTop: '0.5rem' }}>{task.title}</h1>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', display: 'block' }}>+{task.points}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>POINTS</span>
          </div>
        </div>

        <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2.5rem' }}>
          {task.desc}
        </p>

        <section style={{ background: '#f8fafc', padding: '2rem', borderRadius: 'var(--radius-lg)', marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Instructions
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
            {getInstructions(task.type)}
          </p>
        </section>

        <div style={{ borderTop: '1.5px solid var(--border)', paddingTop: '2.5rem' }}>
          {isCompleted ? (
            <div style={{ textAlign: 'center' }}>
               <h3 style={{ color: '#10b981', marginBottom: '1rem', fontWeight: 800 }}>✓ Task Completed</h3>
               <div style={{ background: '#f0fdf4', padding: '1rem', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
                 <p style={{ fontSize: '0.875rem', color: '#166534', fontWeight: 600 }}>Submitted Link:</p>
                 <a href={existingLink} target="_blank" rel="noreferrer" style={{ fontSize: '1rem', color: 'var(--primary)', overflowWrap: 'break-word', wordBreak: 'break-all' }}>
                   {existingLink}
                 </a>
               </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 800, fontSize: '0.875rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                  Submit your work (paste link)
                </label>
                <input 
                  type="text" 
                  className="input" 
                  placeholder="Paste your form / sheet / output link here" 
                  value={submissionLink}
                  onChange={(e) => { setSubmissionLink(e.target.value); setError(''); }}
                  style={{ marginBottom: '0.5rem' }}
                />
                {error && <p style={{ color: '#ef4444', fontSize: '0.75rem', fontWeight: 700 }}>{error}</p>}
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, marginTop: '0.5rem' }}>
                  🔗 Submit proof of your task using Kai AI
                </p>
              </div>

              <Button 
                onClick={handleComplete} 
                style={{ width: '100%', padding: '1.25rem' }}
              >
                Submit & Complete Task
              </Button>
            </div>
          )}
          
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, opacity: 0.8 }}>
              🔒 Powered by Hushh AI – uses your consented data
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}
