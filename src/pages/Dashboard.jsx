import React, { useState, useEffect, useMemo, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { supabase } from '../supabaseClient';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import DashboardStats from '../components/DashboardStats';
import FilterTabs from '../components/FilterTabs';
import TaskList from '../components/TaskList';
import AddTaskModal from '../components/AddTaskModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import SettingsModal from '../components/SettingsModal';
import Toast from '../components/Toast';
import SearchBar from '../components/SearchBar';
import {
  getStoredTasks,
  saveStoredTasks,
  getStoredTheme,
  saveStoredTheme,
  getStoredCategories,
  saveStoredCategories,
  getStoredViewMode,
  saveStoredViewMode,
  INITIAL_TASKS
} from '../utils/storage';

export default function Dashboard({ session }) {
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(() => getStoredTheme());

  // Tasks state
  const [tasks, setTasks] = useState([]);
  // Fetch tasks from Supabase when page loads
  useEffect(() => {
    async function fetchTasks() {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading tasks:', error);
      } else {
        setTasks(data);
      }
    }
    fetchTasks();
  }, [session.user.id]);
  // Categories state
  const [categories, setCategories] = useState(() => getStoredCategories());

  // Navigation & Filtering
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'today' | 'upcoming' | 'important' | 'completed'
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [priorityFilter, setPriorityFilter] = useState('all'); // 'all' | 'High' | 'Medium' | 'Low'
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'dueDate' | 'priority'
  const [viewMode, setViewMode] = useState(() => getStoredViewMode());

  // Modals state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Toast notifications state
  const [toasts, setToasts] = useState([]);

  // Sync theme class to document body / root
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    saveStoredTheme(isDarkMode);
  }, [isDarkMode]);

  // Sync tasks to localStorage whenever tasks state changes
  useEffect(() => {
    saveStoredTasks(tasks);
  }, [tasks]);

  // Sync categories
  useEffect(() => {
    saveStoredCategories(categories);
  }, [categories]);

  // Sync viewMode
  useEffect(() => {
    saveStoredViewMode(viewMode);
  }, [viewMode]);

  // Keyboard shortcut Ctrl+K to search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="text"]');
        searchInput?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Toast dispatcher helper
  const addToast = useCallback((title, message, type = 'info') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, title, message, type }]);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Confetti explosion for milestone celebrations
  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 65,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#6366F1', '#8B5CF6', '#10B981', '#F59E0B']
      });
    } catch (e) {
      // Ignore if canvas-confetti is unavailable
    }
  };

  // Toggle Theme
  const handleToggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Task Operations
  const handleSaveTask = async (taskData) => {
    const payload = {
      title: taskData.title,
      description: taskData.description || '',
      priority: taskData.priority || 'Medium',
      category: taskData.category || 'Work',
      dueDate: taskData.dueDate || null,
      important: taskData.important || false,
    };

    if (taskData.id) {
      const { error } = await supabase
        .from('tasks')
        .update(payload)
        .eq('id', taskData.id);

      if (error) {
        addToast('Error', 'Could not update task.', 'error');
        return;
      }

      setTasks((prev) =>
        prev.map((t) => (t.id === taskData.id ? { ...t, ...payload } : t))
      );
      addToast('Task Updated', `"${taskData.title}" was successfully updated.`, 'success');
    } else {
      const { data, error } = await supabase
        .from('tasks')
        .insert([{ ...payload, completed: false, user_id: session.user.id }])
        .select();

      if (error) {
        addToast('Error', 'Could not create task.', 'error');
        return;
      }

      setTasks((prev) => [data[0], ...prev]);
      addToast('Task Created', `"${data[0].title}" has been added to your board.`, 'success');
    }
    setEditingTask(null);
  };

  const handleToggleComplete = async (taskId) => {
    const targetTask = tasks.find((t) => t.id === taskId);
    if (!targetTask) return;

    const newCompleted = !targetTask.completed;

    const { error } = await supabase
      .from('tasks')
      .update({ completed: newCompleted })
      .eq('id', taskId);

    if (error) {
      addToast('Error', 'Could not update status.', 'error');
      return;
    }

    if (newCompleted) {
      triggerCelebration();
      addToast('Great Job!', `Task marked as complete! 🎉`, 'success');
    }

    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: newCompleted } : t))
    );
  };

  const handleToggleImportant = async (taskId) => {
    const targetTask = tasks.find((t) => t.id === taskId);
    if (!targetTask) return;

    const newImportant = !targetTask.important;

    const { error } = await supabase
      .from('tasks')
      .update({ important: newImportant })
      .eq('id', taskId);

    if (error) {
      addToast('Error', 'Could not update important status.', 'error');
      return;
    }

    addToast(
      newImportant ? 'Starred' : 'Unstarred',
      newImportant ? 'Added to Important tasks.' : 'Removed from Important tasks.',
      'info'
    );

    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, important: newImportant } : t))
    );
  };

  const handleDeleteTask = async (taskId) => {
    const taskToDelete = tasks.find((t) => t.id === taskId);

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId);

    if (error) {
      addToast('Error', 'Could not delete task.', 'error');
      return;
    }

    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    addToast('Task Deleted', `"${taskToDelete?.title || 'Task'}" has been permanently removed.`, 'delete');
  };

  // Reset to initial sample data
  const handleResetSampleData = () => {
    setTasks(INITIAL_TASKS);
    addToast('Data Reset', 'Restored default sample tasks.', 'info');
  };

  // Clear completed tasks
  const handleClearCompleted = () => {
    const completedCount = tasks.filter((t) => t.completed).length;
    if (completedCount === 0) {
      addToast('Notice', 'No completed tasks to remove.', 'info');
      return;
    }
    setTasks((prev) => prev.filter((t) => !t.completed));
    addToast('Cleaned Up', `Removed ${completedCount} completed tasks.`, 'success');
  };

  // Clear all
  const handleClearAll = () => {
    setTasks([]);
    addToast('Board Cleared', 'All tasks have been removed.', 'delete');
  };

  // Export JSON backup
  const handleExportData = () => {
    try {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(tasks, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `TaskFlow_Backup_${new Date().toISOString().split('T')[0]}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      addToast('Backup Exported', 'Downloaded tasks as JSON backup.', 'success');
    } catch (e) {
      addToast('Error', 'Failed to export backup.', 'error');
    }
  };

  // Import JSON backup
  const handleImportData = (importedTasks) => {
    setTasks(importedTasks);
    addToast('Backup Restored', `Successfully loaded ${importedTasks.length} tasks!`, 'success');
  };

  // Compute Statistics & Counts
  const todayStr = new Date().toISOString().split('T')[0];

  const counts = useMemo(() => {
    const today = tasks.filter((t) => t.dueDate === todayStr).length;
    const upcoming = tasks.filter((t) => t.dueDate && t.dueDate > todayStr && !t.completed).length;
    const important = tasks.filter((t) => t.important && !t.completed).length;
    const completed = tasks.filter((t) => t.completed).length;
    const all = tasks.length;

    const byCategory = {};
    tasks.forEach((t) => {
      if (t.category) {
        byCategory[t.category] = (byCategory[t.category] || 0) + 1;
      }
    });

    return { all, today, upcoming, important, completed, byCategory };
  }, [tasks, todayStr]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const important = tasks.filter((t) => t.important).length;
    return { total, completed, pending, important };
  }, [tasks]);

  // Filter and Sort Tasks
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        // Tab Filter
        if (activeTab === 'today') {
          if (task.dueDate !== todayStr) return false;
        } else if (activeTab === 'upcoming') {
          if (!task.dueDate || task.dueDate <= todayStr || task.completed) return false;
        } else if (activeTab === 'important') {
          if (!task.important) return false;
        } else if (activeTab === 'completed') {
          if (!task.completed) return false;
        }

        // Category Filter
        if (selectedCategory && task.category !== selectedCategory) {
          return false;
        }

        // Priority Filter
        if (priorityFilter !== 'all' && task.priority !== priorityFilter) {
          return false;
        }

        // Search Query Filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchTitle = task.title.toLowerCase().includes(q);
          const matchDesc = task.description?.toLowerCase().includes(q);
          const matchCat = task.category?.toLowerCase().includes(q);
          if (!matchTitle && !matchDesc && !matchCat) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        } else if (sortBy === 'oldest') {
          return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
        } else if (sortBy === 'dueDate') {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return a.dueDate.localeCompare(b.dueDate);
        } else if (sortBy === 'priority') {
          const priorityWeights = { High: 3, Medium: 2, Low: 1 };
          return (priorityWeights[b.priority] || 0) - (priorityWeights[a.priority] || 0);
        }
        return 0;
      });
  }, [tasks, activeTab, selectedCategory, priorityFilter, searchQuery, sortBy, todayStr]);

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] dark:bg-[#0B0F19] transition-colors duration-200">
      {/* Toast Notification Container */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* Left Sidebar */}
      <Sidebar
        session={session}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab={activeTab}
        onSelectTab={(tabId) => {
          setActiveTab(tabId);
          setSelectedCategory(null);
        }}
        counts={counts}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={(catName) => setSelectedCategory(catName)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenAddModal={() => {
          setEditingTask(null);
          setIsAddModalOpen(true);
        }}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <Header
          session={session}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
          onOpenMobileMenu={() => setIsSidebarOpen(true)}
          onOpenAddModal={() => {
            setEditingTask(null);
            setIsAddModalOpen(true);
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          tasks={tasks}
        />

        {/* Dashboard Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Summary Statistics */}
          {/* Logged-in User & Logout Bar */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Logged in as: <strong className="text-indigo-500">{session.user.email}</strong>
            </span>
            <button
              onClick={() => supabase.auth.signOut()}
              className="px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white text-xs font-semibold transition"
            >
              Logout
            </button>
          </div>
          <DashboardStats stats={stats} />

          {/* Filter & View Controls */}
          <FilterTabs
            activeTab={activeTab}
            onSelectTab={(tabId) => {
              setActiveTab(tabId);
              setSelectedCategory(null);
            }}
            counts={counts}
            sortBy={sortBy}
            onSortChange={setSortBy}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            selectedCategory={selectedCategory}
            onCategoryFilterChange={setSelectedCategory}
            categories={categories}
          />

          {/* Active Search & Filter Indicators */}
          {(searchQuery || selectedCategory || priorityFilter !== 'all') && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40 text-xs">
              <div className="flex items-center gap-2 flex-wrap text-indigo-900 dark:text-indigo-200">
                <span className="font-semibold">Active Filters:</span>
                {searchQuery && (
                  <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 shadow-soft-sm font-medium">
                    Search: "{searchQuery}"
                  </span>
                )}
                {selectedCategory && (
                  <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 shadow-soft-sm font-medium">
                    Category: {selectedCategory}
                  </span>
                )}
                {priorityFilter !== 'all' && (
                  <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 shadow-soft-sm font-medium">
                    Priority: {priorityFilter}
                  </span>
                )}
              </div>

              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                  setPriorityFilter('all');
                }}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Task List / Empty State */}
          <TaskList
            tasks={filteredTasks}
            viewMode={viewMode}
            onToggleComplete={handleToggleComplete}
            onToggleImportant={handleToggleImportant}
            onEdit={(task) => {
              setEditingTask(task);
              setIsAddModalOpen(true);
            }}
            onDelete={(task) => setDeletingTask(task)}
            onOpenAddModal={() => {
              setEditingTask(null);
              setIsAddModalOpen(true);
            }}
            searchQuery={searchQuery}
            activeTab={activeTab}
            selectedCategory={selectedCategory}
          />
        </main>
      </div>

      {/* Add / Edit Task Modal */}
      <AddTaskModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        categories={categories}
        initialTask={editingTask}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleDeleteTask}
        task={deletingTask}
      />

      {/* Settings & Data Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onResetSampleData={handleResetSampleData}
        onClearCompleted={handleClearCompleted}
        onClearAll={handleClearAll}
        onExportData={handleExportData}
        onImportData={handleImportData}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        tasksCount={tasks.length}
      />
    </div>
  );
}
