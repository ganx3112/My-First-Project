import React from 'react';
import {
  Calendar,
  Clock,
  Star,
  Pencil,
  Trash2,
  Check,
  AlertCircle,
  Tag
} from 'lucide-react';

export default function TaskCard({
  task,
  onToggleComplete,
  onToggleImportant,
  onEdit,
  onDelete,
  viewMode = 'grid'
}) {
  const { id, title, description, dueDate, priority, category, completed, important } = task;

  // Format Due Date with relative helpers
  const getDueStatus = (dateStr) => {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [year, month, day] = dateStr.split('-').map(Number);
    const due = new Date(year, month - 1, day);
    due.setHours(0, 0, 0, 0);

    const diffDays = Math.round((due - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return {
        label: `Overdue by ${Math.abs(diffDays)}d`,
        badgeClass: 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400 border border-rose-200/60 dark:border-rose-900/50 font-bold',
        isOverdue: true
      };
    } else if (diffDays === 0) {
      return {
        label: 'Due Today',
        badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/60 font-bold',
        isToday: true
      };
    } else if (diffDays === 1) {
      return {
        label: 'Tomorrow',
        badgeClass: 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/50',
        isUpcoming: true
      };
    } else {
      return {
        label: dateStr,
        badgeClass: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
        isUpcoming: true
      };
    }
  };

  const dueStatus = getDueStatus(dueDate);

  // Priority badge styling
  const getPriorityBadge = (p) => {
    switch (p) {
      case 'High':
        return 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400 border border-rose-200/70 dark:border-rose-900/50';
      case 'Medium':
        return 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-200/70 dark:border-amber-900/50';
      case 'Low':
        return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-900/50';
      default:
        return 'bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  // If in List layout:
  if (viewMode === 'list') {
    return (
      <div
        className={`group flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-white dark:bg-slate-900 border transition-all duration-200 shadow-soft-sm hover:shadow-soft ${
          completed
            ? 'border-slate-100 dark:border-slate-800/60 opacity-70'
            : 'border-slate-200/70 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900/50'
        }`}
      >
        {/* Left: Checkbox & Info */}
        <div className="flex items-center gap-3.5 flex-1 min-w-0 pr-4">
          {/* Custom Animated Checkbox */}
          <button
            onClick={() => onToggleComplete(id)}
            className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all flex-shrink-0 ${
              completed
                ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                : 'border-slate-300 dark:border-slate-600 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/40'
            }`}
            aria-label={completed ? 'Mark task as incomplete' : 'Mark task as complete'}
          >
            {completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </button>

          {/* Title & Description */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`text-sm font-semibold truncate transition-colors ${
                  completed
                    ? 'line-through text-slate-400 dark:text-slate-500'
                    : 'text-slate-800 dark:text-slate-100'
                }`}
              >
                {title}
              </span>
              {important && (
                <span className="p-0.5 text-amber-500" title="Important Task">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                </span>
              )}
            </div>

            {description && (
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Middle/Right: Tags & Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          {/* Category Pill */}
          {category && (
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              {category}
            </span>
          )}

          {/* Priority Pill */}
          <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${getPriorityBadge(priority)}`}>
            {priority}
          </span>

          {/* Due Date */}
          {dueStatus && (
            <span className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs ${dueStatus.badgeClass}`}>
              <Calendar className="w-3 h-3" />
              <span>{dueStatus.label}</span>
            </span>
          )}

          {/* Actions */}
          <div className="flex items-center gap-1">
            {/* Star button */}
            <button
              onClick={() => onToggleImportant(id)}
              className={`p-1.5 rounded-lg transition-colors ${
                important
                  ? 'text-amber-500 hover:text-amber-600 bg-amber-50 dark:bg-amber-950/40'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={important ? 'Remove from Important' : 'Mark as Important'}
            >
              <Star className={`w-4 h-4 ${important ? 'fill-amber-400' : ''}`} />
            </button>

            {/* Edit button */}
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors"
              title="Edit Task"
            >
              <Pencil className="w-4 h-4" />
            </button>

            {/* Delete button */}
            <button
              onClick={() => onDelete(task)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              title="Delete Task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Grid Card Layout
  return (
    <div
      className={`group relative flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-slate-900 border transition-all duration-200 shadow-soft hover:shadow-soft-md hover:-translate-y-0.5 ${
        completed
          ? 'border-slate-100 dark:border-slate-800/60 opacity-75'
          : 'border-slate-200/80 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900/50'
      }`}
    >
      <div>
        {/* Top Card Row: Priority, Category, and Star button */}
        <div className="flex items-center justify-between gap-2 pb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${getPriorityBadge(priority)}`}>
              {priority} Priority
            </span>
            {category && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                {category}
              </span>
            )}
          </div>

          <button
            onClick={() => onToggleImportant(id)}
            className={`p-1.5 rounded-lg transition-transform active:scale-90 ${
              important
                ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40'
                : 'text-slate-300 dark:text-slate-600 hover:text-amber-500 hover:bg-amber-50/50 dark:hover:bg-amber-950/30'
            }`}
            title={important ? 'Unmark Important' : 'Mark as Important'}
          >
            <Star className={`w-4 h-4 ${important ? 'fill-amber-400' : ''}`} />
          </button>
        </div>

        {/* Task Title & Custom Checkbox */}
        <div className="flex items-start gap-3 mt-1">
          <button
            onClick={() => onToggleComplete(id)}
            className={`w-5 h-5 mt-0.5 rounded-lg border flex items-center justify-center transition-all flex-shrink-0 ${
              completed
                ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                : 'border-slate-300 dark:border-slate-600 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/40'
            }`}
            aria-label={completed ? 'Mark task incomplete' : 'Mark task complete'}
          >
            {completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </button>

          <h3
            className={`text-sm sm:text-base font-bold leading-snug break-words transition-colors ${
              completed
                ? 'line-through text-slate-400 dark:text-slate-500'
                : 'text-slate-800 dark:text-slate-100'
            }`}
          >
            {title}
          </h3>
        </div>

        {/* Task Description */}
        {description && (
          <p
            className={`text-xs text-slate-600 dark:text-slate-400 mt-2.5 pl-8 line-clamp-3 leading-relaxed ${
              completed ? 'opacity-70' : ''
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {/* Footer Row: Due Date & Action Buttons */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
        {/* Due Date Indicator */}
        <div>
          {dueStatus ? (
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs ${dueStatus.badgeClass}`}>
              <Calendar className="w-3.5 h-3.5" />
              <span>{dueStatus.label}</span>
            </span>
          ) : (
            <span className="text-xs text-slate-400 italic">No due date</span>
          )}
        </div>

        {/* Edit and Delete Buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors"
            title="Edit Task"
            aria-label="Edit task"
          >
            <Pencil className="w-4 h-4" />
          </button>

          <button
            onClick={() => onDelete(task)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            title="Delete Task"
            aria-label="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
