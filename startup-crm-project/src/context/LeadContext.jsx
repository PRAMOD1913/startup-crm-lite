import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNotification } from './NotificationContext';

/**
 * @typedef {Object} Lead
 * @property {string} id
 * @property {string} name
 * @property {string} company
 * @property {string} email
 * @property {string} phone
 * @property {'New' | 'Contacted' | 'Meeting' | 'Proposal' | 'Won' | 'Lost'} status
 * @property {'Website' | 'Referral' | 'LinkedIn' | 'Instagram' | 'Ads' | 'Cold Email'} source
 * @property {number} value
 * @property {string} owner
 * @property {string} createdAt
 * @property {string|null} contactedAt
 * @property {string|null} meetingAt
 * @property {string|null} proposalAt
 * @property {string|null} wonAt
 */

const LeadContext = createContext(null);

export function LeadProvider({ children }) {
  const { addNotification } = useNotification();
  const [leads, setLeads] = useState(() => {
    const savedLeads = localStorage.getItem('startup_crm_leads');
    if (savedLeads) {
      try {
        return JSON.parse(savedLeads);
      } catch (e) {
        console.error('Failed to parse leads from local storage', e);
      }
    }
    
    // Comprehensive mock data spanning the last 6 months
    return [
      { id: '1', name: 'John Doe', company: 'Acme Inc', email: 'john@acme.com', phone: '555-0101', status: 'Won', source: 'LinkedIn', value: 25000, createdAt: '2026-01-15T10:30:00Z', contactedAt: '2026-01-16T11:00:00Z', meetingAt: '2026-01-18T15:00:00Z', proposalAt: '2026-01-20T10:00:00Z', wonAt: '2026-01-25T12:00:00Z', owner: 'Sarah' },
      { id: '2', name: 'Jane Smith', company: 'TechFlow', email: 'jane@techflow.io', phone: '555-0102', status: 'Meeting', source: 'Website', value: 45000, createdAt: '2026-06-10T09:00:00Z', contactedAt: '2026-06-11T10:00:00Z', meetingAt: '2026-06-15T14:00:00Z', proposalAt: null, wonAt: null, owner: 'Alex' },
      { id: '3', name: 'Bob Wilson', company: 'Global Solutions', email: 'bob@globalsol.com', phone: '555-0103', status: 'Lost', source: 'Cold Email', value: 15000, createdAt: '2026-02-05T11:00:00Z', contactedAt: '2026-02-06T12:00:00Z', meetingAt: '2026-02-10T15:00:00Z', proposalAt: '2026-02-12T09:00:00Z', wonAt: null, owner: 'David' },
      { id: '4', name: 'Alice Brown', company: 'Innovate LLC', email: 'alice@innovate.co', phone: '555-0104', status: 'Proposal', source: 'Referral', value: 85000, createdAt: '2026-06-01T14:30:00Z', contactedAt: '2026-06-02T10:00:00Z', meetingAt: '2026-06-05T13:00:00Z', proposalAt: '2026-06-16T11:00:00Z', wonAt: null, owner: 'Sarah' },
      { id: '5', name: 'Charlie Davis', company: 'DataCorp', email: 'charlie@datacorp.net', phone: '555-0105', status: 'New', source: 'Ads', value: 30000, createdAt: '2026-06-17T08:00:00Z', contactedAt: null, meetingAt: null, proposalAt: null, wonAt: null, owner: 'Alex' },
      { id: '6', name: 'Eve Miller', company: 'CloudSync', email: 'eve@cloudsync.io', phone: '555-0106', status: 'Won', source: 'Instagram', value: 12000, createdAt: '2026-03-20T10:00:00Z', contactedAt: '2026-03-21T09:00:00Z', meetingAt: '2026-03-23T14:00:00Z', proposalAt: '2026-03-25T11:00:00Z', wonAt: '2026-03-28T16:00:00Z', owner: 'David' },
      { id: '7', name: 'Frank Thomas', company: 'FinTech Group', email: 'frank@fintech.org', phone: '555-0107', status: 'Contacted', source: 'LinkedIn', value: 55000, createdAt: '2026-06-14T11:30:00Z', contactedAt: '2026-06-15T09:00:00Z', meetingAt: null, proposalAt: null, wonAt: null, owner: 'Sarah' },
      { id: '8', name: 'Grace Lee', company: 'HealthTech Inc', email: 'grace@healthtech.com', phone: '555-0108', status: 'Won', source: 'Website', value: 95000, createdAt: '2026-04-10T13:00:00Z', contactedAt: '2026-04-11T10:00:00Z', meetingAt: '2026-04-15T14:00:00Z', proposalAt: '2026-04-18T11:00:00Z', wonAt: '2026-04-25T15:00:00Z', owner: 'Alex' },
      { id: '9', name: 'Henry Garcia', company: 'EduStart', email: 'henry@edustart.edu', phone: '555-0109', status: 'Proposal', source: 'Referral', value: 42000, createdAt: '2026-05-20T09:00:00Z', contactedAt: '2026-05-21T11:00:00Z', meetingAt: '2026-05-25T14:00:00Z', proposalAt: '2026-05-28T10:00:00Z', wonAt: null, owner: 'David' },
      { id: '10', name: 'Ivy Nelson', company: 'SmartHome', email: 'ivy@smarthome.io', phone: '555-0110', status: 'Lost', source: 'Ads', value: 18000, createdAt: '2026-05-05T10:00:00Z', contactedAt: '2026-05-06T09:00:00Z', meetingAt: '2026-05-10T15:00:00Z', proposalAt: null, wonAt: null, owner: 'Sarah' },
      { id: '11', name: 'Jack Perez', company: 'AutoDrive', email: 'jack@autodrive.com', phone: '555-0111', status: 'Won', source: 'LinkedIn', value: 110000, createdAt: '2026-02-15T14:00:00Z', contactedAt: '2026-02-16T10:00:00Z', meetingAt: '2026-02-20T13:00:00Z', proposalAt: '2026-02-24T11:00:00Z', wonAt: '2026-03-01T10:00:00Z', owner: 'Alex' },
      { id: '12', name: 'Karen Lewis', company: 'GreenEnergy', email: 'karen@greenenergy.net', phone: '555-0112', status: 'Meeting', source: 'Cold Email', value: 65000, createdAt: '2026-06-12T09:30:00Z', contactedAt: '2026-06-13T11:00:00Z', meetingAt: '2026-06-16T15:00:00Z', proposalAt: null, wonAt: null, owner: 'David' },
      { id: '13', name: 'Leo Robinson', company: 'CyberSec', email: 'leo@cybersec.io', phone: '555-0113', status: 'Won', source: 'Referral', value: 75000, createdAt: '2026-05-01T11:00:00Z', contactedAt: '2026-05-02T10:00:00Z', meetingAt: '2026-05-05T14:00:00Z', proposalAt: '2026-05-10T09:00:00Z', wonAt: '2026-05-15T16:00:00Z', owner: 'Sarah' },
      { id: '14', name: 'Mia Walker', company: 'AppDevs', email: 'mia@appdevs.co', phone: '555-0114', status: 'New', source: 'Website', value: 22000, createdAt: '2026-06-18T09:00:00Z', contactedAt: null, meetingAt: null, proposalAt: null, wonAt: null, owner: 'Alex' },
      { id: '15', name: 'Noah Hall', company: 'DevOpsPro', email: 'noah@devopspro.com', phone: '555-0115', status: 'Won', source: 'LinkedIn', value: 50000, createdAt: '2026-04-20T10:30:00Z', contactedAt: '2026-04-21T11:00:00Z', meetingAt: '2026-04-25T14:00:00Z', proposalAt: '2026-04-28T09:00:00Z', wonAt: '2026-05-05T11:00:00Z', owner: 'David' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('startup_crm_leads', JSON.stringify(leads));
  }, [leads]);

  /**
   * Adds a new lead.
   * @param {Omit<Lead, 'id' | 'createdAt'>} leadData 
   */
  const addLead = (leadData) => {
    const newLead = {
      ...leadData,
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setLeads((prev) => [newLead, ...prev]);
    addNotification('create', `New lead '${leadData.name}' was added.`);
  };

  /**
   * Updates an existing lead.
   * @param {string} id 
   * @param {Partial<Lead>} updates 
   */
  const updateLead = (id, updates) => {
    setLeads((prev) => {
      const existingLead = prev.find((l) => l.id === id);
      if (existingLead) {
        addNotification('update', `Lead '${existingLead.name}' was updated.`);
      }
      return prev.map((lead) => (lead.id === id ? { ...lead, ...updates } : lead));
    });
  };

  /**
   * Deletes a lead by ID.
   * @param {string} id 
   */
  const deleteLead = (id) => {
    setLeads((prev) => {
      const existingLead = prev.find((l) => l.id === id);
      if (existingLead) {
        addNotification('delete', `Lead '${existingLead.name}' was deleted.`);
      }
      return prev.filter((lead) => lead.id !== id);
    });
  };

  /**
   * Gets a lead by ID.
   * @param {string} id 
   * @returns {Lead | undefined}
   */
  const getLeadById = (id) => {
    return leads.find((lead) => lead.id === id);
  };

  return (
    <LeadContext.Provider value={{ leads, addLead, updateLead, deleteLead, getLeadById }}>
      {children}
    </LeadContext.Provider>
  );
}

/**
 * Hook to use the Lead context.
 * @returns {{ leads: Lead[], addLead: Function, updateLead: Function, deleteLead: Function, getLeadById: Function }}
 */
export function useLeads() {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
}
