import type { Application, CandidateMatch, Dashboard, Job, JobSearchResult, WorkplaceType } from '../types';
import type { CreateJobPayload, JobFilters } from './jobs';

const DEMO_JOBS_KEY = 'northstar.demo.jobs';
const DEMO_APPLICATIONS_KEY = 'northstar.demo.applications';

export const DEMO_RECRUITER_ID = '11111111-1111-1111-1111-111111111111';
export const DEMO_CANDIDATE_ID = '22222222-2222-2222-2222-222222222222';
export const DEMO_COMPANY = 'Northstar Talent Cloud';
export const DEMO_CANDIDATE_NAME = 'Amina Patel';

const seededJobs: Job[] = [
  {
    id: '44444444-4444-4444-4444-444444444444',
    recruiterId: DEMO_RECRUITER_ID,
    companyName: DEMO_COMPANY,
    title: 'Senior Java Platform Engineer',
    description: 'Build high-throughput marketplace services with Spring Boot, Kafka, PostgreSQL, Redis, and Elasticsearch.',
    location: 'Cape Town',
    workplaceType: 'HYBRID',
    minSalary: 95000,
    maxSalary: 140000,
    status: 'OPEN',
    skills: ['Java', 'Kafka', 'PostgreSQL'],
    score: 4.8,
    createdAt: new Date().toISOString()
  },
  {
    id: '55555555-5555-5555-5555-555555555555',
    recruiterId: DEMO_RECRUITER_ID,
    companyName: DEMO_COMPANY,
    title: 'React Product Engineer',
    description: 'Own recruiter dashboard workflows with React, TypeScript, data-heavy UI, and design systems.',
    location: 'Remote',
    workplaceType: 'REMOTE',
    minSalary: 85000,
    maxSalary: 125000,
    status: 'OPEN',
    skills: ['React', 'TypeScript', 'UX'],
    score: 4.2,
    createdAt: new Date().toISOString()
  },
  {
    id: '66666666-6666-6666-6666-666666666666',
    recruiterId: DEMO_RECRUITER_ID,
    companyName: 'ScaleForge Labs',
    title: 'Search Infrastructure Engineer',
    description: 'Tune Elasticsearch relevance, indexing pipelines, and caching for a fast hiring marketplace search experience.',
    location: 'Johannesburg',
    workplaceType: 'ONSITE',
    minSalary: 90000,
    maxSalary: 135000,
    status: 'OPEN',
    skills: ['Elasticsearch', 'Redis', 'Java'],
    score: 4.5,
    createdAt: new Date().toISOString()
  }
];

const seededApplications: Application[] = [
  {
    id: '77777777-7777-7777-7777-777777777777',
    jobId: '44444444-4444-4444-4444-444444444444',
    jobTitle: 'Senior Java Platform Engineer',
    candidateId: DEMO_CANDIDATE_ID,
    candidateName: DEMO_CANDIDATE_NAME,
    status: 'SUBMITTED',
    createdAt: new Date().toISOString()
  }
];

export function getDemoJobs(): Job[] {
  const stored = localStorage.getItem(DEMO_JOBS_KEY);
  return stored ? JSON.parse(stored) as Job[] : seededJobs;
}

export function getDemoApplications(): Application[] {
  const stored = localStorage.getItem(DEMO_APPLICATIONS_KEY);
  return stored ? JSON.parse(stored) as Application[] : seededApplications;
}

export function searchDemoJobs(filters: JobFilters): JobSearchResult[] {
  const query = normalize(filters.q);
  const skill = normalize(filters.skill);
  const location = normalize(filters.location);
  const workplaceType = filters.workplaceType;

  return getDemoJobs()
    .filter((job) => job.status === 'OPEN')
    .filter((job) => !query || [job.title, job.companyName, job.description].some((value) => normalize(value).includes(query)))
    .filter((job) => !skill || job.skills.some((value) => normalize(value) === skill))
    .filter((job) => !location || normalize(job.location).includes(location))
    .filter((job) => !workplaceType || job.workplaceType === workplaceType)
    .map(toSearchResult);
}

export function getDemoJob(id: string): Job {
  const job = getDemoJobs().find((candidate) => candidate.id === id);
  if (!job) {
    throw new Error('Demo job not found');
  }
  return job;
}

export function createDemoJob(payload: CreateJobPayload): Job {
  const nextJob: Job = {
    id: crypto.randomUUID(),
    recruiterId: DEMO_RECRUITER_ID,
    companyName: payload.companyName,
    title: payload.title,
    description: payload.description,
    location: payload.location,
    workplaceType: payload.workplaceType,
    minSalary: payload.minSalary,
    maxSalary: payload.maxSalary,
    status: 'OPEN',
    skills: payload.skills,
    score: 4,
    createdAt: new Date().toISOString()
  };
  const jobs = [nextJob, ...getDemoJobs()];
  localStorage.setItem(DEMO_JOBS_KEY, JSON.stringify(jobs));
  return nextJob;
}

export function getDemoDashboard(): Dashboard {
  const jobs = getDemoJobs();
  const applications = getDemoApplications();

  return {
    recruiterId: DEMO_RECRUITER_ID,
    companyName: DEMO_COMPANY,
    openJobs: jobs.filter((job) => job.status === 'OPEN').length,
    totalApplications: applications.length,
    jobs: jobs.map((job) => ({
      id: job.id,
      title: job.title,
      location: job.location,
      status: job.status,
      skills: job.skills
    }))
  };
}

export function getDemoApplicationsForJob(jobId: string): Application[] {
  return getDemoApplications().filter((application) => application.jobId === jobId);
}

export function applyDemoToJob(jobId: string, candidateId = DEMO_CANDIDATE_ID): Application {
  const job = getDemoJob(jobId);
  const existing = getDemoApplications().find((application) => application.jobId === jobId && application.candidateId === candidateId);
  if (existing) {
    return existing;
  }

  const application: Application = {
    id: crypto.randomUUID(),
    jobId,
    jobTitle: job.title,
    candidateId,
    candidateName: DEMO_CANDIDATE_NAME,
    status: 'SUBMITTED',
    createdAt: new Date().toISOString()
  };
  const applications = [application, ...getDemoApplications()];
  localStorage.setItem(DEMO_APPLICATIONS_KEY, JSON.stringify(applications));
  return application;
}

export function getDemoCandidateMatches(): CandidateMatch[] {
  const candidateSkills = ['java', 'kafka', 'postgresql', 'redis'];

  return getDemoJobs()
    .map((job) => {
      const matchedSkills = job.skills.filter((skill) => candidateSkills.includes(normalize(skill)));
      const score = Math.min(100, matchedSkills.length * 25 + (job.workplaceType === 'REMOTE' ? 10 : 0));
      return {
        jobId: job.id,
        title: job.title,
        companyName: job.companyName,
        location: job.location,
        workplaceType: job.workplaceType as WorkplaceType,
        score,
        matchedSkills
      };
    })
    .filter((match) => match.score > 0)
    .sort((left, right) => right.score - left.score);
}

function toSearchResult(job: Job): JobSearchResult {
  return {
    id: job.id,
    companyName: job.companyName,
    title: job.title,
    description: job.description,
    location: job.location,
    workplaceType: job.workplaceType,
    minSalary: job.minSalary,
    maxSalary: job.maxSalary,
    skills: job.skills,
    score: job.score
  };
}

function normalize(value?: string) {
  return value?.toLowerCase().trim() ?? '';
}

