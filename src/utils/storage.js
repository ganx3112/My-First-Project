// Storage utilities for TaskFlow using localStorage

const STORAGE_KEYS = {
  TASKS: 'taskflow_tasks_v1',
  THEME: 'taskflow_theme_mode',
  CATEGORIES: 'taskflow_categories_v1',
  VIEW_MODE: 'taskflow_view_mode' // 'grid' | 'list'
};

// Generate relative date string in YYYY-MM-DD format
const getRelativeDate = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

export const DEFAULT_CATEGORIES = [
  { id: 'cat-work', name: 'Work', color: '#6366F1', bg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' },
  { id: 'cat-personal', name: 'Personal', color: '#EC4899', bg: 'bg-pink-500/10 text-pink-600 dark:text-pink-400' },
  { id: 'cat-design', name: 'Design', color: '#8B5CF6', bg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
  { id: 'cat-dev', name: 'Development', color: '#06B6D4', bg: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400' },
  { id: 'cat-health', name: 'Health & Fitness', color: '#10B981', bg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  { id: 'cat-finance', name: 'Finance', color: '#F59E0B', bg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
];

export const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Design TaskFlow UI/UX Prototype',
    description: 'Finalize high-fidelity Figma components, design system tokens, and dark mode palette for the new dashboard release.',
    dueDate: getRelativeDate(0), // Today
    priority: 'High',
    category: 'Design',
    completed: false,
    important: true,
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
  },
  {
    id: 'task-2',
    title: 'Review Sprint Deliverables & Code PRs',
    description: 'Conduct code review for the reactive dashboard widgets, state management refactor, and responsive layout tests.',
    dueDate: getRelativeDate(0), // Today
    priority: 'Medium',
    category: 'Development',
    completed: true,
    important: false,
    createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
    completedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'task-3',
    title: 'Quarterly Financial Planning & Invoicing',
    description: 'Consolidate SaaS subscription metrics, reconcile contractor invoices, and balance department budget projections.',
    dueDate: getRelativeDate(2), // Upcoming
    priority: 'High',
    category: 'Finance',
    completed: false,
    important: true,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: 'task-4',
    title: 'Weekly Team Sync & Roadmap Alignment',
    description: 'Prepare discussion points on Q3 milestones, client feedback loops, and resource allocation across feature squads.',
    dueDate: getRelativeDate(1), // Tomorrow (Upcoming)
    priority: 'Medium',
    category: 'Work',
    completed: false,
    important: false,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: 'task-5',
    title: 'Evening 5K Run & Mobility Stretch',
    description: 'Complete cadence cardio intervals in the park followed by 15 minutes of lower body flexibility routine.',
    dueDate: getRelativeDate(0), // Today
    priority: 'Low',
    category: 'Health & Fitness',
    completed: false,
    important: false,
    createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
  },
  {
    id: 'task-6',
    title: 'Organize Home Workspace & Cable Management',
    description: 'Clean dual-monitor desk setup, bundle Thunderbolt hub wires, and configure warm LED accent lighting.',
    dueDate: getRelativeDate(5), // Upcoming
    priority: 'Low',
    category: 'Personal',
    completed: true,
    important: false,
    createdAt: new Date(Date.now() - 3600000 * 24 * 4).toISOString(),
    completedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: 'task-7',
    title: 'Prepare Mobile App Design Guidelines',
    description: 'Document touch target sizes, gesture interactions, and haptic feedback specifications for mobile engineering team.',
    dueDate: getRelativeDate(3), // Upcoming
    priority: 'High',
    category: 'Design',
    completed: false,
    important: true,
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
  }
];

export const getStoredTasks = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TASKS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(INITIAL_TASKS));
      return INITIAL_TASKS;
    }
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to load tasks from localStorage', e);
    return INITIAL_TASKS;
  }
};

export const saveStoredTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  } catch (e) {
    console.error('Failed to save tasks to localStorage', e);
  }
};

export const getStoredTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved !== null) {
      return JSON.parse(saved);
    }
    // Check system preference
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch (e) {
    return false;
  }
};

export const saveStoredTheme = (isDark) => {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(isDark));
  } catch (e) {
    console.error('Failed to save theme', e);
  }
};

export const getStoredViewMode = () => {
  try {
    return localStorage.getItem(STORAGE_KEYS.VIEW_MODE) || 'grid';
  } catch (e) {
    return 'grid';
  }
};

export const saveStoredViewMode = (mode) => {
  try {
    localStorage.setItem(STORAGE_KEYS.VIEW_MODE, mode);
  } catch (e) {
    console.error('Failed to save view mode', e);
  }
};

export const getStoredCategories = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
      return DEFAULT_CATEGORIES;
    }
    return JSON.parse(data);
  } catch (e) {
    return DEFAULT_CATEGORIES;
  }
};

export const saveStoredCategories = (categories) => {
  try {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  } catch (e) {
    console.error('Failed to save categories', e);
  }
};
