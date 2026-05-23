import { apiRequest } from './http';
import { applyDemoToJob, DEMO_CANDIDATE_ID, getDemoApplicationsForJob } from './demoData';
import type { Application } from '../types';

export function getApplicationsForJob(jobId: string) {
  return apiRequest<Application[]>(`/applications/jobs/${jobId}`).catch(() => getDemoApplicationsForJob(jobId));
}

export function applyToJob(jobId: string, candidateId = DEMO_CANDIDATE_ID) {
  return apiRequest<Application>('/applications', {
    method: 'POST',
    body: JSON.stringify({
      jobId,
      candidateId,
      coverLetter: 'I am interested in this opportunity and my experience maps strongly to the role.'
    })
  }).catch(() => applyDemoToJob(jobId, candidateId));
}
