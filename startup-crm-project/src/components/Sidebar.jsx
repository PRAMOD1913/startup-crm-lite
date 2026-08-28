import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart2, Sun, Moon, Menu, X, Settings, User as UserIcon, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './common/NotificationBell';
import LogoutConfirmModal from './common/LogoutConfirmModal';

export default function Sidebar() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, isLoading, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLogoutClick = () => {
    setIsProfileDropdownOpen(false);
    setIsMobileMenuOpen(false);
    setIsLogoutModalOpen(true);
  };

  const handleLogoutConfirm = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const getInitials = (name) => {
    if (!name) return 'US';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <>
      {/* Mobile Top Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg flex-shrink-0">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
            Startup CRM
          </span>
        </div>
        <div className="flex items-center gap-1">
          <NotificationBell align="right" />
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 -mr-2 text-slate-600 dark:text-slate-300 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-out Menu (for secondary items) */}
      <div className={`md:hidden fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMobileMenuOpen(false)} />
      <div className={`md:hidden fixed top-16 right-0 w-64 bg-white dark:bg-slate-900 h-[calc(100vh-4rem)] shadow-2xl z-40 transform transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-4 flex flex-col gap-4">
          <button 
            onClick={toggleTheme}
            className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 w-full min-h-[44px] cursor-pointer"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          
          <div className="flex flex-col gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl mt-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-sm font-bold text-slate-600 dark:text-slate-300">
                {isLoading ? '...' : getInitials(user?.name)}
              </div>
              <div className="flex flex-col flex-1 overflow-hidden">
                <span className="text-sm font-medium text-slate-900 dark:text-slate-200 truncate">{isLoading ? 'Loading...' : user?.name || 'User'}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">{isLoading ? '' : user?.email || ''}</span>
              </div>
            </div>
            {user && (
              <button onClick={handleLogoutClick} className="text-xs text-red-500 hover:text-red-600 dark:text-red-400 font-medium text-left mt-1">Logout</button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 z-40 flex items-center justify-around pb-safe">
        <NavLink to="/" className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full min-h-[44px] transition-colors ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}`}>
          <LayoutDashboard className="w-6 h-6" />
        </NavLink>
        <NavLink to="/leads" className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full min-h-[44px] transition-colors ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}`}>
          <Users className="w-6 h-6" />
        </NavLink>
        <NavLink to="/analytics" className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full min-h-[44px] transition-colors ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}`}>
          <BarChart2 className="w-6 h-6" />
        </NavLink>
      </nav>

      {/* Tablet & Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-r border-slate-200 dark:border-slate-700/50 shadow-xl z-50 flex-col transition-all duration-300 md:w-20 lg:w-64">
        <div className="flex items-center justify-center lg:justify-start gap-3 lg:px-6 h-20 border-b border-slate-200 dark:border-slate-700/50">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
            <LayoutDashboard className="w-6 h-6 text-white" />
          </div>
          <span className="hidden lg:block text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 whitespace-nowrap">
            Startup CRM
          </span>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center lg:justify-start justify-center gap-3 px-3 lg:px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 min-h-[44px] ${
                isActive
                  ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 lg:shadow-[inset_4px_0_0_0_rgba(59,130,246,0.8)]'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`
            }
          >
            <LayoutDashboard className="w-5 h-5 flex-shrink-0" />
            <span className="hidden lg:block">Dashboard</span>
          </NavLink>

          <NavLink
            to="/leads"
            className={({ isActive }) =>
              `flex items-center lg:justify-start justify-center gap-3 px-3 lg:px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 min-h-[44px] ${
                isActive
                  ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 lg:shadow-[inset_4px_0_0_0_rgba(59,130,246,0.8)]'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`
            }
          >
            <Users className="w-5 h-5 flex-shrink-0" />
            <span className="hidden lg:block">Leads</span>
          </NavLink>

          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              `flex items-center lg:justify-start justify-center gap-3 px-3 lg:px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 min-h-[44px] ${
                isActive
                  ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 lg:shadow-[inset_4px_0_0_0_rgba(59,130,246,0.8)]'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`
            }
          >
            <BarChart2 className="w-5 h-5 flex-shrink-0" />
            <span className="hidden lg:block">Analytics</span>
          </NavLink>
        </div>
        
        <div className="p-4 border-t border-slate-200 dark:border-slate-700/50 flex flex-col gap-2">
          <div className="flex lg:justify-start justify-center w-full">
            <NotificationBell align="left" />
          </div>
          <button 
            onClick={toggleTheme}
            className="flex items-center lg:justify-start justify-center gap-3 px-3 lg:px-4 py-3 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors w-full cursor-pointer min-h-[44px]"
            title="Toggle Theme"
          >
            {isDarkMode ? <Sun className="w-5 h-5 flex-shrink-0" /> : <Moon className="w-5 h-5 flex-shrink-0" />}
            <span className="hidden lg:block">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          <div className="relative" ref={dropdownRef}>
            <div 
              className={`flex items-center lg:justify-start justify-center gap-3 lg:px-2 py-2 mt-1 rounded-xl cursor-pointer transition-colors ${isProfileDropdownOpen ? 'bg-slate-100 dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
              onClick={() => user && setIsProfileDropdownOpen(!isProfileDropdownOpen)}
            >
              <div className="w-10 h-10 lg:w-8 lg:h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300 flex-shrink-0">
                {isLoading ? '...' : getInitials(user?.name)}
              </div>
              <div className="hidden lg:flex flex-col overflow-hidden">
                <span className="text-sm font-medium text-slate-900 dark:text-slate-200 truncate">{isLoading ? 'Loading...' : user?.name || 'User'}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">{isLoading ? '' : user?.email || ''}</span>
              </div>
            </div>

            {/* Profile Dropdown */}
            {isProfileDropdownOpen && user && (
              <div className="absolute bottom-full left-0 mb-2 w-full lg:w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden transform transition-all origin-bottom-left z-50">
                <div className="p-1">
                  <NavLink 
                    to="/profile"
                    onClick={() => setIsProfileDropdownOpen(false)}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                  >
                    <UserIcon className="w-4 h-4" />
                    <span>My Profile</span>
                  </NavLink>
                  <div className="h-px bg-slate-200 dark:bg-slate-700 my-1 mx-2" />
                  <button 
                    onClick={handleLogoutClick}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>
      
      <LogoutConfirmModal 
        isOpen={isLogoutModalOpen} 
        onConfirm={handleLogoutConfirm} 
        onCancel={() => setIsLogoutModalOpen(false)} 
      />
    </>
  );
}
