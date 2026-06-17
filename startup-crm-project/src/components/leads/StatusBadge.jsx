import React from 'react';

/**
 * A pill-shaped badge component for lead statuses.
 * 
 * @param {Object} props
 * @param {string} props.status - The lead status.
 * @returns {JSX.Element}
 */
export default function StatusBadge({ status }) {
  const getStyles = () => {
    switch (status) {
      case 'New': return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Contacted': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Meeting Scheduled': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Proposal Sent': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Won': return 'bg-green-50 text-green-700 border-green-200';
      case 'Lost': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStyles()}`}>
      {status}
    </span>
  );
}
