import { apiRequest } from './http';
import { createDemoJob, getDemoJob, searchDemoJobs } from './demoData';
import type { Job, JobSearchResult, WorkplaceType } from '../types';

export interface JobFilters {
  q?: string;
  skill?: string;
  location?: string;
  workplaceType?: WorkplaceType | '';
}

export interface CreateJobPayload {
  companyName: string;
  recruiterEmail: string;
  title: string;
  description: string;
  location: string;
  workplaceType: WorkplaceType;
  minSalary?: number;
  maxSalary?: number;
  skills: string[];
}

export function searchJobs(filters: JobFilters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, String(value));
  });
  return apiRequest<JobSearchResult[]>(`/jobs?${params.toString()}`).catch(() => searchDemoJobs(filters));
}

export function getJob(id: string) {
  return apiRequest<Job>(`/jobs/${id}`).catch(() => getDemoJob(id));
}

export function createJob(payload: CreateJobPayload) {
  return apiRequest<Job>('/jobs', {
    method: 'POST',
    body: JSON.stringify(payload)
  }).catch(() => createDemoJob(payload));
}
