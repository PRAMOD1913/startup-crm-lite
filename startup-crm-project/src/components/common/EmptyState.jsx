import React from 'react';
import { Users, SearchX } from 'lucide-react';

/**
 * Empty state shown when no leads match search/filter criteria.
 *
 * @param {Object} props
 * @param {boolean} props.hasLeads - Whether any leads exist in total.
 * @param {boolean} props.isFiltered - Whether search or status filter is active.
 * @param {Function} [props.onClearFilters] - Clears active search and filters.
 * @returns {JSX.Element}
 */
export default function EmptyState({ hasLeads, isFiltered, onClearFilters }) {
  if (!hasLeads) {
    return (
      <div className="text-center py-16 bg-white dark:bg-gray-800 transition-colors duration-200 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-opacity duration-300">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-gray-100 rounded-full">
            <Users className="text-gray-500 dark:text-gray-400 dark:text-gray-400" size={32} aria-hidden="true" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No leads yet</h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          Get started by adding your first lead using the button above.
        </p>
      </div>
    );
  }

  return (
    <div className="text-center py-16 bg-white dark:bg-gray-800 transition-colors duration-200 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-opacity duration-300">
      <div className="flex justify-center mb-4">
        <div className="p-3 bg-gray-100 rounded-full">
          <SearchX className="text-gray-500 dark:text-gray-400 dark:text-gray-400" size={32} aria-hidden="true" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No leads found</h3>
      <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-4">
        {isFiltered
          ? 'No leads match your current search or filter. Try adjusting your criteria.'
          : 'No leads match your criteria.'}
      </p>
      {isFiltered && onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline transition-colors cursor-pointer"
        >
          Clear search and filters
        </button>
      )}
    </div>
  );
}
