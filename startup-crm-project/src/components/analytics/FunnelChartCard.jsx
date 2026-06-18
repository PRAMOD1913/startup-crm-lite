import React from 'react';
import { ResponsiveContainer, FunnelChart, Funnel, LabelList, Tooltip, Cell } from 'recharts';
import { STATUS_COLORS } from '../../constants/analyticsColors';

export default function FunnelChartCard({ data }) {
  return (
    <div className="bg-white dark:bg-gray-800 transition-colors duration-200 dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 dark:border-gray-700/50 shadow-sm hover:shadow-md transition-all p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Sales Funnel</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <FunnelChart>
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: 'none', color: '#fff', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ color: '#fff' }}
              formatter={(value, name, props) => [`${value} Leads`, props.payload.stage]}
            />
            <Funnel
              dataKey="count"
              data={data}
              isAnimationActive
            >
              <LabelList position="right" fill="#94a3b8" stroke="none" dataKey="stage" />
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.stage] || '#94A3B8'} />
              ))}
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
