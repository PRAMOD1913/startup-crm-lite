import React from 'react';

export default function AnalyticsFilters({ dateFilter, setDateFilter }) {
  const options = ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'This Year', 'All Time'];

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">Analytics Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-300 dark:text-gray-400">Track sales performance and growth trends.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {options.map(option => (
          <button
            key={option}
            onClick={() => setDateFilter(option)}
            className={`px-4 py-2 min-h-[44px] text-sm font-medium rounded-full transition-colors cursor-pointer ${
              dateFilter === option 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
