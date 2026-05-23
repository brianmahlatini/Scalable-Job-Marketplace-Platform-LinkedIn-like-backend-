import { BriefcaseBusiness, ShieldCheck, UsersRound } from 'lucide-react';
import { roleLabels } from '../auth/auth';
import { useAuth } from '../auth/AuthContext';
import { PageHeader } from '../components/common/PageHeader';
import { StatCard } from '../components/common/StatCard';

export function AdminPage() {
  const { users } = useAuth();
  const employers = users.filter((user) => user.role === 'EMPLOYER').length;
  const seekers = users.filter((user) => user.role === 'JOB_SEEKER').length;

  return (
    <>
      <PageHeader eyebrow="Admin access" title="Platform control" />
      <div className="stat-grid">
        <StatCard label="Registered users" value={users.length} icon={UsersRound} tone="blue" />
        <StatCard label="Employers" value={employers} icon={BriefcaseBusiness} tone="green" />
        <StatCard label="Job seekers" value={seekers} icon={ShieldCheck} tone="amber" />
      </div>
      <section className="table-section">
        <div className="section-title">
          <h2>User roles</h2>
          <span>Admin has full access</span>
        </div>
        <div className="table role-table">
          {users.map((user) => (
            <div className="table-row" key={user.id}>
              <strong>{user.name}</strong>
              <span>{user.email}</span>
              <span>{roleLabels[user.role]}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

