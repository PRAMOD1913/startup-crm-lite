import React from 'react';
import { BarChart3, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function EmptyAnalyticsState() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white dark:bg-gray-800 transition-colors duration-200 dark:bg-gray-800/20 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-700 dark:border-gray-700/50 p-8 text-center animate-in fade-in zoom-in duration-500">
      <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mb-6">
        <BarChart3 className="w-10 h-10 text-blue-500" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No analytics available yet</h2>
      <p className="text-gray-500 dark:text-gray-400 dark:text-gray-400 max-w-md mb-8">Add your first lead to start tracking business performance, conversion rates, and revenue forecasts.</p>
      <button 
        onClick={() => navigate('/leads')}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add Lead
      </button>
    </div>
  );
}
