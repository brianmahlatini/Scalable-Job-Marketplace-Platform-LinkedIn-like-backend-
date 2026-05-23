import { BriefcaseBusiness, LayoutDashboard, LogOut, PlusCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { hasRole, roleLabels, type Role } from '../../auth/auth';
import { useAuth } from '../../auth/AuthContext';

const navItems = [
  { to: '/admin', label: 'Admin', icon: ShieldCheck, roles: ['ADMIN'] },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['EMPLOYER'] },
  { to: '/jobs', label: 'Jobs', icon: BriefcaseBusiness, roles: ['EMPLOYER', 'JOB_SEEKER'] },
  { to: '/jobs/new', label: 'Post Job', icon: PlusCircle, roles: ['EMPLOYER'] },
  { to: '/matches', label: 'Matches', icon: Sparkles, roles: ['JOB_SEEKER'] }
] satisfies Array<{ to: string; label: string; icon: typeof LayoutDashboard; roles: Role[] }>;

export function AppShell() {
  const { user, logout } = useAuth();
  const visibleNav = navItems.filter((item) => hasRole(user, item.roles));

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">N</span>
          <div>
            <strong>Northstar</strong>
            <span>Hiring OS</span>
          </div>
        </div>
        <nav className="nav-list" aria-label="Primary">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} className="nav-link">
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        <div className="sidebar-account">
          <span>{user?.name}</span>
          <strong>{user ? roleLabels[user.role] : ''}</strong>
          <button className="logout-button" onClick={logout} aria-label="Log out">
            <LogOut size={17} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

