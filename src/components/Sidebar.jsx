import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const navItems = [
  { to: '/dashboard', icon: '⊞', label: 'Dashboard' },
  { to: '/tasks', icon: '✓', label: 'Tasks' },
  { to: '/rewards', icon: '🎁', label: 'Rewards' },
  { to: '/chat', icon: '💬', label: 'Chat' },
];

export default function Sidebar({ user }) {
  return (
    <aside className="sidebar glass">
      {/* Logo */}
      <div className="sidebar-logo">
        <span className="logo-icon">⚡</span>
        <span className="logo-text gradient-text">Arcade</span>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <ul>
          {navItems.map(({ to, icon, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <span className="nav-icon">{icon}</span>
                <span className="nav-label">{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User */}
      <div className="sidebar-user">
        <div className="user-avatar-sm">{user.avatar}</div>
        <div className="user-info">
          <p className="user-name">{user.name}</p>
          <p className="user-username">{user.username}</p>
        </div>
      </div>
    </aside>
  );
}
