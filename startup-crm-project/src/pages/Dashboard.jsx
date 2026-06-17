import React from 'react';
import { Users, DollarSign, Activity, TrendingUp, Award } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import PipelineOverview from '../components/dashboard/PipelineOverview';
import RecentLeads from '../components/dashboard/RecentLeads';
import QuickActions from '../components/dashboard/QuickActions';

/**
 * The main Dashboard page component.
 * Assembles all dashboard widgets and provides sample data.
 *
 * @returns {JSX.Element} The Dashboard page.
 */
export default function Dashboard() {
  // Sample data for Phase 8 integration preparation
  const sampleLeads = [
    { id: '1', name: 'Ramesh💻', company: 'TechCorp', status: 'new', dateAdded: '2023-10-25T10:00:00Z' },
    { id: '2', name: 'Suresh', company: 'Global Industries', status: 'contacted', dateAdded: '2023-10-24T14:30:00Z' },
    { id: '3', name: 'Mahesh', company: 'Startup Inc', status: 'proposal', dateAdded: '2023-10-22T09:15:00Z' },
    { id: '4', name: 'Mallesh', company: 'Amazonia', status: 'won', dateAdded: '2023-10-20T16:45:00Z' },
    { id: '5', name: 'Mukesh', company: 'Wright Co', status: 'qualified', dateAdded: '2023-10-26T11:20:00Z' },
    { id: '6', name: 'Kamesh', company: 'Shameless LLC', status: 'new', dateAdded: '2023-10-26T08:00:00Z' },
    { id: '7', name: 'Kamalesh', company: 'Mad Max Corp', status: 'lost', dateAdded: '2023-10-15T13:00:00Z' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-slate-500 mt-1">Welcome back! Here's what's happening today.</p>
          </div>
        </div>

        {/* Stats Grid - Responsive wrap */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6">
          <StatsCard 
            title="Total Leads" 
            value="1,284" 
            icon={<Users size={24} />} 
            change={12.5} 
            color="primary" 
          />
          <StatsCard 
            title="Revenue Pipeline" 
            value="$45,231" 
            icon={<DollarSign size={24} />} 
            change={8.2} 
            color="success" 
          />
          <StatsCard 
            title="Conversion Rate" 
            value="18.4%" 
            icon={<Activity size={24} />} 
            change={-2.4} 
            color="warning" 
          />
          <StatsCard 
            title="Active Proposals" 
            value="42" 
            icon={<TrendingUp size={24} />} 
            change={15.3} 
            color="primary" 
          />
          <StatsCard 
            title="Win Percentage" 
            value="24.8%" 
            icon={<Award size={24} />} 
            change={5.2} 
            color="success" 
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column (spans 2 on desktop) */}
          <div className="lg:col-span-2 space-y-6">
            <PipelineOverview leads={sampleLeads} />
            <RecentLeads leads={sampleLeads} />
          </div>
          
          {/* Right Column (spans 1 on desktop) */}
          <div className="space-y-6">
            <QuickActions />
            
            {/* Optional extra widget space filler */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">System Status</h3>
              <div className="flex items-center space-x-3 text-sm">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-slate-600 font-medium">All systems operational</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
