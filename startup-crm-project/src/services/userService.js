import api from './api';

const userService = {
  /**
   * Get the current user profile
   */
  getProfile: async () => {
    const response = await api.get('/api/users/profile');
    return response.data;
  },

  /**
   * Update the user profile (phone number)
   * @param {Object} data - Profile data to update
   */
  updateProfile: async (data) => {
    const response = await api.put('/api/users/profile', data);
    return response.data;
  },

  /**
   * Change user password
   * @param {Object} data - Contains currentPassword and newPassword
   */
  changePassword: async (data) => {
    const response = await api.put('/api/users/change-password', data);
    return response.data;
  }
};

export default userService;
