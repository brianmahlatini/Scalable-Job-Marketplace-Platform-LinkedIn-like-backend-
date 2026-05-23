import { Sparkles } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getCandidateMatches } from '../api/candidates';
import { PageHeader } from '../components/common/PageHeader';
import { TagList } from '../components/common/TagList';

export function CandidateMatchesPage() {
  const { data = [], isLoading, error } = useQuery({ queryKey: ['matches'], queryFn: () => getCandidateMatches() });

  return (
    <>
      <PageHeader eyebrow="Recommendation logic" title="Candidate matches" />
      {isLoading ? <div className="state">Scoring open jobs...</div> : null}
      {error ? <div className="state error">{(error as Error).message}</div> : null}
      <div className="match-list">
        {data.map((match) => (
          <Link to={`/jobs/${match.jobId}`} className="match-row" key={match.jobId}>
            <Sparkles size={20} />
            <div>
              <strong>{match.title}</strong>
              <span>{match.companyName} · {match.location} · {match.workplaceType}</span>
            </div>
            <TagList values={match.matchedSkills} />
            <b>{match.score}%</b>
          </Link>
        ))}
      </div>
    </>
  );
}

