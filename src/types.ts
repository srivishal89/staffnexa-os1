export type UserRole = 'admin' | 'recruiter' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin: ['dashboard', 'jobs', 'candidates', 'interviews', 'messages', 'analytics', 'settings', 'ai-assistant'],
  recruiter: ['dashboard', 'jobs', 'candidates', 'interviews', 'messages', 'ai-assistant'],
  viewer: ['dashboard', 'analytics'],
};
