import { Plus } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { type JobFilters as Filters, searchJobs } from '../api/jobs';
import { hasRole } from '../auth/auth';
import { useAuth } from '../auth/AuthContext';
import { PageHeader } from '../components/common/PageHeader';
import { JobCard } from '../components/jobs/JobCard';
import { JobFilters } from '../components/jobs/JobFilters';

export function JobsPage() {
  const { user } = useAuth();
  const [filters, setFilters] = useState<Filters>({ q: '', skill: '', location: '', workplaceType: '' });
  const { data = [], isLoading, error } = useQuery({
    queryKey: ['jobs', filters],
    queryFn: () => searchJobs(filters)
  });

  return (
    <>
      <PageHeader
        eyebrow="Search index"
        title="Job marketplace"
        actions={hasRole(user, ['EMPLOYER']) ? (
          <Link to="/jobs/new" className="button icon-button">
            <Plus size={18} />
            Post
          </Link>
        ) : null}
      />
      <JobFilters filters={filters} onChange={setFilters} />
      {isLoading ? <div className="state">Searching jobs...</div> : null}
      {error ? <div className="state error">{(error as Error).message}</div> : null}
      <div className="job-grid">
        {data.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </>
  );
}
