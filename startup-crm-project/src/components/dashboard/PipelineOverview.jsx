import React from 'react';

/**
 * Displays a visual representation of the leads pipeline status.
 *
 * @param {Object} props
 * @param {Array} props.leads - Array of lead objects containing a 'status' property.
 * @returns {JSX.Element} The PipelineOverview component.
 */
export default function PipelineOverview({ leads = [] }) {
  // Define statuses and their corresponding colors
  const statuses = [
    { id: 'New', label: 'New', color: 'bg-blue-500' },
    { id: 'Contacted', label: 'Contacted', color: 'bg-amber-500' },
    { id: 'Meeting Scheduled', label: 'Meeting Scheduled', color: 'bg-purple-500' },
    { id: 'Proposal Sent', label: 'Proposal Sent', color: 'bg-indigo-500' },
    { id: 'Won', label: 'Won', color: 'bg-green-500' },
    { id: 'Lost', label: 'Lost', color: 'bg-red-500' },
  ];

  const total = leads.length || 1; // prevent division by zero
  
  const statusCounts = statuses.map(status => {
    const count = leads.filter(lead => lead.status === status.id).length;
    return {
      ...status,
      count,
      percentage: Math.round((count / total) * 100) || 0
    };
  });

  return (
    <div className="bg-white dark:bg-gray-800 transition-colors duration-200 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Pipeline Overview</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Current leads by stage</p>
      </div>

      {/* Visual Bar */}
      <div className="h-4 flex rounded-full overflow-hidden mb-6 bg-gray-100">
        {statusCounts.map((status) => (
          status.count > 0 && (
            <div 
              key={status.id}
              className={`h-full ${status.color} transition-all duration-500`}
              style={{ width: `${status.percentage}%` }}
              title={`${status.label}: ${status.count}`}
            />
          )
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 sm:gap-6">
        {statusCounts.map((status) => (
          <div key={status.id} className="flex flex-col">
            <div className="flex items-center space-x-2 mb-1">
              <span className={`w-3 h-3 rounded-full ${status.color}`}></span>
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{status.label}</span>
            </div>
            <span className="text-lg font-semibold text-gray-900 dark:text-white">{status.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
