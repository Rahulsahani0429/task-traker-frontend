/**
 * Shared Utility Functions
 * Reusable helpers for formatting, validation, and UI logic
 */

/**
 * Format an ISO date string to a human-readable format
 * @param {string|Date} date
 * @param {string} style - 'short' | 'medium' | 'long'
 */
export const formatDate = (date, style = 'medium') => {
  if (!date) return '—';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '—';

  const options = {
    short: { month: 'short', day: 'numeric', year: 'numeric' },
    medium: { month: 'long', day: 'numeric', year: 'numeric' },
    long: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
    time: { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' },
  };

  return d.toLocaleDateString('en-US', options[style] || options.medium);
};

/**
 * Format date for <input type="date"> (YYYY-MM-DD)
 */
export const formatDateForInput = (date) => {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  return d.toISOString().split('T')[0];
};

/**
 * Get relative time (e.g., "2 days ago", "in 3 hours")
 */
export const getRelativeTime = (date) => {
  if (!date) return '';
  const now = new Date();
  const d = new Date(date);
  const diff = d - now;
  const abs = Math.abs(diff);

  const minutes = Math.floor(abs / 60000);
  const hours = Math.floor(abs / 3600000);
  const days = Math.floor(abs / 86400000);

  const isFuture = diff > 0;
  const prefix = isFuture ? 'in ' : '';
  const suffix = isFuture ? '' : ' ago';

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${prefix}${minutes}m${suffix}`;
  if (hours < 24) return `${prefix}${hours}h${suffix}`;
  if (days < 7) return `${prefix}${days}d${suffix}`;
  return formatDate(date, 'short');
};

/**
 * Check if a task's due date is overdue
 */
export const isOverdue = (dueDate, status) => {
  if (!dueDate || status === 'Completed') return false;
  return new Date(dueDate) < new Date();
};

/**
 * Get CSS class name for status badge
 */
export const getStatusClass = (status) => {
  const map = {
    'Pending': 'badge-pending',
    'In Progress': 'badge-inprogress',
    'Completed': 'badge-completed',
  };
  return map[status] || 'badge-pending';
};

/**
 * Get CSS class name for priority badge
 */
export const getPriorityClass = (priority) => {
  const map = {
    Low: 'badge-low',
    Medium: 'badge-medium',
    High: 'badge-high',
  };
  return map[priority] || 'badge-medium';
};

/**
 * Get priority dot color as CSS variable name
 */
export const getPriorityColor = (priority) => {
  const map = {
    Low: 'var(--color-low)',
    Medium: 'var(--color-medium)',
    High: 'var(--color-high)',
  };
  return map[priority] || 'var(--color-medium)';
};

/**
 * Get status icon character
 */
export const getStatusIcon = (status) => {
  const map = {
    'Pending': '○',
    'In Progress': '◑',
    'Completed': '●',
  };
  return map[status] || '○';
};

/**
 * Truncate long strings
 */
export const truncate = (str, maxLength = 60) => {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength).trimEnd() + '…';
};

/**
 * Debounce a function
 */
export const debounce = (fn, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Calculate completion percentage
 */
export const calcCompletionPercent = (completed, total) => {
  const t = Number(total) || 0;
  const c = Number(completed) || 0;
  if (t === 0) return 0;
  return Math.round((c / t) * 100);
};

/**
 * Get today's date formatted as YYYY-MM-DD (for min date input)
 */
export const getTodayString = () => {
  return new Date().toISOString().split('T')[0];
};
