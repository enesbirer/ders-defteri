import React, { useMemo, useState } from 'react';
import TaskCard from '../Components/TaskCard';
import EmptyState from '../Components/EmptyState';
import { filterTasks, sortTasksByDueDate } from '../Services/taskHelpers';

/**
 * @typedef {import('../Interfaces/taskTypes').Task} Task
 * @typedef {import('../Interfaces/taskTypes').PageRoute} PageRoute
 */

/**
 * Tamamlanmış görevlerin görüntülendiği sayfa.
 * @param {Object} props
 * @param {Task[]} props.tasks
 * @param {(taskId: string) => void} props.onToggleStatus
 * @param {(task: Task) => void} props.onEditTask
 * @param {(task: Task) => void} props.onRequestDelete
 * @param {(page: PageRoute) => void} props.onNavigate
 */
export default function CompletedPage({
  tasks,
  onToggleStatus,
  onEditTask,
  onRequestDelete,
  onNavigate,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const allCompletedCount = useMemo(
    () => tasks.filter((task) => task.status === 'completed').length,
    [tasks]
  );

  const completedTasks = useMemo(() => {
    const filtered = filterTasks(tasks, {
      statusFilter: 'completed',
      searchQuery,
    });
    return sortTasksByDueDate(filtered, 'desc');
  }, [tasks, searchQuery]);

  return (
    <div>
      <div className="toolbar">
        <div className="results-meta" style={{ marginBottom: 0 }}>
          <span>Toplam {allCompletedCount} tamamlanan görev</span>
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
              placeholder="Tamamlananlarda ara..."
              aria-label="Tamamlanan görevlerde ara"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {completedTasks.length === 0 ? (
        allCompletedCount === 0 ? (
          <EmptyState
            title="Henüz tamamlanan görev yok"
            description="Bir görevi bitirdiğinizde solundaki onay kutusuna tıklayarak buraya taşıyabilirsiniz."
            actionLabel="Görevlere Git"
            onAction={() => onNavigate('tasks')}
          />
        ) : (
          <EmptyState
            title="Eşleşen tamamlanmış görev bulunamadı"
            description="Arama kutusunu temizleyerek tüm tamamlanan görevleri görebilirsiniz."
            actionLabel="Aramayı Temizle"
            onAction={() => setSearchQuery('')}
          />
        )
      ) : (
        <div className="task-list">
          {completedTasks.map((task) => (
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
