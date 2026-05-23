import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { JobSearchResult } from '../../types';
import { TagList } from '../common/TagList';

interface JobCardProps {
  job: JobSearchResult;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <article className="job-card">
      <div className="job-card-main">
        <div>
          <span className="company">{job.companyName}</span>
          <h2>{job.title}</h2>
        </div>
        <span className="score">{Math.round(job.score * 10)} relevance</span>
      </div>
      <p>{job.description}</p>
      <div className="job-meta">
        <span>
          <MapPin size={16} />
          {job.location}
        </span>
        <span>{job.workplaceType}</span>
        <span>
          ${job.minSalary?.toLocaleString() ?? 'Open'} - ${job.maxSalary?.toLocaleString() ?? 'Open'}
        </span>
      </div>
      <div className="job-card-footer">
        <TagList values={job.skills} />
        <Link to={`/jobs/${job.id}`} className="icon-link" aria-label={`Open ${job.title}`}>
          <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}

