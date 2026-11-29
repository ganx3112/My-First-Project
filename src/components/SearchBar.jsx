import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  onClear,
  resultsCount,
  totalTasks,
  placeholder = "Search tasks by title, description, or tags..."
}) {
  return (
    <div className="relative flex items-center w-full">
      <div className="absolute left-3.5 flex items-center pointer-events-none text-slate-400">
        <Search className="w-4 h-4" />
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-24 py-2.5 text-xs sm:text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-soft-sm transition-all"
      />

      <div className="absolute right-3 flex items-center gap-2">
        {value ? (
          <>
            <span className="text-[11px] font-medium text-slate-400 dark:text-slate-400 hidden sm:inline">
              {resultsCount} {resultsCount === 1 ? 'result' : 'results'}
            </span>
            <button
              onClick={onClear}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <span className="hidden sm:inline-flex items-center text-[10px] font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200/60 dark:border-slate-700/60">
            Ctrl + K
          </span>
        )}
      </div>
    </div>
  );
}
