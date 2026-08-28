import api from './api';

const authService = {
  /**
   * Register a new user
   * @param {string} name
   * @param {string} email
   * @param {string} password
   */
  register: async (name, email, password) => {
    const response = await api.post('/api/auth/register', { name, email, password });
    return response.data;
  },

  /**
   * Login an existing user
   * @param {string} email
   * @param {string} password
   */
  login: async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    return response.data;
  },

  /**
   * Logout user by removing the token
   * Server is stateless, so we just remove client-side token
   */
  logout: () => {
    localStorage.removeItem('crm-token');
  },

  /**
   * Get the current user profile using the token
   */
  getProfile: async () => {
    const response = await api.get('/api/auth/profile');
    return response.data;
  },

  /**
   * Update the user profile
   * @param {Object} data - Profile data to update
   */
  updateProfile: async (data) => {
    const response = await api.put('/api/auth/profile', data);
    return response.data;
  }
};

export default authService;
