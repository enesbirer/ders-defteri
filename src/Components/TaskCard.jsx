import React from 'react';
import { PRIORITY_LABELS, STATUS_LABELS } from '../Interfaces/taskTypes';
import { formatTurkishDate, getDeadlineBadgeInfo } from '../Services/taskHelpers';

/**
 * @typedef {import('../Interfaces/taskTypes').Task} Task
 */

/**
 * Tek bir öğrenci görevini gösteren kart bileşeni.
 * @param {Object} props
 * @param {Task} props.task
 * @param {(taskId: string) => void} props.onToggleStatus
 * @param {(task: Task) => void} props.onEdit
 * @param {(task: Task) => void} props.onRequestDelete
 */
export default function TaskCard({ task, onToggleStatus, onEdit, onRequestDelete }) {
  const isCompleted = task.status === 'completed';
  const deadlineInfo = getDeadlineBadgeInfo(task.dueDate, task.status);
  const priorityLabel = PRIORITY_LABELS[task.priority] || 'Orta';
  const statusLabel = STATUS_LABELS[task.status] || 'Devam Ediyor';

  return (
    <article className={`task-card priority-${task.priority} ${isCompleted ? 'is-completed' : ''}`}>
      <div className="task-card-main">
        <button
          type="button"
          className={`task-checkbox ${isCompleted ? 'is-checked' : ''}`}
          onClick={() => onToggleStatus(task.id)}
          aria-label={
            isCompleted
              ? `"${task.title}" görevini devam ediyor olarak işaretle`
              : `"${task.title}" görevini tamamlandı olarak işaretle`
          }
          title={isCompleted ? 'Devam ediyor yap' : 'Tamamlandı olarak işaretle'}
        >
          {isCompleted && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          )}
        </button>

        <div className="task-body">
          <div className="task-meta-top">
            <span className="course-tag">{task.course}</span>
            <span className={`priority-badge priority-${task.priority}`}>
              {priorityLabel} Öncelik
            </span>
            <span className={`status-badge ${isCompleted ? 'is-done' : ''}`}>
              {statusLabel}
            </span>
          </div>

          <h3 className="task-title">{task.title}</h3>

          {task.description && <p className="task-description">{task.description}</p>}

          <div className="task-footer-meta">
            <span className="task-due-date">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4" />
                <path d="M8 2v4" />
                <path d="M3 10h18" />
              </svg>
              <span>Son teslim: {formatTurkishDate(task.dueDate)}</span>
            </span>

            <span className={`deadline-pill tone-${deadlineInfo.tone}`}>
              {deadlineInfo.label}
            </span>
          </div>
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="btn-icon"
          onClick={() => onEdit(task)}
          aria-label={`"${task.title}" görevini düzenle`}
          title="Düzenle"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
          </svg>
        </button>

        <button
          type="button"
          className="btn-icon is-danger"
          onClick={() => onRequestDelete(task)}
          aria-label={`"${task.title}" görevini sil`}
          title="Sil"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 6h18" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      </div>
    </article>
  );
}
