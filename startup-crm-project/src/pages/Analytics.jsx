import React from 'react'; // Import React module
import { BarChart2, PieChart, Activity } from 'lucide-react'; // Import specific icons

// Define the Analytics page component
export default function Analytics() {
  // Return the JSX representing the Analytics UI
  return (
    // Outer wrapper with fade and slide animation
    <div className="p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header wrapper */}
      <div className="mb-8">
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Analytics & Reports</h1>
        {/* Page Subtitle */}
        <p className="text-slate-400">Deep dive into your CRM data and metrics.</p>
      </div>

      {/* Grid for multiple chart containers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Chart container 1 */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-lg h-80 flex flex-col items-center justify-center relative overflow-hidden group">
          {/* Decorative background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full"></div>
          {/* Icon representing the chart type */}
          <BarChart2 className="w-12 h-12 text-purple-400 mb-4 opacity-50 group-hover:opacity-100 transition-opacity z-10" />
          {/* Placeholder text */}
          <p className="text-slate-400 font-medium z-10">Conversion Rates Over Time</p>
        </div>

        {/* Chart container 2 */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-lg h-80 flex flex-col items-center justify-center relative overflow-hidden group">
          {/* Decorative background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-cyan-500/20 blur-3xl rounded-full"></div>
          {/* Icon representing pie chart */}
          <PieChart className="w-12 h-12 text-cyan-400 mb-4 opacity-50 group-hover:opacity-100 transition-opacity z-10" />
          {/* Placeholder text */}
          <p className="text-slate-400 font-medium z-10">Lead Source Distribution</p>
        </div>
      </div>

      {/* Full width container for another metric */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-lg flex items-center justify-center py-12">
        {/* Flex container for content */}
        <div className="flex items-center gap-3 text-slate-500">
          {/* Activity icon */}
          <Activity className="w-6 h-6" />
          {/* Descriptive text */}
          <span className="text-lg">Detailed activity logs are being generated...</span>
        </div>
      </div>
    </div>
  );
}
