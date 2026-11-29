import React from 'react';
import {
  ListTodo,
  CheckCircle,
  Clock,
  Star,
  TrendingUp,
  Award,
  Zap
} from 'lucide-react';

export default function DashboardStats({ stats }) {
  const { total, completed, pending, important } = stats;

  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const statCards = [
    {
      id: 'total',
      label: 'Total Tasks',
      value: total,
      subtext: 'All recorded activities',
      icon: ListTodo,
      gradient: 'from-blue-500 to-indigo-600',
      bgGlow: 'hover:shadow-indigo-500/10',
      iconBg: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400',
      borderColor: 'hover:border-indigo-200 dark:hover:border-indigo-800/60',
    },
    {
      id: 'completed',
      label: 'Completed Tasks',
      value: completed,
      subtext: `${completionRate}% overall efficiency`,
      icon: CheckCircle,
      gradient: 'from-emerald-500 to-teal-600',
      bgGlow: 'hover:shadow-emerald-500/10',
      iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
      borderColor: 'hover:border-emerald-200 dark:hover:border-emerald-800/60',
    },
    {
      id: 'pending',
      label: 'Pending Tasks',
      value: pending,
      subtext: pending === 0 ? 'Everything finished!' : 'Requires your attention',
      icon: Clock,
      gradient: 'from-amber-500 to-orange-600',
      bgGlow: 'hover:shadow-amber-500/10',
      iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400',
      borderColor: 'hover:border-amber-200 dark:hover:border-amber-800/60',
    },
    {
      id: 'important',
      label: 'Important Tasks',
      value: important,
      subtext: 'Flagged as high priority',
      icon: Star,
      gradient: 'from-purple-500 to-violet-600',
      bgGlow: 'hover:shadow-violet-500/10',
      iconBg: 'bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400',
      borderColor: 'hover:border-violet-200 dark:hover:border-violet-800/60',
    },
  ];

  return (
    <div className="space-y-4">
      {/* 4 Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className={`group relative p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 shadow-soft ${card.bgGlow} ${card.borderColor} transition-all duration-200 hover:-translate-y-0.5`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                  {card.label}
                </span>
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${card.iconBg} flex items-center justify-center transition-transform group-hover:scale-110 duration-200`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>

              <div className="mt-2 sm:mt-3">
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {card.value}
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-400 truncate">
                  {card.id === 'completed' && completionRate > 0 && (
                    <TrendingUp className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                  )}
                  {card.id === 'pending' && pending > 0 && (
                    <Zap className="w-3 h-3 text-amber-500 flex-shrink-0" />
                  )}
                  {card.id === 'important' && important > 0 && (
                    <Award className="w-3 h-3 text-purple-500 flex-shrink-0" />
                  )}
                  <span className="truncate">{card.subtext}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress Bar Widget */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
            <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
              Task Completion Progress
            </h3>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium">
              {completed} of {total} completed
            </span>
          </div>
          <div className="text-xs sm:text-sm font-extrabold text-indigo-600 dark:text-indigo-400 self-end sm:self-auto">
            {completionRate}% Done
          </div>
        </div>

        {/* Progress Track */}
        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 transition-all duration-700 ease-out shadow-sm"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </div>
  );
}
