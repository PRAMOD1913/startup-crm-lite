import React from 'react';
import { Mail, Phone, Edit2, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * Card view of a single lead, primarily for mobile display.
 * 
 * @param {Object} props
 * @param {Object} props.lead - The lead object.
 * @param {Function} props.onEdit - Edit handler.
 * @param {Function} props.onDelete - Delete handler.
 * @returns {JSX.Element}
 */
export default function LeadCard({ lead, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-slate-900">{lead.name}</h3>
          <p className="text-sm text-slate-500">{lead.company}</p>
        </div>
        <StatusBadge status={lead.status} />
      </div>
      
      <div className="space-y-2 text-sm text-slate-600">
        <div className="flex items-center space-x-2">
          <Mail size={16} className="text-slate-400" />
          <span className="truncate">{lead.email}</span>
        </div>
        {lead.phone && (
          <div className="flex items-center space-x-2">
            <Phone size={16} className="text-slate-400" />
            <span>{lead.phone}</span>
          </div>
        )}
      </div>
      
      <div className="pt-4 mt-auto border-t border-slate-100 flex justify-end space-x-2">
        <button 
          onClick={() => onEdit(lead)}
          className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
          aria-label="Edit lead"
        >
          <Edit2 size={18} />
        </button>
        <button 
          onClick={() => onDelete(lead.id)}
          className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
          aria-label="Delete lead"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
