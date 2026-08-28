import React, { createContext, useState, useContext, useCallback, useEffect } from 'react';
import leadService from '../services/leadService';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const LeadContext = createContext(null);

export function LeadProvider({ children }) {
  const { token } = useAuth();
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 20,
    pages: 1
  });

  /**
   * Fetch leads from backend
   * @param {Object} params - Query params (status, search, page)
   */
  const fetchLeads = useCallback(async (params = {}) => {
    setIsLoading(true);
    try {
      const res = await leadService.getLeads(params);
      if (res.success) {
        setLeads(res.data);
        if (res.pagination) {
          setPagination(res.pagination);
        }
      }
    } catch (error) {
      console.error('Failed to fetch leads:', error);
      toast.error('Failed to load leads');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch leads automatically when token is present (user is logged in)
  useEffect(() => {
    if (token) {
      fetchLeads();
    } else {
      setLeads([]);
      setPagination({ total: 0, page: 1, limit: 20, pages: 1 });
    }
  }, [token, fetchLeads]);

  /**
   * Adds a new lead.
   * @param {Object} leadData 
   */
  const addLead = async (leadData) => {
    try {
      const res = await leadService.createLead(leadData);
      if (res.success) {
        // Optimistically add to the beginning of the list
        setLeads((prev) => [res.data, ...prev]);
        toast.success(`Lead '${leadData.name}' was created.`);
        return res.data;
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to create lead';
      toast.error(msg);
      throw error;
    }
  };

  /**
   * Updates an existing lead completely.
   * @param {string} id 
   * @param {Object} updates 
   */
  const updateLead = async (id, updates) => {
    try {
      const res = await leadService.updateLead(id, updates);
      if (res.success) {
        setLeads((prev) => prev.map((lead) => (lead._id === id || lead.id === id ? res.data : lead)));
        toast.success(`Lead '${res.data.name}' was updated.`);
        return res.data;
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to update lead';
      toast.error(msg);
      throw error;
    }
  };

  /**
   * Updates only the status of an existing lead.
   * @param {string} id 
   * @param {string} status 
   */
  const updateLeadStatus = async (id, status) => {
    try {
      const res = await leadService.updateLeadStatus(id, status);
      if (res.success) {
        setLeads((prev) => prev.map((lead) => (lead._id === id || lead.id === id ? res.data : lead)));
        toast.success(`Lead status updated to ${status}.`);
        return res.data;
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to update lead status';
      toast.error(msg);
      throw error;
    }
  };

  /**
   * Deletes a lead by ID.
   * @param {string} id 
   */
  const deleteLead = async (id) => {
    try {
      const res = await leadService.deleteLead(id);
      if (res.success) {
        setLeads((prev) => prev.filter((lead) => lead._id !== id && lead.id !== id));
        toast.success('Lead was deleted.');
        return true;
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to delete lead';
      toast.error(msg);
      throw error;
    }
  };

  /**
   * Gets a lead by ID from the local state.
   * Note: This might not find the lead if it's on a different page.
   * @param {string} id 
   */
  const getLeadById = (id) => {
    return leads.find((lead) => lead._id === id || lead.id === id);
  };

  return (
    <LeadContext.Provider value={{ 
      leads, 
      isLoading, 
      pagination, 
      fetchLeads, 
      addLead, 
      updateLead, 
      updateLeadStatus,
      deleteLead, 
      getLeadById 
    }}>
      {children}
    </LeadContext.Provider>
  );
}

export function useLeads() {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
}
