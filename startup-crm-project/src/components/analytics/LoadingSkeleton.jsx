import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div className="animate-pulse p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <div className="h-8 w-64 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
          <div className="h-4 w-48 bg-gray-100 dark:bg-gray-800 rounded"></div>
        </div>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-10 w-24 bg-gray-200 dark:bg-gray-700 rounded-full"></div>)}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="bg-gray-100 dark:bg-gray-800/50 rounded-2xl p-6 h-32 border border-gray-200 dark:border-gray-700 dark:border-gray-700/50"></div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-100 dark:bg-gray-800/50 rounded-2xl p-6 h-96 border border-gray-200 dark:border-gray-700 dark:border-gray-700/50"></div>
        <div className="bg-gray-100 dark:bg-gray-800/50 rounded-2xl p-6 h-96 border border-gray-200 dark:border-gray-700 dark:border-gray-700/50"></div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-100 dark:bg-gray-800/50 rounded-2xl p-6 h-96 border border-gray-200 dark:border-gray-700 dark:border-gray-700/50"></div>
        <div className="bg-gray-100 dark:bg-gray-800/50 rounded-2xl p-6 h-96 border border-gray-200 dark:border-gray-700 dark:border-gray-700/50"></div>
      </div>
    </div>
  );
}
