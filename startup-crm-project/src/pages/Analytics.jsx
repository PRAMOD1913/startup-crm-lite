import React, { useState, useMemo, useEffect } from 'react';
import { useLeads } from '../context/LeadContext';
import {
  filterLeadsByDateRange,
  getStatusDistribution,
  getMonthlyLeads,
  getConversionByMonth,
  getRevenueByMonth,
  getPipelineValue,
  getWonRevenue,
  getAverageSalesCycle,
  getLostRate,
  getLeadSourceStats,
  getFunnelData,
  getSalesVelocity,
  getForecastRevenue,
  getTopPerformers,
  getActivityHeatmapData
} from '../utils/analyticsHelpers';

import AnalyticsFilters from '../components/analytics/AnalyticsFilters';
import StatsCards from '../components/analytics/StatsCards';
import PieChartCard from '../components/analytics/PieChartCard';
import FunnelChartCard from '../components/analytics/FunnelChartCard';
import BarChartCard from '../components/analytics/BarChartCard';
import LineChartCard from '../components/analytics/LineChartCard';
import RevenueChartCard from '../components/analytics/RevenueChartCard';
import LeadSourceChart from '../components/analytics/LeadSourceChart';
import SalesVelocityCard from '../components/analytics/SalesVelocityCard';
import ForecastCard from '../components/analytics/ForecastCard';
import ActivityHeatmap from '../components/analytics/ActivityHeatmap';
import TopPerformersCard from '../components/analytics/TopPerformersCard';
import EmptyAnalyticsState from '../components/analytics/EmptyAnalyticsState';
import LoadingSkeleton from '../components/analytics/LoadingSkeleton';

export default function Analytics() {
  const { leads } = useLeads();
  const [dateFilter, setDateFilter] = useState('Last 90 Days');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state for smooth entry animation
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredLeads = useMemo(() => filterLeadsByDateRange(leads, dateFilter), [leads, dateFilter]);

  // Calculations
  const pipelineValue = useMemo(() => getPipelineValue(filteredLeads), [filteredLeads]);
  const wonRevenue = useMemo(() => getWonRevenue(filteredLeads), [filteredLeads]);
  const avgSalesCycle = useMemo(() => getAverageSalesCycle(filteredLeads), [filteredLeads]);
  const lostRate = useMemo(() => getLostRate(filteredLeads), [filteredLeads]);
  const conversionRate = useMemo(() => {
    if (filteredLeads.length === 0) return 0;
    return Math.round((filteredLeads.filter(l => l.status === 'Won').length / filteredLeads.length) * 100);
  }, [filteredLeads]);

  // Chart Data
  const statusDistribution = useMemo(() => getStatusDistribution(filteredLeads), [filteredLeads]);
  const funnelData = useMemo(() => getFunnelData(filteredLeads), [filteredLeads]);
  const monthlyLeads = useMemo(() => getMonthlyLeads(filteredLeads), [filteredLeads]);
  const conversionTrend = useMemo(() => getConversionByMonth(filteredLeads), [filteredLeads]);
  const revenueTrend = useMemo(() => getRevenueByMonth(filteredLeads), [filteredLeads]);
  const leadSourceStats = useMemo(() => getLeadSourceStats(filteredLeads), [filteredLeads]);
  const heatmapData = useMemo(() => getActivityHeatmapData(filteredLeads), [filteredLeads]);
  const topPerformers = useMemo(() => getTopPerformers(filteredLeads), [filteredLeads]);
  
  const salesVelocity = useMemo(() => getSalesVelocity(filteredLeads), [filteredLeads]);
  const forecastRevenue = useMemo(() => getForecastRevenue(filteredLeads), [filteredLeads]);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (!leads || leads.length === 0) {
    return <EmptyAnalyticsState />;
  }

  return (
    <div className="p-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1600px] mx-auto">
      <AnalyticsFilters dateFilter={dateFilter} setDateFilter={setDateFilter} />
      
      <StatsCards 
        leads={filteredLeads}
        wonRevenue={wonRevenue}
        pipelineValue={pipelineValue}
        avgSalesCycle={avgSalesCycle}
        lostRate={lostRate}
        conversionRate={conversionRate}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <PieChartCard data={statusDistribution} total={filteredLeads.length} />
        <FunnelChartCard data={funnelData} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <BarChartCard data={monthlyLeads} />
        <LineChartCard data={conversionTrend} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <RevenueChartCard data={revenueTrend} />
        <LeadSourceChart data={leadSourceStats} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="h-full">
          <ActivityHeatmap data={heatmapData} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
          <div className="flex flex-col gap-6">
            <SalesVelocityCard value={salesVelocity} />
            <ForecastCard value={forecastRevenue} />
          </div>
          <TopPerformersCard data={topPerformers} />
        </div>
      </div>
    </div>
  );
}
