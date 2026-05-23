import { BriefcaseBusiness, Send, UsersRound } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getDashboard } from '../api/recruiter';
import { PageHeader } from '../components/common/PageHeader';
import { StatCard } from '../components/common/StatCard';
import { TagList } from '../components/common/TagList';

export function DashboardPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ['dashboard'], queryFn: () => getDashboard() });

  if (isLoading) return <div className="state">Loading recruiter dashboard...</div>;
  if (error) return <div className="state error">{(error as Error).message}</div>;
  if (!data) return null;

  return (
    <>
      <PageHeader eyebrow={data.companyName} title="Recruiter dashboard" />
      <div className="stat-grid">
        <StatCard label="Open jobs" value={data.openJobs} icon={BriefcaseBusiness} tone="green" />
        <StatCard label="Applications" value={data.totalApplications} icon={UsersRound} tone="blue" />
        <StatCard label="Events queued" value="Kafka" icon={Send} tone="amber" />
      </div>
      <section className="table-section">
        <div className="section-title">
          <h2>Active roles</h2>
          <Link to="/jobs/new" className="button">Post job</Link>
        </div>
        <div className="table">
          {data.jobs.map((job) => (
            <Link to={`/jobs/${job.id}`} className="table-row" key={job.id}>
              <strong>{job.title}</strong>
              <span>{job.location}</span>
              <span>{job.status}</span>
              <TagList values={job.skills} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

