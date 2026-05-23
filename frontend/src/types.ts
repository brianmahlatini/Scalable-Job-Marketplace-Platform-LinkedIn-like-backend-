export type WorkplaceType = 'REMOTE' | 'HYBRID' | 'ONSITE';
export type JobStatus = 'DRAFT' | 'OPEN' | 'PAUSED' | 'CLOSED';

export interface JobSearchResult {
  id: string;
  companyName: string;
  title: string;
  description: string;
  location: string;
  workplaceType: WorkplaceType;
  minSalary?: number;
  maxSalary?: number;
  skills: string[];
  score: number;
}

export interface Job extends JobSearchResult {
  recruiterId: string;
  status: JobStatus;
  createdAt: string;
}

export interface Dashboard {
  recruiterId: string;
  companyName: string;
  openJobs: number;
  totalApplications: number;
  jobs: Array<{
    id: string;
    title: string;
    location: string;
    status: JobStatus;
    skills: string[];
  }>;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  candidateId: string;
  candidateName: string;
  status: string;
  createdAt: string;
}

export interface CandidateMatch {
  jobId: string;
  title: string;
  companyName: string;
  location: string;
  workplaceType: WorkplaceType;
  score: number;
  matchedSkills: string[];
}

