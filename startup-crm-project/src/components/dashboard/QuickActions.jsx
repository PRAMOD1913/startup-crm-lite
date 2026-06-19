import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Users, Download } from 'lucide-react';
import { useLeads } from '../../context/LeadContext';

/**
 * Provides quick action buttons for common dashboard tasks.
 *
 * @returns {JSX.Element} The QuickActions component.
 */
export default function QuickActions() {
  const navigate = useNavigate();
  const { leads } = useLeads();

  const handleExportData = () => {
    if (!leads || leads.length === 0) {
      return;
    }

    const headers = ['Name', 'Company', 'Email', 'Phone', 'Stage', 'Value', 'Created Date'];
    const csvRows = [];
    csvRows.push(headers.join(','));

    leads.forEach(lead => {
      // Escape quotes and commas in CSV cells
      const escapeCsvCell = (val) => {
        if (val === null || val === undefined) return '""';
        const strVal = String(val);
        return `"${strVal.replace(/"/g, '""')}"`;
      };

      const row = [
        escapeCsvCell(lead.name),
        escapeCsvCell(lead.company),
        escapeCsvCell(lead.email),
        escapeCsvCell(lead.phone),
        escapeCsvCell(lead.status),
        escapeCsvCell(lead.value),
        escapeCsvCell(new Date(lead.createdAt).toLocaleDateString())
      ];
      csvRows.push(row.join(','));
    });

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `leads_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white dark:bg-gray-800 transition-colors duration-200 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Frequently used tools</p>
      </div>
      
      <div className="space-y-3">
        <button 
          onClick={() => navigate('/leads', { state: { openNewLeadModal: true } })}
          className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors cursor-pointer"
        >
          <UserPlus size={18} />
          <span>Add New Lead</span>
        </button>
        
        <button 
          onClick={() => navigate('/leads')}
          className="w-full flex items-center justify-center space-x-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 px-4 py-2.5 rounded-lg font-medium transition-colors cursor-pointer"
        >
          <Users size={18} />
          <span>View All Leads</span>
        </button>
        
        <button 
          onClick={handleExportData}
          className="w-full flex items-center justify-center space-x-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 px-4 py-2.5 rounded-lg font-medium transition-colors cursor-pointer"
        >
          <Download size={18} />
          <span>Export Data</span>
        </button>
      </div>
    </div>
  );
}
