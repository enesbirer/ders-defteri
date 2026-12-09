import React from 'react';

/**
 * @typedef {import('../Interfaces/taskTypes').ToastMessage} ToastMessage
 */

/**
 * Ekranın sağ alt köşesinde gösterilen kısa durum bildirimleri.
 * @param {Object} props
 * @param {ToastMessage[]} props.toasts
 * @param {(id: string) => void} props.onDismiss
 */
export default function Toast({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item toast-${toast.type}`} role="status">
          <span>{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => onDismiss(toast.id)}
            aria-label="Bildirimi kapat"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
