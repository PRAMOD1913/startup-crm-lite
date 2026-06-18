import React from 'react';
import { Target, TrendingUp } from 'lucide-react';

export default function ForecastCard({ value }) {
  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all text-white border border-gray-200 dark:border-gray-700 dark:border-gray-700 relative overflow-hidden group h-full flex flex-col justify-between">
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-blue-500 opacity-10 group-hover:scale-110 transition-transform duration-500"></div>
      
      <div>
        <div className="flex items-center justify-between mb-4 relative z-10">
          <h3 className="text-gray-500 dark:text-gray-400 dark:text-gray-400 text-sm font-medium">Revenue Forecast</h3>
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-500/20 backdrop-blur-sm">
            <Target className="w-5 h-5 text-blue-400" />
          </div>
        </div>
        
        <div className="mb-1 relative z-10">
          <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-400 mb-1">Predicted Revenue Next Month</p>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            ₹{value.toLocaleString()}
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4 relative z-10">
         <div className="flex items-center gap-1 text-sm font-medium text-emerald-400">
          <TrendingUp className="w-4 h-4" />
          <span>Strong Growth</span>
        </div>
        <span className="text-xs font-medium bg-white dark:bg-gray-800 transition-colors duration-200 dark:bg-gray-800 px-2 py-1 rounded text-gray-600 dark:text-gray-300 dark:text-gray-300 border border-gray-200 dark:border-gray-700 dark:border-gray-700">94% Confidence</span>
      </div>
    </div>
  );
}
