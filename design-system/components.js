/**
 * VidyaVerse Reusable UI Components
 * TactileCard, OfflinePill, ProgressRing, QuizModal
 */

/**
 * Escapes HTML to safely render user/curriculum strings.
 */
export function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * TactileCard: Thick-bordered, physical card with optional interactive elevation.
 */
export function TactileCard({
  title = '',
  subtitle = '',
  badgeHtml = '',
  bodyHtml = '',
  footerHtml = '',
  interactive = false,
  warm = false,
  className = '',
  attrs = '',
}) {
  const classes = [
    'tactile-card',
    interactive ? 'tactile-card--interactive' : '',
    warm ? 'tactile-card--warm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return `
    <article class="${classes}" ${attrs}>
      ${(title || badgeHtml) ? `
        <header style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:12px;">
          <div>
            ${title ? `<h3 class="font-heading" style="font-size:1.2rem; font-weight:800;">${escapeHtml(title)}</h3>` : ''}
            ${subtitle ? `<p style="margin:4px 0 0; color:var(--ink-secondary); font-size:0.95rem;">${escapeHtml(subtitle)}</p>` : ''}
          </div>
          ${badgeHtml}
        </header>
      ` : ''}
      ${bodyHtml}
      ${footerHtml ? `<footer style="margin-top:16px;">${footerHtml}</footer>` : ''}
    </article>
  `;
}

/**
 * OfflinePill: Botanical Emerald badge indicating offline-ready status or hotspot sync.
 */
export function OfflinePill({ label = 'Offline Ready', sizeMb = '', variant = 'emerald' }) {
  const icon = variant === 'emerald'
    ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
    : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';

  const text = sizeMb ? `${escapeHtml(label)} · ${escapeHtml(sizeMb)}` : escapeHtml(label);
  return `<span class="pill-badge pill-badge--${variant}">${icon}<span>${text}</span></span>`;
}

/**
 * ProgressRing: SVG circular mastery indicator.
 */
export function ProgressRing({ percent = 0, size = 56, stroke = 6, color = 'var(--accent-emerald)', label = '' }) {
  const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (clamped / 100) * circ;

  return `
    <div style="display:inline-flex; align-items:center; gap:8px;" title="${clamped}%">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform: rotate(-90deg);">
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#E7E5E4" stroke-width="${stroke}" />
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}"
          stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" stroke-linecap="round" />
        <text x="50%" y="50%" text-anchor="middle" dy=".35em"
          style="transform: rotate(90deg); transform-origin: center; font-family: var(--font-heading); font-weight:800; font-size:${Math.round(size * 0.24)}px; fill: var(--ink-primary);">
          ${clamped}%
        </text>
      </svg>
      ${label ? `<span style="font-size:0.85rem; font-weight:700; color:var(--ink-secondary);">${escapeHtml(label)}</span>` : ''}
    </div>
  `;
}

/**
 * QuizModal: Reusable tactile modal for 2D quiz review or quick concept check.
 */
export function QuizModal({ isOpen, title, contentHtml, onCloseId = 'close-quiz-modal' }) {
  if (!isOpen) return '';
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:16px;">
          <h2 class="font-heading" style="font-size:1.3rem; font-weight:800;">${escapeHtml(title)}</h2>
          <button id="${onCloseId}" class="btn-tactile btn-tactile--neutral" style="min-height:48px; padding:8px 14px;" aria-label="Close">✕</button>
        </div>
        ${contentHtml}
      </div>
    </div>
  `;
}
