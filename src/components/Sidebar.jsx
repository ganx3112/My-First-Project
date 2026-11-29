import React from 'react';
import {
  CheckSquare,
  LayoutGrid,
  Calendar,
  Clock,
  CheckCircle2,
  Star,
  Tag,
  Settings,
  X,
  Plus,
  Sparkles,
  TrendingUp
} from 'lucide-react';

export default function Sidebar({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  counts,
  categories,
  selectedCategory,
  onSelectCategory,
  onOpenSettings,
  onOpenAddModal
}) {
  const navItems = [
    {
      id: 'all',
      label: 'All Tasks',
      icon: LayoutGrid,
      count: counts.all,
      color: 'text-indigo-600 dark:text-indigo-400',
      activeBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 font-semibold'
    },
    {
      id: 'today',
      label: 'Today',
      icon: Calendar,
      count: counts.today,
      color: 'text-emerald-600 dark:text-emerald-400',
      activeBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 font-semibold'
    },
    {
      id: 'upcoming',
      label: 'Upcoming',
      icon: Clock,
      count: counts.upcoming,
      color: 'text-blue-600 dark:text-blue-400',
      activeBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300 font-semibold'
    },
    {
      id: 'important',
      label: 'Important',
      icon: Star,
      count: counts.important,
      color: 'text-amber-500 dark:text-amber-400',
      activeBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300 font-semibold'
    },
    {
      id: 'completed',
      label: 'Completed',
      icon: CheckCircle2,
      count: counts.completed,
      color: 'text-purple-600 dark:text-purple-400',
      activeBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300 font-semibold'
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:static top-0 left-0 bottom-0 z-40 w-72 bg-white dark:bg-[#111827] border-r border-slate-100 dark:border-slate-800/80 flex flex-col justify-between transition-transform duration-300 ease-in-out select-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Section */}
        <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
          {/* Logo & Header */}
          <div className="p-6 pb-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-soft shadow-indigo-500/25">
                <CheckSquare className="w-5 h-5 stroke-[2.4]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
                    TaskFlow
                  </span>
                  <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 rounded-md">
                    Pro
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 dark:text-slate-400 font-medium">
                  Stay organized & productive
                </p>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Add Button */}
          <div className="px-5 pt-5 pb-2">
            <button
              onClick={() => {
                onOpenAddModal();
                if (window.innerWidth < 1024) onClose();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-medium text-sm shadow-soft shadow-indigo-500/20 hover:shadow-glow-primary active:scale-[0.98] transition-all group"
            >
              <Plus className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
              <span>Add New Task</span>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="px-3 py-3">
            <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
              Tasks
            </div>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id && !selectedCategory;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectTab(item.id);
                      if (window.innerWidth < 1024) onClose();
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                      isActive
                        ? item.activeBg
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? item.color : 'text-slate-400 dark:text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold transition-colors ${
                        isActive
                          ? 'bg-white/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-soft-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Categories Section */}
          <div className="px-3 py-3 border-t border-slate-100 dark:border-slate-800/60">
            <div className="px-3 pb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
              <span>Categories</span>
              {selectedCategory && (
                <button
                  onClick={() => onSelectCategory(null)}
                  className="text-[10px] font-semibold text-indigo-500 hover:underline capitalize"
                >
                  Clear filter
                </button>
              )}
            </div>
            <div className="space-y-1">
              {categories.map((cat) => {
                const isCatActive = selectedCategory === cat.name;
                const catCount = counts.byCategory?.[cat.name] || 0;
                return (
                  <button
                    key={cat.id || cat.name}
                    onClick={() => {
                      onSelectCategory(isCatActive ? null : cat.name);
                      if (window.innerWidth < 1024) onClose();
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs transition-all ${
                      isCatActive
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="truncate">{cat.name}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 dark:text-slate-400 ml-2">
                      {catCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Section: Settings & User Profile */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800/60 space-y-3 bg-slate-50/50 dark:bg-slate-900/30">
          {/* Settings Button */}
          <button
            onClick={() => {
              onOpenSettings();
              if (window.innerWidth < 1024) onClose();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:shadow-soft-sm transition-all"
          >
            <Settings className="w-4 h-4 text-slate-400" />
            <span>Settings & Data</span>
          </button>

          {/* User Profile Section */}
          <div className="flex items-center gap-3 p-2 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 shadow-soft-sm">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                alt="Alex Morgan"
                className="w-9 h-9 rounded-xl object-cover ring-2 ring-indigo-500/20"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-slate-800 rounded-full" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                Alex Morgan
              </div>
              <div className="text-[10px] text-slate-400 dark:text-slate-400 truncate">
                alex@taskflow.dev
              </div>
            </div>
            <div className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-[10px] font-semibold text-slate-500 dark:text-slate-300">
              Free
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
