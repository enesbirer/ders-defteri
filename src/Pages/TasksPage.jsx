import React, { useMemo, useState } from 'react';
import TaskCard from '../Components/TaskCard';
import EmptyState from '../Components/EmptyState';
import { filterTasks, sortTasksByDueDate } from '../Services/taskHelpers';

/**
 * @typedef {import('../Interfaces/taskTypes').Task} Task
 * @typedef {import('../Interfaces/taskTypes').TaskFilter} TaskFilter
 * @typedef {import('../Interfaces/taskTypes').TaskPriority} TaskPriority
 */

/**
 * Görevlerin listelendiği, filtrelendiği ve arandığı ana görev yönetimi sayfası.
 * @param {Object} props
 * @param {Task[]} props.tasks
 * @param {(taskId: string) => void} props.onToggleStatus
 * @param {(task: Task) => void} props.onEditTask
 * @param {(task: Task) => void} props.onRequestDelete
 * @param {() => void} props.onOpenNewTask
 */
export default function TasksPage({
  tasks,
  onToggleStatus,
  onEditTask,
  onRequestDelete,
  onOpenNewTask,
}) {
  const [statusFilter, setStatusFilter] = useState(/** @type {TaskFilter} */ ('all'));
  const [priorityFilter, setPriorityFilter] = useState(/** @type {'all' | TaskPriority} */ ('all'));
  const [searchQuery, setSearchQuery] = useState('');
  const [sortDirection, setSortDirection] = useState(/** @type {'asc' | 'desc'} */ ('asc'));

  const filteredAndSortedTasks = useMemo(() => {
    const filtered = filterTasks(tasks, {
      searchQuery,
      statusFilter,
      priorityFilter,
    });
    return sortTasksByDueDate(filtered, sortDirection);
  }, [tasks, searchQuery, statusFilter, priorityFilter, sortDirection]);

  const hasActiveFilters =
    statusFilter !== 'all' || priorityFilter !== 'all' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setStatusFilter('all');
    setPriorityFilter('all');
    setSearchQuery('');
  };

  /** @type {{ id: TaskFilter, label: string }[]} */
  const statusTabs = [
    { id: 'all', label: 'Tümü' },
    { id: 'in_progress', label: 'Devam Ediyor' },
    { id: 'completed', label: 'Tamamlandı' },
  ];

  return (
    <div>
      <div className="toolbar">
        <div className="filter-tabs" role="tablist" aria-label="Durum filtresi">
          {statusTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.id}
              className={`filter-tab ${statusFilter === tab.id ? 'is-active' : ''}`}
              onClick={() => setStatusFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="toolbar-controls">
          <div className="search-box">
            <span className="search-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </span>
            <input
              type="search"
              className="input search-input"
              placeholder="Görev veya ders ara..."
              aria-label="Görev veya ders ara"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            className="select select-compact"
            aria-label="Önceliğe göre filtrele"
            value={priorityFilter}
            onChange={(e) =>
              setPriorityFilter(/** @type {'all' | TaskPriority} */ (e.target.value))
            }
          >
            <option value="all">Tüm Öncelikler</option>
            <option value="high">Yüksek Öncelik</option>
            <option value="medium">Orta Öncelik</option>
            <option value="low">Düşük Öncelik</option>
          </select>

          <select
            className="select select-compact"
            aria-label="Tarihe göre sırala"
            value={sortDirection}
            onChange={(e) => setSortDirection(/** @type {'asc' | 'desc'} */ (e.target.value))}
          >
            <option value="asc">Tarih: Yakından Uzağa</option>
            <option value="desc">Tarih: Uzaktan Yakına</option>
          </select>
        </div>
      </div>

      <div className="results-meta">
        <span>{filteredAndSortedTasks.length} görev listeleniyor</span>
        {hasActiveFilters && (
          <button type="button" className="btn btn-ghost" onClick={resetFilters}>
            Filtreleri Temizle
          </button>
        )}
      </div>

      {filteredAndSortedTasks.length === 0 ? (
        tasks.length === 0 ? (
          <EmptyState
            title="Henüz kayıtlı görev bulunmuyor"
            description="Derslerinizi, ödevlerinizi ve sınav hazırlıklarınızı takip etmek için ilk görevinizi oluşturun."
            actionLabel="Yeni Görev Ekle"
            onAction={onOpenNewTask}
          />
        ) : (
          <EmptyState
            title="Aramanızla eşleşen görev bulunamadı"
            description="Farklı bir arama kelimesi deneyebilir veya mevcut filtreleri temizleyebilirsiniz."
            actionLabel="Filtreleri Temizle"
            onAction={resetFilters}
          />
        )
      ) : (
        <div className="task-list">
          {filteredAndSortedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleStatus={onToggleStatus}
              onEdit={onEditTask}
              onRequestDelete={onRequestDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
