import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  Sun,
  Moon,
  Plus,
  Bell,
  Search,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  X
} from 'lucide-react';

export default function Header({
  session,
  isDarkMode,
  onToggleTheme,
  onOpenMobileMenu,
  onOpenAddModal,
  searchQuery,
  onSearchChange,
  tasks = []
}) {
  const [greeting, setGreeting] = useState('Good Morning');
  const [formattedDate, setFormattedDate] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  // Compute greeting and current date
  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();

    if (hour >= 5 && hour < 12) {
      setGreeting('Good Morning');
    } else if (hour >= 12 && hour < 18) {
      setGreeting('Good Afternoon');
    } else {
      setGreeting('Good Evening');
    }

    const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
    setFormattedDate(now.toLocaleDateString(undefined, options));
  }, []);

  // Compute notification items based on tasks
  const todayStr = new Date().toISOString().split('T')[0];
  const overdueTasks = tasks.filter(t => !t.completed && t.dueDate && t.dueDate < todayStr);
  const dueTodayTasks = tasks.filter(t => !t.completed && t.dueDate === todayStr);
  const totalAlerts = overdueTasks.length + dueTodayTasks.length;

  // Close notifications on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-[#111827]/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/80 px-4 sm:px-6 py-3.5 transition-colors">
      <div className="flex items-center justify-between gap-4">
        {/* Left Side: Mobile Menu Button & Greeting */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Open sidebar menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                <span>{greeting}!</span>
                <span className="hidden sm:inline text-amber-500 animate-pulse-subtle">✨</span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-400 hidden sm:block">
              {formattedDate}
            </p>
          </div>
        </div>

        {/* Center: Search Bar (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search tasks, descriptions, categories..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 placeholder-slate-400 border border-slate-200/80 dark:border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 sm:p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-800 transition-all"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme mode"
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 rotate-0 transition-transform hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600 rotate-0 transition-transform hover:-rotate-12" />
            )}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 sm:p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-800 transition-all"
              aria-label="View notifications"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              {totalAlerts > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-soft-sm animate-pulse">
                  {totalAlerts}
                </span>
              )}
            </button>

            {/* Notifications Menu */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-soft-lg p-4 z-50 animate-scale-up">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      Notifications
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {totalAlerts} urgent {totalAlerts === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div className="py-2 max-h-72 overflow-y-auto space-y-2">
                  {overdueTasks.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-rose-500 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Overdue Tasks</span>
                      </div>
                      {overdueTasks.slice(0, 3).map((task) => (
                        <div
                          key={task.id}
                          className="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/40 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2"
                        >
                          <Clock className="w-3.5 h-3.5 text-rose-500 mt-0.5 flex-shrink-0" />
                          <div className="flex-1 truncate">
                            <span className="font-semibold block truncate">{task.title}</span>
                            <span className="text-[11px] text-rose-600 dark:text-rose-400">
                              Due {task.dueDate}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {dueTodayTasks.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Due Today</span>
                      </div>
                      {dueTodayTasks.slice(0, 3).map((task) => (
                        <div
                          key={task.id}
                          className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                          <div className="flex-1 truncate">
                            <span className="font-semibold block truncate">{task.title}</span>
                            <span className="text-[11px] text-amber-600 dark:text-amber-400">
                              Priority: {task.priority}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {totalAlerts === 0 && (
                    <div className="py-6 text-center">
                      <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2 opacity-80" />
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        You're all caught up!
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        No pending overdue or urgent tasks.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Add New Task Button */}
          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold text-xs sm:text-sm shadow-soft shadow-indigo-500/25 hover:shadow-glow-primary active:scale-[0.98] transition-all"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span className="hidden sm:inline">Add New Task</span>
            <span className="sm:hidden">New</span>
          </button>

          {/* Profile Avatar */}
          <div className="relative pl-1">
            <img
              src={
                session?.user?.user_metadata?.avatar_url ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
              }
              alt={session?.user?.user_metadata?.full_name || 'User'}
              title={session?.user?.user_metadata?.full_name || 'Online'}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-cover ring-2 ring-indigo-500/30 cursor-pointer hover:ring-indigo-500 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Mobile Search Bar (Only shown on small screens) */}
      <div className="md:hidden mt-3">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
