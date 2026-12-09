import React, { useEffect, useState } from 'react';
import { SUGGESTED_COURSES } from '../Interfaces/taskTypes';
import { getLocalDateString, parseLocalDate } from '../Services/taskHelpers';

/**
 * @typedef {import('../Interfaces/taskTypes').Task} Task
 * @typedef {import('../Interfaces/taskTypes').TaskFormData} TaskFormData
 */

/**
 * Yeni görev oluşturma ve mevcut görevi düzenleme modalı.
 * @param {Object} props
 * @param {boolean} props.isOpen
 * @param {Task | null} props.editingTask
 * @param {string[]} props.existingCourses
 * @param {() => void} props.onClose
 * @param {(formData: TaskFormData) => void} props.onSubmit
 */
export default function TaskFormModal({
  isOpen,
  editingTask,
  existingCourses,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState(
    /** @type {TaskFormData} */ ({
      title: '',
      course: '',
      description: '',
      dueDate: getLocalDateString(2),
      priority: 'medium',
      status: 'in_progress',
    })
  );
  const [errors, setErrors] = useState(/** @type {{ title?: string, dueDate?: string }} */ ({}));

  useEffect(() => {
    if (!isOpen) return;

    if (editingTask) {
      setFormData({
        title: editingTask.title,
        course: editingTask.course,
        description: editingTask.description || '',
        dueDate: editingTask.dueDate,
        priority: editingTask.priority,
        status: editingTask.status,
      });
    } else {
      setFormData({
        title: '',
        course: '',
        description: '',
        dueDate: getLocalDateString(2),
        priority: 'medium',
        status: 'in_progress',
      });
    }
    setErrors({});
  }, [isOpen, editingTask]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const courseOptions = Array.from(new Set([...existingCourses, ...SUGGESTED_COURSES]));

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    /** @type {{ title?: string, dueDate?: string }} */
    const nextErrors = {};
    if (!formData.title.trim()) {
      nextErrors.title = 'Görev başlığı boş bırakılamaz.';
    }
    if (!formData.dueDate || !parseLocalDate(formData.dueDate)) {
      nextErrors.dueDate = 'Lütfen geçerli bir son teslim tarihi seçin.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      ...formData,
      title: formData.title.trim(),
      course: formData.course.trim() || 'Genel',
      description: formData.description.trim(),
    });
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="task-modal-title" className="modal-title">
            {editingTask ? 'Görevi Düzenle' : 'Yeni Görev Ekle'}
          </h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Pencereyi kapat"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="task-title" className="form-label">
                Görev Başlığı<span className="required-mark">*</span>
              </label>
              <input
                id="task-title"
                type="text"
                className={`input ${errors.title ? 'has-error' : ''}`}
                placeholder="Örn: Veri Yapıları Lab 3 Ödevi"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                maxLength={120}
                autoFocus
              />
              {errors.title && <span className="form-error">{errors.title}</span>}
            </div>

            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="task-course" className="form-label">
                  Ders / Kategori
                </label>
                <input
                  id="task-course"
                  type="text"
                  list="course-suggestions"
                  className="input"
                  placeholder="Örn: Lineer Cebir"
                  value={formData.course}
                  onChange={(e) => handleChange('course', e.target.value)}
                  maxLength={60}
                />
                <datalist id="course-suggestions">
                  {courseOptions.map((courseName) => (
                    <option key={courseName} value={courseName} />
                  ))}
                </datalist>
              </div>

              <div className="form-field">
                <label htmlFor="task-due-date" className="form-label">
                  Son Teslim Tarihi<span className="required-mark">*</span>
                </label>
                <input
                  id="task-due-date"
                  type="date"
                  className={`input ${errors.dueDate ? 'has-error' : ''}`}
                  value={formData.dueDate}
                  onChange={(e) => handleChange('dueDate', e.target.value)}
                />
                {errors.dueDate && <span className="form-error">{errors.dueDate}</span>}
              </div>
            </div>

            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="task-priority" className="form-label">
                  Öncelik
                </label>
                <select
                  id="task-priority"
                  className="select"
                  value={formData.priority}
                  onChange={(e) => handleChange('priority', e.target.value)}
                >
                  <option value="low">Düşük</option>
                  <option value="medium">Orta</option>
                  <option value="high">Yüksek</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="task-status" className="form-label">
                  Durum
                </label>
                <select
                  id="task-status"
                  className="select"
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  <option value="in_progress">Devam Ediyor</option>
                  <option value="completed">Tamamlandı</option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="task-description" className="form-label">
                Açıklama / Notlar
              </label>
              <textarea
                id="task-description"
                className="textarea"
                rows={3}
                placeholder="Teslim edilecek dosyalar, konu başlıkları veya kısa hatırlatmalar..."
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                maxLength={500}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Vazgeç
            </button>
            <button type="submit" className="btn btn-primary">
              {editingTask ? 'Değişiklikleri Kaydet' : 'Görevi Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
