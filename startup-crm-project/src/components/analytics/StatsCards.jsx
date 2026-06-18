import React from 'react';
import { Users, TrendingUp, DollarSign, Briefcase, Clock, Activity } from 'lucide-react';

export default function StatsCards({ leads, wonRevenue, pipelineValue, avgSalesCycle, lostRate, conversionRate }) {
  const cards = [
    { title: 'Total Leads', value: leads.length, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Conversion Rate', value: `${conversionRate}%`, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10', trend: true },
    { title: 'Pipeline Value', value: `₹${pipelineValue.toLocaleString()}`, icon: Briefcase, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { title: 'Won Revenue', value: `₹${wonRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-500', bg: 'bg-green-500/10' },
    { title: 'Avg Sales Cycle', value: `${avgSalesCycle} Days`, icon: Clock, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { title: 'Lost Rate', value: `${lostRate}%`, icon: Activity, color: 'text-red-500', bg: 'bg-red-500/10' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
      {cards.map((card, i) => (
        <div key={i} className="bg-white dark:bg-gray-800 transition-colors duration-200 dark:bg-gray-800/50 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 dark:border-gray-700/50 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-500 dark:text-gray-400 dark:text-gray-400 text-sm font-medium">{card.title}</h3>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${card.bg} ${card.color}`}>
              <card.icon className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {card.value}
            </div>
            {card.trend && (
               <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">+4.2%</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
