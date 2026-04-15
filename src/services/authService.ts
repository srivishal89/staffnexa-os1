// Mock Auth service for Staffnexa

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'recruiter' | 'interviewer';
  avatar?: string;
}

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock validation
    if (email.includes('admin')) {
      return { id: '1', email, name: 'Admin User', role: 'admin', avatar: 'AU' };
    }
    return { id: '2', email, name: 'Staff Member', role: 'recruiter', avatar: 'SM' };
  },
  
  logout: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    localStorage.removeItem('staffnexa_user');
  },
  
  getCurrentUser: (): User | null => {
    const user = localStorage.getItem('staffnexa_user');
    return user ? JSON.parse(user) : null;
  }
};
