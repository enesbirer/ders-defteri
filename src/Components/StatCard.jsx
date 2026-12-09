import React from 'react';

/**
 * Özet metrik kartı.
 * @param {Object} props
 * @param {string} props.label
 * @param {number | string} props.value
 * @param {string} props.hint
 * @param {'neutral' | 'sage' | 'terracotta'} [props.tone='neutral']
 * @param {React.ReactNode} props.icon
 */
export default function StatCard({ label, value, hint, tone = 'neutral', icon }) {
  const toneClass = tone === 'sage' ? 'tone-sage' : tone === 'terracotta' ? 'tone-terracotta' : '';

  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        <span className={`stat-icon ${toneClass}`} aria-hidden="true">
          {icon}
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-hint">{hint}</div>
    </article>
  );
}
