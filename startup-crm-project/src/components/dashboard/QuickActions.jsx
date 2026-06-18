import React from 'react';
import { UserPlus, Users, Download } from 'lucide-react';

/**
 * Provides quick action buttons for common dashboard tasks.
 *
 * @returns {JSX.Element} The QuickActions component.
 */
export default function QuickActions() {
  return (
    <div className="bg-white dark:bg-gray-800 transition-colors duration-200 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Frequently used tools</p>
      </div>
      
      <div className="space-y-3">
        <button className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors cursor-pointer">
          <UserPlus size={18} />
          <span>Add New Lead</span>
        </button>
        
        <button className="w-full flex items-center justify-center space-x-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 px-4 py-2.5 rounded-lg font-medium transition-colors cursor-pointer">
          <Users size={18} />
          <span>View All Leads</span>
        </button>
        
        <button className="w-full flex items-center justify-center space-x-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 px-4 py-2.5 rounded-lg font-medium transition-colors cursor-pointer">
          <Download size={18} />
          <span>Export Data</span>
        </button>
      </div>
    </div>
  );
}
