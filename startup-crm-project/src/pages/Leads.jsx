import React, { useState, useMemo, useCallback } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Plus, LayoutGrid, List as ListIcon } from 'lucide-react';
import LeadForm from '../components/leads/LeadForm';
import LeadTable from '../components/leads/LeadTable';
import LeadCard from '../components/leads/LeadCard';
import SearchBar from '../components/common/SearchBar';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';

/**
 * Main Leads page.
 * Manages the CRUD operations and state for leads.
 *
 * @returns {JSX.Element}
 */
export default function Leads() {
  const [leads, setLeads] = useState([
    { id: '1', name: 'Ramesh', company: 'TechCorp', email: 'ramesh@techcorp.com', phone: '555-0101', status: 'New', source: 'Website', dateAdded: '2023-10-25T10:00:00Z' },
    { id: '2', name: 'Suresh', company: 'Global Industries', email: 'suresh@global.com', phone: '555-0102', status: 'Contacted', source: 'LinkedIn', dateAdded: '2023-10-24T14:30:00Z' },
    { id: '3', name: 'Mahesh', company: 'Startup Inc', email: 'mahesh@startup.inc', phone: '555-0103', status: 'Proposal Sent', source: 'Referral', dateAdded: '2023-10-22T09:15:00Z' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('list');

  const openModal = (lead = null) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedLead(null);
    setIsModalOpen(false);
  };

  const handleCreateLead = (leadData) => {
    const newLead = {
      ...leadData,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString(),
    };
    setLeads((prev) => [newLead, ...prev]);
    toast.success('Lead created successfully!');
    closeModal();
  };

  const handleUpdateLead = (leadData) => {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === selectedLead.id ? { ...lead, ...leadData } : lead
      )
    );
    toast.success('Lead updated successfully!');
    closeModal();
  };

  const handleSubmit = (leadData) => {
    if (selectedLead) {
      handleUpdateLead(leadData);
    } else {
      handleCreateLead(leadData);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
      toast.error('Lead deleted', {
        iconTheme: { primary: '#EF4444', secondary: '#fff' },
      });
    }
  };

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setActiveFilter('All');
  }, []);

  const filteredLeads = useMemo(() => {
    const filtered = leads
      .filter((lead) => activeFilter === 'All' || lead.status === activeFilter)
      .filter(
        (lead) =>
          lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.email.toLowerCase().includes(searchQuery.toLowerCase())
      );

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.dateAdded) - new Date(a.dateAdded);
        case 'oldest':
          return new Date(a.dateAdded) - new Date(b.dateAdded);
        case 'status-asc':
          return a.status.localeCompare(b.status);
        case 'status-desc':
          return b.status.localeCompare(a.status);
        default:
          return 0;
      }
    });
  }, [leads, activeFilter, searchQuery, sortBy]);

  const isFiltered = searchQuery !== '' || activeFilter !== 'All';

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8 font-sans text-slate-900">
      <Toaster position="top-right" />

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
            <p className="text-slate-500 mt-1">Manage and track your potential customers.</p>
          </div>
          <button
            onClick={() => openModal()}
            className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm cursor-pointer"
          >
            <Plus size={20} />
            <span>Add New Lead</span>
          </button>
        </div>

        {/* Search & Filters */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />

            <div className="flex items-center gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 bg-white text-sm cursor-pointer"
                aria-label="Sort leads"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="status-asc">Status (A-Z)</option>
                <option value="status-desc">Status (Z-A)</option>
              </select>

              <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition-all duration-200 cursor-pointer ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                  aria-label="List view"
                  title="List view"
                >
                  <ListIcon size={18} />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition-all duration-200 cursor-pointer ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                  aria-label="Grid view"
                  title="Grid view"
                >
                  <LayoutGrid size={18} />
                </button>
              </div>
            </div>
          </div>

          <FilterBar
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            leads={leads}
          />
        </div>

        {/* Content Views */}
        {filteredLeads.length === 0 ? (
          <EmptyState
            hasLeads={leads.length > 0}
            isFiltered={isFiltered}
            onClearFilters={handleClearFilters}
          />
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 transition-opacity duration-300">
            {filteredLeads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                onEdit={openModal}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="overflow-hidden transition-opacity duration-300">
            <LeadTable
              leads={filteredLeads}
              onEdit={openModal}
              onDelete={handleDelete}
            />
          </div>
        )}
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-md m-auto">
            <LeadForm
              initialData={selectedLead}
              onSubmit={handleSubmit}
              onCancel={closeModal}
            />
          </div>
        </div>
      )}
    </div>
  );
}
