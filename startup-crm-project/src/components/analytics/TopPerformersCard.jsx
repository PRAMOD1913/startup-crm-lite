import React from 'react';
import { Trophy } from 'lucide-react';

export default function TopPerformersCard({ data }) {
  return (
    <div className="bg-white dark:bg-gray-800 transition-colors duration-200 dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 dark:border-gray-700/50 shadow-sm hover:shadow-md transition-all p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Performers</h3>
        <Trophy className="w-5 h-5 text-yellow-500" />
      </div>
      <div className="space-y-4">
        {data.map((perf, i) => (
          <div key={perf.name} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-900 dark:bg-gray-800/80 border border-gray-100 dark:border-gray-800 dark:border-gray-700/30">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm">
                {i + 1}
              </div>
              <span className="font-medium text-gray-700 dark:text-gray-200 dark:text-gray-200">{perf.name}</span>
            </div>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">
              ₹{perf.revenue.toLocaleString()}
            </span>
          </div>
        ))}
        {data.length === 0 && (
          <div className="text-center text-gray-500 dark:text-gray-400 dark:text-gray-400 py-4">
            No performers found for this period.
          </div>
        )}
      </div>
    </div>
  );
}
