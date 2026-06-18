import React from 'react';
import { format, subDays } from 'date-fns';

export default function ActivityHeatmap({ data }) {
  const days = Array.from({ length: 90 }).map((_, i) => format(subDays(new Date(), 89 - i), 'yyyy-MM-dd'));
  
  const intensityMap = (count) => {
    if (!count || count === 0) return 'bg-gray-100 dark:bg-gray-800';
    if (count === 1) return 'bg-blue-200 dark:bg-blue-900/40';
    if (count === 2) return 'bg-blue-400 dark:bg-blue-700/60';
    if (count === 3) return 'bg-blue-600 dark:bg-blue-500/80';
    return 'bg-blue-800 dark:bg-blue-400';
  };

  const getCount = (date) => {
    const item = data.find(d => d.date === date);
    return item ? item.count : 0;
  };

  return (
    <div className="bg-white dark:bg-gray-800 transition-colors duration-200 dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 dark:border-gray-700/50 shadow-sm hover:shadow-md transition-all p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Activity Heatmap</h3>
      <div className="flex flex-wrap gap-1">
        {days.map(date => {
          const count = getCount(date);
          return (
            <div 
              key={date} 
              className={`w-4 h-4 rounded-sm ${intensityMap(count)} transition-all hover:ring-2 hover:ring-blue-400 cursor-pointer group relative`}
            >
              <div className="absolute bottom-full left-1/2 -trangray-x-1/2 mb-2 px-2 py-1 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-10 transition-opacity">
                {count} activities on {date}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-end mt-4 text-xs text-gray-500 dark:text-gray-400 dark:text-gray-400 gap-2">
        <span>Less</span>
        <div className="w-3 h-3 rounded-sm bg-gray-100 dark:bg-gray-800"></div>
        <div className="w-3 h-3 rounded-sm bg-blue-200 dark:bg-blue-900/40"></div>
        <div className="w-3 h-3 rounded-sm bg-blue-400 dark:bg-blue-700/60"></div>
        <div className="w-3 h-3 rounded-sm bg-blue-600 dark:bg-blue-500/80"></div>
        <div className="w-3 h-3 rounded-sm bg-blue-800 dark:bg-blue-400"></div>
        <span>More</span>
      </div>
    </div>
  );
}
