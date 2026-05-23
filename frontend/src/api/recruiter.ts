import { apiRequest } from './http';
import { DEMO_RECRUITER_ID, getDemoDashboard } from './demoData';
import type { Dashboard } from '../types';

export function getDashboard(recruiterId = DEMO_RECRUITER_ID) {
  return apiRequest<Dashboard>(`/recruiter/dashboard/${recruiterId}`).catch(getDemoDashboard);
}
