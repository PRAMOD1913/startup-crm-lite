import api from './api';

const leadService = {
  /**
   * Fetch leads with optional filtering and pagination
   * @param {Object} params - Query params like status, search, page
   */
  getLeads: async (params = {}) => {
    const response = await api.get('/api/leads', { params });
    return response.data;
  },

  /**
   * Create a new lead
   * @param {Object} leadData - Data for the new lead
   */
  createLead: async (leadData) => {
    const response = await api.post('/api/leads', leadData);
    return response.data;
  },

  /**
   * Update an existing lead completely
   * @param {string} id - Lead ID
   * @param {Object} leadData - Updated data
   */
  updateLead: async (id, leadData) => {
    const response = await api.put(`/api/leads/${id}`, leadData);
    return response.data;
  },

  /**
   * Update only the status of a lead
   * @param {string} id - Lead ID
   * @param {string} status - New status string
   */
  updateLeadStatus: async (id, status) => {
    const response = await api.patch(`/api/leads/${id}/status`, { status });
    return response.data;
  },

  /**
   * Delete a lead by ID
   * @param {string} id - Lead ID
   */
  deleteLead: async (id) => {
    const response = await api.delete(`/api/leads/${id}`);
    return response.data;
  },

  /**
   * Get summary statistics for leads
   */
  getLeadStats: async () => {
    // The backend route created was /api/leads/stats
    const response = await api.get('/api/leads/stats');
    return response.data;
  },

  /**
   * Get monthly stats for leads (last 6 months)
   */
  getMonthlyStats: async () => {
    // The backend route created was /api/leads/monthly-stats
    const response = await api.get('/api/leads/monthly-stats');
    return response.data;
  }
};

export default leadService;
