import React, { useMemo } from 'react';

const FILTERS = ['All', 'New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'];

/**
 * Row of status filter buttons with lead counts.
 *
 * @param {Object} props
 * @param {string} props.activeFilter - Currently selected filter.
 * @param {Function} props.onFilterChange - Called with the new filter value.
 * @param {Array} props.leads - Full leads array for count calculation.
 * @returns {JSX.Element}
 */
export default function FilterBar({ activeFilter, onFilterChange, leads }) {
  const counts = useMemo(() => {
    const result = { All: leads.length };
    FILTERS.slice(1).forEach((status) => {
      result[status] = leads.filter((lead) => lead.status === status).length;
    });
    return result;
  }, [leads]);

  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter leads by status"
    >
      {FILTERS.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange(filter)}
            aria-pressed={isActive}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-white dark:bg-gray-800 transition-colors duration-200 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-300 hover:text-blue-600'
            }`}
          >
            {filter} ({counts[filter]})
          </button>
        );
      })}
    </div>
  );
}
