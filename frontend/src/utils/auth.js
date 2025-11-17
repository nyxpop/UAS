// Utility functions untuk authentication
export const authAPI = {
  // Check authentication status
  checkAuth: async () => {
    try {
      const response = await api.get('/auth/status');
      return response.data;
    } catch (error) {
      return { loggedIn: false };
    }
  },

  // Get current user profile
  getProfile: async () => {
    try {
      const response = await api.get('/auth/profile');
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

// Export api instance untuk digunakan di komponen lain
import api from '../services/api';
export { api };