import React from 'react';
import { Zap, TrendingUp } from 'lucide-react';

export default function SalesVelocityCard({ value }) {
  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all text-white relative overflow-hidden group h-full flex flex-col justify-between">
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white dark:bg-gray-800 transition-colors duration-200 opacity-10 group-hover:scale-110 transition-transform duration-500"></div>
      
      <div>
        <div className="flex items-center justify-between mb-4 relative z-10">
          <h3 className="text-indigo-100 text-sm font-medium">Sales Velocity</h3>
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-sm">
            <Zap className="w-5 h-5 text-gray-900 dark:text-white" />
          </div>
        </div>
        
        <div className="mb-2 relative z-10">
          <div className="text-3xl font-bold">
            ₹{value.toLocaleString()}<span className="text-lg font-normal text-indigo-200">/day</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-1 text-sm font-medium text-emerald-300 relative z-10 mt-4">
        <TrendingUp className="w-4 h-4" />
        <span>+12.5% vs last period</span>
      </div>
    </div>
  );
}
