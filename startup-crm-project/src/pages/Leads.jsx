import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { Plus, LayoutGrid, List as ListIcon } from 'lucide-react';
import { useLeads } from '../context/LeadContext';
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
  const { leads, addLead, updateLead, deleteLead } = useLeads();
  const location = useLocation();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('list');

  useEffect(() => {
    if (location.state?.openNewLeadModal) {
      setSelectedLead(null);
      setIsModalOpen(true);
      // Clear state so a reload doesn't re-open the modal
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  const openModal = (lead = null) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedLead(null);
    setIsModalOpen(false);
  };

  const handleCreateLead = (leadData) => {
    addLead(leadData);
    toast.success('Lead created successfully!');
    closeModal();
  };

  const handleUpdateLead = (leadData) => {
    updateLead(selectedLead.id, leadData);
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
      deleteLead(id);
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
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 lg:p-8 font-sans text-gray-900 dark:text-white">
      <Toaster position="top-right" />

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Leads</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Manage and track your potential customers.</p>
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
        <div className="bg-white dark:bg-gray-800 transition-colors duration-200 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />

            <div className="flex items-center gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 transition-colors duration-200 text-sm cursor-pointer"
                aria-label="Sort leads"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="status-asc">Status (A-Z)</option>
                <option value="status-desc">Status (Z-A)</option>
              </select>

              <div className="hidden md:flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg border border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition-all duration-200 cursor-pointer ${viewMode === 'list' ? 'bg-white dark:bg-gray-800 transition-colors duration-200 shadow-sm text-blue-600' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:text-gray-200'}`}
                  aria-label="List view"
                  title="List view"
                >
                  <ListIcon size={18} />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition-all duration-200 cursor-pointer ${viewMode === 'grid' ? 'bg-white dark:bg-gray-800 transition-colors duration-200 shadow-sm text-blue-600' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:text-gray-200'}`}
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
        ) : (
          <>
            {/* Mobile View (Forced Card Grid) */}
            <div className="md:hidden grid grid-cols-1 gap-4 transition-opacity duration-300">
              {filteredLeads.map((lead) => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  onEdit={openModal}
                  onDelete={handleDelete}
                />
              ))}
            </div>

            {/* Tablet/Desktop View */}
            <div className="hidden md:block">
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 transition-opacity duration-300">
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
          </>
        )}
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center md:p-4 bg-gray-900/50 backdrop-blur-sm overflow-hidden">
          <div className="relative w-full h-full md:h-auto md:max-w-lg m-auto overflow-y-auto">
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
