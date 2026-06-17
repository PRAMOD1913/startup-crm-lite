import React from 'react';
import { UserPlus, Users, Download } from 'lucide-react';

/**
 * Provides quick action buttons for common dashboard tasks.
 *
 * @returns {JSX.Element} The QuickActions component.
 */
export default function QuickActions() {
  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
        <p className="text-sm text-slate-500">Frequently used tools</p>
      </div>
      
      <div className="space-y-3">
        <button className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors cursor-pointer">
          <UserPlus size={18} />
          <span>Add New Lead</span>
        </button>
        
        <button className="w-full flex items-center justify-center space-x-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-4 py-2.5 rounded-lg font-medium transition-colors cursor-pointer">
          <Users size={18} />
          <span>View All Leads</span>
        </button>
        
        <button className="w-full flex items-center justify-center space-x-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-4 py-2.5 rounded-lg font-medium transition-colors cursor-pointer">
          <Download size={18} />
          <span>Export Data</span>
        </button>
      </div>
    </div>
  );
}
