import React from 'react';

/**
 * Displays a table of the most recent leads.
 *
 * @param {Object} props
 * @param {Array} props.leads - Array of lead objects.
 * @returns {JSX.Element} The RecentLeads component.
 */
export default function RecentLeads({ leads = [] }) {
  // Sort by date added (newest first) and take top 5
  const recentLeads = [...leads]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const getStatusStyles = (status) => {
    switch (status) {
      case 'New': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Contacted': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Meeting Scheduled': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Proposal Sent': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Won': return 'bg-green-50 text-green-700 border-green-200';
      case 'Lost': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700';
    }
  };

  const formatStatus = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="bg-white dark:bg-gray-800 transition-colors duration-200 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Leads</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Latest additions to your pipeline</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-300">
            <tr>
              <th className="px-6 py-3 font-medium">Name</th>
              <th className="px-6 py-3 font-medium">Company</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Date Added</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {recentLeads.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                  No recent leads found.
                </td>
              </tr>
            ) : (
              recentLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{lead.name}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{lead.company}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyles(lead.status)}`}>
                      {formatStatus(lead.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                    {new Date(lead.createdAt).toLocaleDateString(undefined, { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
