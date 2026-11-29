import React from 'react';
import TaskCard from './TaskCard';
import {
  Inbox,
  Search,
  CalendarCheck2,
  Sparkles,
  PlusCircle,
  CheckCircle2
} from 'lucide-react';

export default function TaskList({
  tasks,
  viewMode,
  onToggleComplete,
  onToggleImportant,
  onEdit,
  onDelete,
  onOpenAddModal,
  searchQuery,
  activeTab,
  selectedCategory
}) {
  // Empty State Rendering
  if (tasks.length === 0) {
    return (
      <div className="py-16 sm:py-20 px-4 text-center rounded-2xl bg-white/60 dark:bg-slate-900/40 border border-dashed border-slate-200 dark:border-slate-800 animate-fade-in">
        <div className="max-w-md mx-auto flex flex-col items-center">
          {searchQuery ? (
            <>
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-500 flex items-center justify-center mb-4">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
                No matching tasks found
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-xs">
                We couldn't find any tasks matching "{searchQuery}". Try searching with different keywords.
              </p>
            </>
          ) : activeTab === 'completed' ? (
            <>
              <div className="w-14 h-14 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-500 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
                No completed tasks yet
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-xs">
                Check off items on your list to see them here and celebrate your achievements!
              </p>
            </>
          ) : activeTab === 'today' ? (
            <>
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-500 flex items-center justify-center mb-4">
                <CalendarCheck2 className="w-7 h-7" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
                All clear for today!
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-xs">
                No tasks scheduled for today. Enjoy your productive flow or schedule a new task.
              </p>
              <button
                onClick={onOpenAddModal}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-soft shadow-indigo-500/25 active:scale-95 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Task for Today</span>
              </button>
            </>
          ) : (
            <>
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-500 flex items-center justify-center mb-4">
                <Inbox className="w-7 h-7" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
                No tasks in this view
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-xs">
                {selectedCategory
                  ? `There are currently no tasks filed under "${selectedCategory}".`
                  : 'Start capturing your ideas and organizing your day with TaskFlow.'}
              </p>
              <button
                onClick={onOpenAddModal}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs sm:text-sm font-semibold shadow-soft shadow-indigo-500/25 active:scale-95 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Create Your First Task</span>
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // Active Task List Layout
  return (
    <div
      className={
        viewMode === 'grid'
          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5'
          : 'space-y-3'
      }
    >
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          viewMode={viewMode}
          onToggleComplete={onToggleComplete}
          onToggleImportant={onToggleImportant}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
