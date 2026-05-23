export type Role = 'ADMIN' | 'EMPLOYER' | 'JOB_SEEKER';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  passwordHash?: string;
}

export const roleLabels: Record<Role, string> = {
  ADMIN: 'Admin',
  EMPLOYER: 'Employer',
  JOB_SEEKER: 'Job seeker'
};

export const roleHome: Record<Role, string> = {
  ADMIN: '/admin',
  EMPLOYER: '/dashboard',
  JOB_SEEKER: '/jobs'
};

export function hasRole(user: AuthUser | null, roles: Role[]) {
  return Boolean(user && (user.role === 'ADMIN' || roles.includes(user.role)));
}
