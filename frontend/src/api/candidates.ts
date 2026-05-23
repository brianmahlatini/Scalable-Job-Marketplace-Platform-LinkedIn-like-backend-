import { apiRequest } from './http';
import { DEMO_CANDIDATE_ID, getDemoCandidateMatches } from './demoData';
import type { CandidateMatch } from '../types';

export function getCandidateMatches(candidateId = DEMO_CANDIDATE_ID) {
  return apiRequest<CandidateMatch[]>(`/candidates/${candidateId}/matches`).catch(getDemoCandidateMatches);
}
