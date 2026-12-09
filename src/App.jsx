import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Sidebar from './Components/Sidebar';
import Header from './Components/Header';
import TaskFormModal from './Components/TaskFormModal';
import ConfirmDialog from './Components/ConfirmDialog';
import Toast from './Components/Toast';
import DashboardPage from './Pages/DashboardPage';
import TasksPage from './Pages/TasksPage';
import CompletedPage from './Pages/CompletedPage';
import {
  applyTaskUpdates,
  buildNewTask,
  loadTasks,
  saveTasks,
} from './Services/storageService';
import { extractUniqueCourses } from './Services/taskHelpers';

/**
 * @typedef {import('./Interfaces/taskTypes').Task} Task
 * @typedef {import('./Interfaces/taskTypes').TaskFormData} TaskFormData
 * @typedef {import('./Interfaces/taskTypes').PageRoute} PageRoute
 * @typedef {import('./Interfaces/taskTypes').ToastMessage} ToastMessage
 */

const PAGE_METADATA = {
  dashboard: {
    title: 'Genel Bakış',
    subtitle: 'Ders görevleriniz, yaklaşan teslim tarihleri ve genel ilerlemeniz',
  },
  tasks: {
    title: 'Görevler',
    subtitle: 'Tüm ödev, sınav ve çalışma görevlerinizi tek yerden yönetin',
  },
  completed: {
    title: 'Tamamlanan Görevler',
    subtitle: 'Bitirdiğiniz ders görevlerinin arşivi',
  },
};

export default function App() {
  const [{ initialTasks, recoveredFromCorruption, needsSave }] = useState(() => {
    const result = loadTasks();
    return {
      initialTasks: result.tasks,
      recoveredFromCorruption: result.recoveredFromCorruption,
      needsSave: result.needsSave,
    };
  });
  const [tasks, setTasks] = useState(/** @type {Task[]} */ (initialTasks));
  const recoveryNotifiedRef = useRef(false);
  const [activePage, setActivePage] = useState(/** @type {PageRoute} */ ('dashboard'));
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(/** @type {Task | null} */ (null));
  const [taskToDelete, setTaskToDelete] = useState(/** @type {Task | null} */ (null));
  const [toasts, setToasts] = useState(/** @type {ToastMessage[]} */ ([]));

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);

    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3500);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    if (needsSave) {
      saveTasks(initialTasks);
    }
    if (recoveredFromCorruption && !recoveryNotifiedRef.current) {
      recoveryNotifiedRef.current = true;
      showToast(
        'Kayıtlı verilerde bozulma tespit edildi; güvenli varsayılan veriler yüklendi.',
        'warning'
      );
    }
  }, [initialTasks, needsSave, recoveredFromCorruption, showToast]);

  const persistTasks = useCallback(
    (nextTasks) => {
      setTasks(nextTasks);
      const saved = saveTasks(nextTasks);
      if (!saved) {
        showToast('Değişiklikler tarayıcı belleğine kaydedilemedi.', 'error');
      }
    },
    [showToast]
  );

  const handleOpenNewTask = () => {
    setEditingTask(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditTask = (task) => {
    setEditingTask(task);
    setIsFormModalOpen(true);
  };

  const handleCloseFormModal = () => {
    setIsFormModalOpen(false);
    setEditingTask(null);
  };

  /**
   * @param {TaskFormData} formData
   */
  const handleSaveTask = (formData) => {
    if (editingTask) {
      const updated = tasks.map((item) =>
        item.id === editingTask.id ? applyTaskUpdates(item, formData) : item
      );
      persistTasks(updated);
      showToast('Görev bilgileri güncellendi.', 'success');
    } else {
      const newTask = buildNewTask(formData);
      persistTasks([newTask, ...tasks]);
      showToast('Yeni görev eklendi.', 'success');
    }
    handleCloseFormModal();
  };

  const handleToggleTaskStatus = (taskId) => {
    let becameCompleted = false;
    const updated = tasks.map((item) => {
      if (item.id !== taskId) return item;
      const nextStatus = item.status === 'completed' ? 'in_progress' : 'completed';
      becameCompleted = nextStatus === 'completed';
      return {
        ...item,
        status: nextStatus,
        updatedAt: new Date().toISOString(),
      };
    });

    persistTasks(updated);
    showToast(
      becameCompleted
        ? 'Görev tamamlandı olarak işaretlendi.'
        : 'Görev devam ediyor durumuna alındı.',
      'info'
    );
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) return;
    const filtered = tasks.filter((item) => item.id !== taskToDelete.id);
    persistTasks(filtered);
    setTaskToDelete(null);
    showToast('Görev silindi.', 'info');
  };

  const existingCourses = useMemo(() => extractUniqueCourses(tasks), [tasks]);
  const completedCount = useMemo(
    () => tasks.filter((task) => task.status === 'completed').length,
    [tasks]
  );
  const inProgressCount = tasks.length - completedCount;

  const pageMeta = PAGE_METADATA[activePage];

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        inProgressCount={inProgressCount}
        completedCount={completedCount}
        totalCount={tasks.length}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="app-main">
        <Header
          title={pageMeta.title}
          subtitle={pageMeta.subtitle}
          onOpenNewTask={handleOpenNewTask}
          onOpenMenu={() => setIsSidebarOpen(true)}
        />

        <main className="page-content">
          {activePage === 'dashboard' && (
            <DashboardPage
              tasks={tasks}
              onToggleStatus={handleToggleTaskStatus}
              onEditTask={handleOpenEditTask}
              onRequestDelete={setTaskToDelete}
              onOpenNewTask={handleOpenNewTask}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'tasks' && (
            <TasksPage
              tasks={tasks}
              onToggleStatus={handleToggleTaskStatus}
              onEditTask={handleOpenEditTask}
              onRequestDelete={setTaskToDelete}
              onOpenNewTask={handleOpenNewTask}
            />
          )}

          {activePage === 'completed' && (
            <CompletedPage
              tasks={tasks}
              onToggleStatus={handleToggleTaskStatus}
              onEditTask={handleOpenEditTask}
              onRequestDelete={setTaskToDelete}
              onNavigate={setActivePage}
            />
          )}
        </main>
      </div>

      <TaskFormModal
        isOpen={isFormModalOpen}
        editingTask={editingTask}
        existingCourses={existingCourses}
        onClose={handleCloseFormModal}
        onSubmit={handleSaveTask}
      />

      <ConfirmDialog
        isOpen={Boolean(taskToDelete)}
        title="Görevi Sil"
        message="Bu görevi silmek istediğinizden emin misiniz? Bu işlem geri alınamaz."
        targetLabel={taskToDelete?.title}
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
