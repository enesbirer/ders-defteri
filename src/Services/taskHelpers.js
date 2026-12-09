/**
 * @typedef {import('../Interfaces/taskTypes').Task} Task
 * @typedef {import('../Interfaces/taskTypes').TaskPriority} TaskPriority
 * @typedef {import('../Interfaces/taskTypes').TaskStatus} TaskStatus
 * @typedef {import('../Interfaces/taskTypes').TaskFilter} TaskFilter
 * @typedef {import('../Interfaces/taskTypes').DashboardStats} DashboardStats
 */

import { PRIORITY_WEIGHT } from '../Interfaces/taskTypes';

/**
 * Bugünün yerel tarihini YYYY-MM-DD biçiminde döndürür.
 * @param {number} [offsetDays=0]
 * @returns {string}
 */
export function getLocalDateString(offsetDays = 0) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * YYYY-MM-DD biçimindeki tarihi yerel Date nesnesine çevirir.
 * Geçersizse null döndürür.
 * @param {string} dateStr
 * @returns {Date | null}
 */
export function parseLocalDate(dateStr) {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return null;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

/**
 * Tarihi okunabilir Türkçe biçimde döndürür (ör. "12 Ara 2026").
 * @param {string} dateStr
 * @returns {string}
 */
export function formatTurkishDate(dateStr) {
  const date = parseLocalDate(dateStr);
  if (!date) return 'Tarih belirtilmedi';

  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Bugüne göre kalan gün farkını döndürür.
 * Negatif değer gecikmeyi, 0 bugünü, pozitif değer kalan günü ifade eder.
 * @param {string} dateStr
 * @returns {number | null}
 */
export function getDaysRemaining(dateStr) {
  const target = parseLocalDate(dateStr);
  if (!target) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

/**
 * Teslim tarihine göre kısa ve anlaşılır durum bilgisi üretir.
 * @param {string} dateStr
 * @param {TaskStatus} status
 * @returns {{ label: string, tone: 'neutral' | 'soon' | 'today' | 'overdue' | 'done' }}
 */
export function getDeadlineBadgeInfo(dateStr, status) {
  if (status === 'completed') {
    return { label: 'Tamamlandı', tone: 'done' };
  }

  const days = getDaysRemaining(dateStr);
  if (days === null) {
    return { label: 'Tarihsiz', tone: 'neutral' };
  }
  if (days < 0) {
    return { label: `${Math.abs(days)} gün gecikti`, tone: 'overdue' };
  }
  if (days === 0) {
    return { label: 'Bugün son gün', tone: 'today' };
  }
  if (days === 1) {
    return { label: 'Yarın', tone: 'soon' };
  }
  if (days <= 5) {
    return { label: `${days} gün kaldı`, tone: 'soon' };
  }
  return { label: `${days} gün kaldı`, tone: 'neutral' };
}

/**
 * Görevleri teslim tarihine göre sıralar (artan).
 * Aynı tarihteki görevlerde öncelik yüksekten düşüğe sıralanır.
 * @param {Task[]} tasks
 * @param {'asc' | 'desc'} [direction='asc']
 * @returns {Task[]}
 */
export function sortTasksByDueDate(tasks, direction = 'asc') {
  return [...tasks].sort((a, b) => {
    const dateA = parseLocalDate(a.dueDate)?.getTime() ?? Number.MAX_SAFE_INTEGER;
    const dateB = parseLocalDate(b.dueDate)?.getTime() ?? Number.MAX_SAFE_INTEGER;

    if (dateA !== dateB) {
      return direction === 'asc' ? dateA - dateB : dateB - dateA;
    }

    const weightDiff = (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0);
    if (weightDiff !== 0) return weightDiff;

    return a.title.localeCompare(b.title, 'tr');
  });
}

/**
 * Görevleri arama metni, durum ve önceliğe göre filtreler.
 * @param {Task[]} tasks
 * @param {{ searchQuery?: string, statusFilter?: TaskFilter, priorityFilter?: 'all' | TaskPriority, courseFilter?: string }} options
 * @returns {Task[]}
 */
export function filterTasks(tasks, options = {}) {
  const {
    searchQuery = '',
    statusFilter = 'all',
    priorityFilter = 'all',
    courseFilter = 'all',
  } = options;

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('tr-TR');

  return tasks.filter((task) => {
    if (statusFilter !== 'all' && task.status !== statusFilter) {
      return false;
    }
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) {
      return false;
    }
    if (courseFilter !== 'all' && task.course !== courseFilter) {
      return false;
    }
    if (normalizedQuery) {
      const titleMatch = task.title.toLocaleLowerCase('tr-TR').includes(normalizedQuery);
      const courseMatch = task.course.toLocaleLowerCase('tr-TR').includes(normalizedQuery);
      const descMatch = (task.description || '').toLocaleLowerCase('tr-TR').includes(normalizedQuery);
      return titleMatch || courseMatch || descMatch;
    }
    return true;
  });
}

/**
 * Dashboard ekranı için özet istatistikleri hesaplar.
 * @param {Task[]} tasks
 * @returns {DashboardStats}
 */
export function calculateDashboardStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === 'completed').length;
  const inProgress = total - completed;

  let upcomingCount = 0;
  let overdueCount = 0;

  for (const task of tasks) {
    if (task.status !== 'in_progress') continue;
    const days = getDaysRemaining(task.dueDate);
    if (days === null) continue;
    if (days < 0) {
      overdueCount += 1;
    } else if (days <= 7) {
      upcomingCount += 1;
    }
  }

  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    total,
    inProgress,
    completed,
    upcomingCount,
    overdueCount,
    completionRate,
  };
}

/**
 * Görev listesindeki benzersiz ders adlarını alfabetik döndürür.
 * @param {Task[]} tasks
 * @returns {string[]}
 */
export function extractUniqueCourses(tasks) {
  const set = new Set();
  for (const task of tasks) {
    if (task.course && task.course.trim()) {
      set.add(task.course.trim());
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'tr'));
}
