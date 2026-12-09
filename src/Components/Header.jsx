import React from 'react';

/**
 * Sayfa üst başlığı ve yeni görev ekleme düğmesi.
 * @param {Object} props
 * @param {string} props.title
 * @param {string} props.subtitle
 * @param {() => void} props.onOpenNewTask
 * @param {() => void} props.onOpenMenu
 */
export default function Header({ title, subtitle, onOpenNewTask, onOpenMenu }) {
  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onOpenMenu}
          aria-label="Menüyü aç"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12h18" />
            <path d="M3 6h18" />
            <path d="M3 18h18" />
          </svg>
        </button>
        <div className="header-title-group">
          <h1 className="header-title">{title}</h1>
          <p className="header-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="header-actions">
        <button type="button" className="btn btn-primary" onClick={onOpenNewTask}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
          <span>
            Yeni <span className="btn-label-desktop">Görev</span>
          </span>
        </button>
      </div>
    </header>
  );
}
