/* ============================================================
   Certifications section (home page)
   Reads window.ACHIEVEMENT_DATA and pulls every entry whose
   category is Certificate / Certification. The section hides
   itself entirely when there is nothing to show.
   Optional per-entry fields used here:
     issuer  — who issued it (e.g. "Google", "UMK")
     link    — credential / verification URL
   ============================================================ */
(() => {
  'use strict';

  const section = document.getElementById('certifications');
  const grid = document.getElementById('certGrid');
  if (!section || !grid) return;

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const data = window.ACHIEVEMENT_DATA || { achievements: [] };
  const CERT_CATS = ['certificate', 'certification', 'certified'];

  const certs = (data.achievements || [])
    .filter((e) => CERT_CATS.includes(String(e.category || '').toLowerCase())
                 || CERT_CATS.includes(String(e.category || '').toLowerCase().replace(/s$/, '')))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  if (!certs.length) return;           // nothing published yet → keep it hidden

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const fmtDate = (d) => {
    const t = Date.parse((d || '') + 'T00:00:00');
    if (Number.isNaN(t)) return d || '';
    const dt = new Date(t);
    return `${MONTHS[dt.getMonth()]} ${dt.getFullYear()}`;
  };

  const safeUrl = (u) => {
    try {
      const url = new URL(u);
      return (url.protocol === 'http:' || url.protocol === 'https:') ? url.href : '';
    } catch (e) { return ''; }
  };

  /* ── lightbox for certificate images ────────────────── */
  let lb = null;
  const closeLb = () => {
    if (!lb) return;
    lb.remove();
    lb = null;
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e) => { if (e.key === 'Escape') closeLb(); };

  function lightbox(src, alt) {
    if (lb) return;
    lb = el('div', 'cert-lightbox');
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', alt || 'Certificate');

    const img = new Image();
    img.src = src;
    img.alt = alt || '';
    lb.appendChild(img);

    const close = el('button', 'cert-lb-close', '\u00d7');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.addEventListener('click', closeLb);
    lb.appendChild(close);

    lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
    document.body.appendChild(lb);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    close.focus();
  }

  certs.forEach((c) => {
    const card = el('article', 'cert-card');

    if (c.image) {
      const shot = el('div', 'cert-shot');
      const img = new Image();
      img.src = c.image;
      img.alt = c.title ? `${c.title} certificate` : 'Certificate';
      img.loading = 'lazy';
      shot.appendChild(img);
      shot.addEventListener('click', () => lightbox(c.image, img.alt));
      card.appendChild(shot);
    } else {
      const mark = el('span', 'cert-mark');
      mark.setAttribute('aria-hidden', 'true');
      mark.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5.5"/><path d="M8.2 13.6 7 21l5-2.6L17 21l-1.2-7.4"/></svg>';
      card.appendChild(mark);
    }

    const body = el('div', 'cert-body');
    body.appendChild(el('h3', null, c.title || 'Certification'));

    const issuer = c.issuer || (Array.isArray(c.tags) && c.tags[0]) || '';
    const meta = [issuer, fmtDate(c.date)].filter(Boolean).join(' · ');
    if (meta) body.appendChild(el('p', 'cert-meta', meta));

    if (c.description) body.appendChild(el('p', 'cert-desc', c.description));

    const href = safeUrl(c.link || '');
    if (href) {
      const a = el('a', 'cert-link', 'View credential ↗');
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      body.appendChild(a);
    }

    card.appendChild(body);
    grid.appendChild(card);
  });

  section.hidden = false;
})();
