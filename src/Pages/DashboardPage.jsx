import React from 'react';
import StatCard from '../Components/StatCard';
import TaskCard from '../Components/TaskCard';
import EmptyState from '../Components/EmptyState';
import { calculateDashboardStats, sortTasksByDueDate } from '../Services/taskHelpers';

/**
 * @typedef {import('../Interfaces/taskTypes').Task} Task
 * @typedef {import('../Interfaces/taskTypes').PageRoute} PageRoute
 */

/**
 * Ana genel bakış (Dashboard) sayfası.
 * @param {Object} props
 * @param {Task[]} props.tasks
 * @param {(taskId: string) => void} props.onToggleStatus
 * @param {(task: Task) => void} props.onEditTask
 * @param {(task: Task) => void} props.onRequestDelete
 * @param {() => void} props.onOpenNewTask
 * @param {(page: PageRoute) => void} props.onNavigate
 */
export default function DashboardPage({
  tasks,
  onToggleStatus,
  onEditTask,
  onRequestDelete,
  onOpenNewTask,
  onNavigate,
}) {
  const stats = calculateDashboardStats(tasks);

  const upcomingTasks = sortTasksByDueDate(
    tasks.filter((task) => task.status === 'in_progress'),
    'asc'
  ).slice(0, 5);

  const courseCounts = tasks.reduce((acc, task) => {
    const key = task.course || 'Genel';
    if (!acc[key]) {
      acc[key] = { active: 0, total: 0 };
    }
    acc[key].total += 1;
    if (task.status === 'in_progress') {
      acc[key].active += 1;
    }
    return acc;
  }, /** @type {Record<string, { active: number, total: number }>} */ ({}));

  const sortedCourses = Object.entries(courseCounts).sort(
    (a, b) => b[1].active - a[1].active || b[1].total - a[1].total
  );

  const upcomingHint =
    stats.overdueCount > 0
      ? `${stats.overdueCount} gecikmiş görev mevcut`
      : 'Önümüzdeki 7 gün içinde';

  return (
    <div>
      <section className="stats-grid" aria-label="Görev istatistikleri">
        <StatCard
          label="Toplam Görev"
          value={stats.total}
          hint="Kayıtlı tüm ders görevleri"
          tone="neutral"
          icon={
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6h11" />
              <path d="M9 12h11" />
              <path d="M9 18h11" />
              <path d="M4 6h.01" />
              <path d="M4 12h.01" />
              <path d="M4 18h.01" />
            </svg>
          }
        />

        <StatCard
          label="Devam Eden"
          value={stats.inProgress}
          hint="Tamamlanmayı bekleyenler"
          tone="neutral"
          icon={
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          }
        />

        <StatCard
          label="Tamamlanan"
          value={stats.completed}
          hint="Bitirilen ödev ve hazırlıklar"
          tone="sage"
          icon={
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          }
        />

        <StatCard
          label="Yaklaşan Teslim"
          value={stats.upcomingCount}
          hint={upcomingHint}
          tone={stats.overdueCount > 0 ? 'terracotta' : 'neutral'}
          icon={
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4" />
              <path d="M8 2v4" />
              <path d="M3 10h18" />
            </svg>
          }
        />
      </section>

      <section className="panel progress-panel" aria-label="Genel tamamlanma oranı">
        <div className="progress-header">
          <div>
            <h2 className="panel-title">Tamamlanma İlerlemesi</h2>
            <p className="panel-subtitle">
              {stats.total === 0
                ? 'İlerlemeyi görmek için ilk görevinizi ekleyin.'
                : `${stats.total} görevden ${stats.completed} tanesi tamamlandı.`}
            </p>
          </div>
          <span className="progress-ratio">%{stats.completionRate}</span>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={stats.completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Görev tamamlanma yüzdesi"
        >
          <div className="progress-fill" style={{ width: `${stats.completionRate}%` }} />
        </div>

        <p className="progress-caption">
          {stats.inProgress > 0
            ? `Şu anda devam eden ${stats.inProgress} göreviniz bulunuyor.`
            : stats.total > 0
              ? 'Harika, tüm kayıtlı görevlerinizi tamamladınız.'
              : 'Henüz kayıtlı bir görev yok.'}
        </p>
      </section>

      <div className="dashboard-split">
        <section className="panel" aria-label="Yaklaşan görevler">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Yaklaşan Görevler</h2>
              <p className="panel-subtitle">Teslim tarihine göre en yakın aktif görevler</p>
            </div>
            {tasks.length > 0 && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onNavigate('tasks')}
              >
                Tümünü Gör
              </button>
            )}
          </div>

          {upcomingTasks.length === 0 ? (
            <EmptyState
              title="Yaklaşan aktif görev yok"
              description="Devam eden tüm görevlerinizi tamamladınız veya henüz görev eklemediniz."
              actionLabel="Yeni Görev Ekle"
              onAction={onOpenNewTask}
            />
          ) : (
            <div className="task-list">
              {upcomingTasks.map((task) => (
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
        </section>

        <aside className="panel" aria-label="Derslere göre görev dağılımı">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Ders Dağılımı</h2>
              <p className="panel-subtitle">Ders bazında aktif görev yoğunluğu</p>
            </div>
          </div>

          {sortedCourses.length === 0 ? (
            <p className="panel-subtitle">Görev eklendikçe ders listesi burada oluşacaktır.</p>
          ) : (
            <div className="course-breakdown-list">
              {sortedCourses.map(([courseName, counts]) => (
                <div key={courseName} className="course-breakdown-item">
                  <span className="course-breakdown-name" title={courseName}>
                    {courseName}
                  </span>
                  <span className="course-breakdown-count">
                    {counts.active} aktif / {counts.total}
                  </span>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
