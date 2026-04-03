import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Upload, Briefcase, FileText, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/upload-cv', label: 'Upload CV', icon: Upload },
  { to: '/job-matches', label: 'Job Matches', icon: Briefcase },
  { to: '/applications', label: 'Applications', icon: FileText },
  { to: '/cover-letter', label: 'Cover Letter', icon: Sparkles }
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">AH</div>
          <div>
            <p className="eyebrow">AgentHire AI</p>
            <h1>Autonomous Job Application Assistant</h1>
          </div>
        </div>

        <nav className="nav-links">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end={to === '/'}>
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-card">
          <p className="sidebar-label">Signed in as</p>
          <strong>{user?.name || 'Guest'}</strong>
          <p>{user?.email || 'No email available'}</p>
        </div>

        <button className="ghost-button logout-button" onClick={handleLogout}>
          <LogOut size={16} />
          Logout
        </button>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Agentic workflow</p>
            <h2>AI-guided applications, scoring, and follow-ups</h2>
          </div>
          <div className="topbar-chip">Beginner-friendly, scalable architecture</div>
        </header>

        <section className="content-card">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
