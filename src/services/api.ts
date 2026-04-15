// Mock API service for Staffnexa
// In a real app, these would be fetch/axios calls to your backend

export const api = {
  candidates: {
    getAll: async () => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      return JSON.parse(localStorage.getItem('staffnexa_candidates') || '[]');
    },
    create: async (candidate: any) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const candidates = JSON.parse(localStorage.getItem('staffnexa_candidates') || '[]');
      const newCandidates = [candidate, ...candidates];
      localStorage.setItem('staffnexa_candidates', JSON.stringify(newCandidates));
      return candidate;
    },
    update: async (id: string, updates: any) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const candidates = JSON.parse(localStorage.getItem('staffnexa_candidates') || '[]');
      const index = candidates.findIndex((c: any) => c.id === id);
      if (index !== -1) {
        candidates[index] = { ...candidates[index], ...updates };
        localStorage.setItem('staffnexa_candidates', JSON.stringify(candidates));
      }
      return candidates[index];
    }
  },
  jobs: {
    getAll: async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
      return JSON.parse(localStorage.getItem('staffnexa_jobs') || '[]');
    }
  }
};
