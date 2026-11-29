# TaskFlow — Modern To-Do & Productivity Dashboard

TaskFlow is a modern, responsive, and visually attractive frontend To-Do List and productivity dashboard built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

---

## 🌟 Key Features

### 1. Application Layout & Navigation
- **Left Sidebar**:
  - Application branding ("TaskFlow Pro") with custom gradient badge.
  - Dynamic navigation links with live counters: **All Tasks**, **Today**, **Upcoming**, **Important**, **Completed**.
  - **Categories** section with color badges (Work, Personal, Design, Development, Health & Fitness, Finance).
  - Quick action **Add New Task** button.
  - **Settings & Data** modal access.
  - User profile avatar with status indicator.
  - Mobile responsive drawer with smooth backdrop and toggle.

- **Header**:
  - Dynamic time-based greeting (*"Good Morning!"*, *"Good Afternoon!"*, *"Good Evening!"*).
  - Formatted current date.
  - Interactive search bar with instant filter and `Ctrl+K` keyboard shortcut hint.
  - Notifications bell with alert counter for overdue tasks and tasks due today.
  - **Dark / Light theme switcher** with system preference fallback and `localStorage` persistence.
  - Primary **Add New Task** button with Indigo-Violet gradient and hover glow.

### 2. Task Statistics & Progress
- **4 Summary KPI Cards**:
  1. **Total Tasks** (with activity overview).
  2. **Completed Tasks** (with dynamic efficiency percentage).
  3. **Pending Tasks** (with urgency alert).
  4. **Important Tasks** (with starred task count).
- **Task Completion Progress Bar**: Animated gradient bar showing percentage completion with live counter.

### 3. Task Management & Controls
- **Filtering**:
  - Filter by status tabs: All, Today, Upcoming, Important, Completed.
  - Filter by category with one-click sidebar and dropdown filters.
  - Filter by priority (All, High, Medium, Low).
- **Sorting**:
  - Newest First
  - Oldest First
  - Due Date (Soonest first)
  - Priority (High to Low)
- **View Modes**:
  - **Grid Cards View** with hover elevation and badges.
  - **Clean List Row View** for high-density task management.

### 4. Interactive Task Operations
- **Add / Edit Task Modal**:
  - Form validation on title.
  - Description textarea.
  - Due date picker with quick presets (+Today, +Tomorrow, +1 Week).
  - Priority selector (🔴 High, 🟡 Medium, 🟢 Low).
  - Category assignment.
  - "Mark as Important" star checkbox.
  - Smooth scale-in animation, escape key listener, and backdrop click to close.
- **Task Completion Checkbox**: Custom animated checkbox with strikethrough styling and confetti milestone celebration.
- **Favorite / Star Button**: Toggle important status with gold star animation.
- **Delete Confirmation Dialog**: Modal to prevent accidental deletions.
- **Custom Toast Notifications**: Stacked floating toasts for task creation, update, completion, and deletion.

### 5. Local Storage & Data Management
- Stored in browser `localStorage`.
- Pre-populated with realistic initial tasks across categories and priorities.
- **Settings Modal**:
  - Reset to sample demo tasks anytime.
  - Clear all completed tasks while keeping pending ones.
  - **Export backup to JSON file**.
  - **Import / restore backup from JSON file**.

---

## 🎨 Design System & Color Palette

- **Primary**: Indigo (`#6366F1`)
- **Secondary**: Violet (`#8B5CF6`)
- **Light Background**: `#F8FAFC`
- **Dark Background**: `#0B0F19` & `#111827`
- **Cards**: Pure White (`#FFFFFF`) / Dark Slate (`#1E293B`)
- **Typography**: Dark Navy (`#1E293B`) / Slate (`#F1F5F9`)
- **Success**: Emerald Green (`#22C55E` / `#10B981`)
- **Warning**: Amber / Orange (`#F59E0B`)
- **Danger**: Rose / Red (`#EF4444`)

---

## 🚀 Running the Project

### Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```
