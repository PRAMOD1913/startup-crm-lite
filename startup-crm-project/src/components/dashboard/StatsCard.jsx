import React from 'react';

/**
 * A card component that displays a single statistic with an icon and change indicator.
 * 
 * @param {Object} props
 * @param {string} props.title - The title of the statistic.
 * @param {string|number} props.value - The main value to display.
 * @param {React.ReactNode} props.icon - The Lucide icon component to display.
 * @param {number} props.change - The percentage change vs last month.
 * @param {'primary'|'success'|'warning'|'danger'} props.color - The theme color.
 * @returns {JSX.Element} The StatsCard component.
 */
export default function StatsCard({ title, value, icon, change, color = 'primary' }) {
  const isPositive = change >= 0;
  
  const colorStyles = {
    primary: 'bg-blue-50 text-blue-600',
    success: 'bg-green-50 text-green-600',
    warning: 'bg-amber-50 text-amber-600',
    danger: 'bg-red-50 text-red-600',
  };

  const iconClass = colorStyles[color] || colorStyles.primary;
  
  return (
    <div className="bg-white dark:bg-gray-800 transition-colors duration-200 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate mr-2">{title}</h3>
        <div className={`p-2 rounded-lg flex-shrink-0 ${iconClass}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-baseline justify-between flex-wrap gap-2">
        <div className="text-3xl font-bold text-gray-900 dark:text-white truncate max-w-full">{value}</div>
        <div className={`flex items-center text-sm font-medium whitespace-nowrap ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? '+' : ''}{change}%
        </div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">vs last month</p>
    </div>
  );
}
