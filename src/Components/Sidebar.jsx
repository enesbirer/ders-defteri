import React from 'react';

/**
 * @typedef {import('../Interfaces/taskTypes').PageRoute} PageRoute
 */

/**
 * Sol gezinme çubuğu bileşeni. Masaüstünde sabit, mobilde açılır çekmece olarak çalışır.
 * @param {Object} props
 * @param {PageRoute} props.activePage
 * @param {(page: PageRoute) => void} props.onNavigate
 * @param {number} props.inProgressCount
 * @param {number} props.completedCount
 * @param {number} props.totalCount
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose
 */
export default function Sidebar({
  activePage,
  onNavigate,
  inProgressCount,
  completedCount,
  totalCount,
  isOpen,
  onClose,
}) {
  const navItems = [
    {
      id: /** @type {PageRoute} */ ('dashboard'),
      label: 'Genel Bakış',
      badge: null,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="9" rx="1.5" />
          <rect x="14" y="3" width="7" height="5" rx="1.5" />
          <rect x="14" y="12" width="7" height="9" rx="1.5" />
          <rect x="3" y="16" width="7" height="5" rx="1.5" />
        </svg>
      ),
    },
    {
      id: /** @type {PageRoute} */ ('tasks'),
      label: 'Tüm Görevler',
      badge: totalCount,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6h11" />
          <path d="M9 12h11" />
          <path d="M9 18h11" />
          <path d="M4 6h.01" />
          <path d="M4 12h.01" />
          <path d="M4 18h.01" />
        </svg>
      ),
    },
    {
      id: /** @type {PageRoute} */ ('completed'),
      label: 'Tamamlananlar',
      badge: completedCount,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
    },
  ];

  const handleSelect = (page) => {
    onNavigate(page);
    onClose();
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'is-open' : ''}`} aria-label="Ana menü">
        <div className="sidebar-top">
          <div className="brand-box">
            <div className="brand-identity">
              <div className="brand-mark" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                  <path d="M9 7h6" />
                  <path d="M9 11h4" />
                </svg>
              </div>
              <div>
                <div className="brand-name">Ders Defteri</div>
                <div className="brand-subtitle">Öğrenci Görev Takibi</div>
              </div>
            </div>
            <button
              type="button"
              className="sidebar-close-btn"
              onClick={onClose}
              aria-label="Menüyü kapat"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="sidebar-nav">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="nav-item-left">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== null && <span className="nav-badge">{item.badge}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-footer">
          <span className="sidebar-summary-label">Dönem Özeti</span>
          <p className="sidebar-summary-text">
            {inProgressCount === 0
              ? 'Bekleyen aktif göreviniz yok. Yeni bir ders görevi ekleyebilirsiniz.'
              : `${inProgressCount} devam eden, ${completedCount} tamamlanmış göreviniz bulunuyor.`}
          </p>
        </div>
      </aside>
    </>
  );
}
