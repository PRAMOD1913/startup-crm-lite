import React, { useState, useEffect } from 'react';
import { Users, DollarSign, Activity, TrendingUp, Award, Loader2 } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import { useLeads } from '../context/LeadContext';
import PipelineOverview from '../components/dashboard/PipelineOverview';
import RecentLeads from '../components/dashboard/RecentLeads';
import QuickActions from '../components/dashboard/QuickActions';
import leadService from '../services/leadService';

export default function Dashboard() {
  const { leads } = useLeads();
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const res = await leadService.getLeadStats();
        if (res.success) {
          setStats(res.data);
        }
      } catch (error) {
        console.error('Failed to load dashboard stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [leads]); // Re-fetch when leads change (e.g. after add/edit/delete)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 lg:p-8 font-sans text-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back! Here's what's happening today.</p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <>
            {/* Stats Grid - Responsive wrap */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              <StatsCard 
                title="Total Leads" 
                value={stats?.totalLeads || 0} 
                icon={<Users size={24} />} 
                change={stats?.growthRate || 0} 
                color="primary" 
              />
              <StatsCard 
                title="Revenue Pipeline" 
                value="N/A" 
                icon={<DollarSign size={24} />} 
                change={0} 
                color="success" 
                tooltip="Revenue calculation not configured"
              />
              <StatsCard 
                title="Conversion Rate" 
                value={`${stats?.conversionRate || 0}%`} 
                icon={<Activity size={24} />} 
                change={0} 
                color="warning" 
              />
              <StatsCard 
                title="Active Proposals" 
                value={stats?.statusBreakdown?.['Proposal Sent'] || 0} 
                icon={<TrendingUp size={24} />} 
                change={0} 
                color="primary" 
              />
              <StatsCard 
                title="Win Percentage" 
                value={`${stats?.conversionRate || 0}%`} 
                icon={<Award size={24} />} 
                change={0} 
                color="success" 
              />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Left Column */}
              <div className="space-y-6">
                <PipelineOverview leads={leads} />
                <RecentLeads leads={leads} />
              </div>
              
              {/* Right Column */}
              <div className="space-y-6">
                <QuickActions />
                
                <div className="bg-white dark:bg-gray-800 transition-colors duration-200 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Status</h3>
                  <div className="flex items-center space-x-3 text-sm">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    <span className="text-gray-600 dark:text-gray-300 font-medium">All systems operational</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
