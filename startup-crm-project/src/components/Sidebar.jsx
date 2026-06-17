import React from 'react'; // Import React for component creation
import { NavLink } from 'react-router-dom'; // Import NavLink for routing with active state support
import { LayoutDashboard, Users, BarChart2 } from 'lucide-react'; // Import icons from lucide-react

// Define the Sidebar component
export default function Sidebar() {
  // Return the JSX for the sidebar navigation
  return (
    // Side navigation container with Tailwind CSS for styling (fixed left, full height, glassmorphism)
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900/80 backdrop-blur-md border-r border-slate-700/50 shadow-xl z-50 flex flex-col">
      {/* Top section containing the logo/brand */}
      <div className="flex items-center gap-3 px-6 h-20 border-b border-slate-700/50">
        {/* Logo icon */}
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
          {/* Internal icon for logo */}
          <LayoutDashboard className="w-6 h-6 text-white" />
        </div>
        {/* Brand name */}
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
          Startup CRM
        </span>
      </div>

      {/* Main navigation links container, scrollable if items overflow */}
      <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2">
        {/* NavLink for the Dashboard route */}
        <NavLink
          to="/"
          // ClassName is a function in NavLink to apply conditional styling based on 'isActive'
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              // If active, apply highlighted styles; otherwise apply default styles with hover effects
              isActive
                ? 'bg-blue-500/10 text-blue-400 shadow-[inset_4px_0_0_0_rgba(59,130,246,0.8)]'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white hover:translate-x-1'
            }`
          }
        >
          {/* Dashboard Icon */}
          <LayoutDashboard className="w-5 h-5" />
          {/* Text label */}
          <span>Dashboard</span>
        </NavLink>

        {/* NavLink for the Leads route */}
        <NavLink
          to="/leads"
          // Dynamic styling based on whether the route is active
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              // Apply active or inactive styling
              isActive
                ? 'bg-blue-500/10 text-blue-400 shadow-[inset_4px_0_0_0_rgba(59,130,246,0.8)]'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white hover:translate-x-1'
            }`
          }
        >
          {/* Leads Icon */}
          <Users className="w-5 h-5" />
          {/* Text label */}
          <span>Leads</span>
        </NavLink>

        {/* NavLink for the Analytics route */}
        <NavLink
          to="/analytics"
          // Function to handle active styling
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              // Active vs Inactive state
              isActive
                ? 'bg-blue-500/10 text-blue-400 shadow-[inset_4px_0_0_0_rgba(59,130,246,0.8)]'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white hover:translate-x-1'
            }`
          }
        >
          {/* Analytics Icon */}
          <BarChart2 className="w-5 h-5" />
          {/* Text label */}
          <span>Analytics</span>
        </NavLink>
      </div>
      
      {/* Optional bottom section (e.g., user profile or settings could go here) */}
      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
            US
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-slate-200">User</span>
            <span className="text-xs text-slate-400">user@startup.com</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
