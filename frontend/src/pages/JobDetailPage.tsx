import { Send } from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { applyToJob, getApplicationsForJob } from '../api/applications';
import { getJob } from '../api/jobs';
import { hasRole } from '../auth/auth';
import { useAuth } from '../auth/AuthContext';
import { PageHeader } from '../components/common/PageHeader';
import { TagList } from '../components/common/TagList';

export function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const canApply = hasRole(user, ['JOB_SEEKER']);
  const canViewApplications = hasRole(user, ['EMPLOYER']);
  const queryClient = useQueryClient();
  const jobQuery = useQuery({ queryKey: ['job', id], queryFn: () => getJob(id!), enabled: Boolean(id) });
  const applicationsQuery = useQuery({
    queryKey: ['applications', id],
    queryFn: () => getApplicationsForJob(id!),
    enabled: Boolean(id) && canViewApplications
  });
  const applyMutation = useMutation({
    mutationFn: () => applyToJob(id!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['applications', id] })
  });

  if (jobQuery.isLoading) return <div className="state">Loading job...</div>;
  if (jobQuery.error) return <div className="state error">{(jobQuery.error as Error).message}</div>;
  const job = jobQuery.data;
  if (!job) return null;

  return (
    <>
      <PageHeader
        eyebrow={job.companyName}
        title={job.title}
        actions={canApply ? (
          <button className="button icon-button" onClick={() => applyMutation.mutate()} disabled={applyMutation.isPending}>
            <Send size={18} />
            Apply demo candidate
          </button>
        ) : null}
      />
      <section className="detail-panel">
        <div>
          <h2>Role brief</h2>
          <p>{job.description}</p>
        </div>
        <dl className="detail-list">
          <div>
            <dt>Location</dt>
            <dd>{job.location}</dd>
          </div>
          <div>
            <dt>Workplace</dt>
            <dd>{job.workplaceType}</dd>
          </div>
          <div>
            <dt>Salary</dt>
            <dd>${job.minSalary?.toLocaleString()} - ${job.maxSalary?.toLocaleString()}</dd>
          </div>
        </dl>
        <TagList values={job.skills} />
      </section>
      {canViewApplications ? (
        <section className="table-section">
          <div className="section-title">
            <h2>Applications</h2>
            <span>{applicationsQuery.data?.length ?? 0} submitted</span>
          </div>
          <div className="table">
            {(applicationsQuery.data ?? []).map((application) => (
              <div className="table-row" key={application.id}>
                <strong>{application.candidateName}</strong>
                <span>{application.status}</span>
                <span>{new Date(application.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
