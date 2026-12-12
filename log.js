/* ============================================================
   Achievement log — rendering
   Reads window.ACHIEVEMENT_DATA (data/achievements.js)
   A local draft saved by admin.html is shown in preference,
   so you can preview entries before publishing.
   ============================================================ */
(() => {
  'use strict';

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DRAFT_KEY = 'nh-achievements-draft-v1';

  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* ── Data: published file + local draft ──────────────── */
  function loadData() {
    const base = window.ACHIEVEMENT_DATA || { profile: {}, achievements: [] };
    let draft = null;
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) draft = JSON.parse(raw);
    } catch (e) { /* ignore a broken draft */ }

    if (!draft || !Array.isArray(draft.achievements)) return base;

    // Keep browser-only edits, but include anything published after this draft
    // was saved so a stale local copy cannot hide newer links or achievements.
    const draftProfile = draft.profile || {};
    const profile = { ...base.profile, ...draftProfile };
    const draftLinks = Array.isArray(draftProfile.links) ? draftProfile.links : [];
    const publishedLinks = Array.isArray(base.profile.links) ? base.profile.links : [];
    // Published links take precedence by label so an older browser draft
    // cannot keep showing a superseded URL (for example, a previous LinkedIn).
    profile.links = draftLinks.filter((existing) =>
      !publishedLinks.some((link) => link.label === existing.label)
    ).concat(publishedLinks);

    const entryKey = (entry) => entry.id || `${entry.title || ''}|${entry.date || ''}`;
    const draftKeys = new Set(draft.achievements.map(entryKey));
    const newlyPublished = (base.achievements || []).filter((entry) => !draftKeys.has(entryKey(entry)));

    return {
      profile,
      achievements: draft.achievements.concat(newlyPublished)
    };
  }

  const data = loadData();
  const entries = (data.achievements || []).slice();

  /* ── Profile ─────────────────────────────────────────── */
  function renderProfile() {
    const p = data.profile || {};

    if (p.name) {
      $('#profileName').textContent = p.name;
      const initials = p.name.split(/\s+/).filter(Boolean).slice(0, 2)
        .map((w) => w[0]).join('').toUpperCase();
      $('#profileInitials').textContent = initials || 'NH';
      document.title = `Achievement Log — ${p.name}`;
    }
    if (p.headline) $('#profileHeadline').textContent = p.headline;
    if (p.bio) $('#profileBio').textContent = p.bio;

    if (p.photo) {
      const img = new Image();
      img.src = p.photo;
      img.alt = p.name || '';
      const box = $('#profilePhoto');
      box.innerHTML = '';
      box.appendChild(img);
      box.removeAttribute('aria-hidden');
    }

    const facts = $('#profileFacts');
    facts.innerHTML = '';
    (p.facts || []).forEach((f) => {
      if (!f || !f.label) return;
      const li = el('li');
      li.appendChild(el('span', null, f.label));
      li.appendChild(el('b', null, f.value || '—'));
      facts.appendChild(li);
    });

    const links = $('#profileLinks');
    links.innerHTML = '';
    (p.links || []).forEach((l) => {
      if (!l || !l.url) return;
      const a = el('a', null, l.label || l.url);
      a.href = l.url;
      a.target = '_blank';
      a.rel = 'noopener';
      links.appendChild(a);
    });
  }

  /* ── Sorting helpers ─────────────────────────────────── */
  const ts = (d) => {
    const t = Date.parse((d || '') + 'T00:00:00');
    return Number.isNaN(t) ? 0 : t;
  };
  const fmtDate = (d) => {
    const t = Date.parse((d || '') + 'T00:00:00');
    if (Number.isNaN(t)) return d || '';
    const dt = new Date(t);
    return `${dt.getDate()} ${MONTHS[dt.getMonth()]} ${dt.getFullYear()}`;
  };
  const safeUrl = (u) => {
    try {
      const url = new URL(u);
      return (url.protocol === 'http:' || url.protocol === 'https:') ? url.href : '';
    } catch (e) { return ''; }
  };
  const yearOf = (d) => {
    const m = /^(\d{4})/.exec(d || '');
    return m ? m[1] : 'Undated';
  };

  entries.sort((a, b) => ts(b.date) - ts(a.date));

  /* ── Filters ─────────────────────────────────────────── */
  const CATS = ['Award', 'Certificate', 'Competition', 'Academic', 'Project'];
  const present = CATS.filter((c) => entries.some((e) => e.category === c));
  const extra = [...new Set(entries.map((e) => e.category).filter((c) => c && !CATS.includes(c)))];
  let activeFilter = 'All';

  function renderFilters() {
    const box = $('#filters');
    box.innerHTML = '';
    const all = ['All', ...present, ...extra];

    all.forEach((cat) => {
      const n = cat === 'All' ? entries.length : entries.filter((e) => e.category === cat).length;
      const b = el('button', 'filter');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(cat === activeFilter));
      b.appendChild(document.createTextNode(cat));
      b.appendChild(el('span', 'n', String(n)));
      b.addEventListener('click', () => {
        activeFilter = cat;
        renderFilters();
        renderLog();
      });
      box.appendChild(b);
    });
  }

  /* ── Log ─────────────────────────────────────────────── */
  function renderLog() {
    const body = $('#logBody');
    const empty = $('#logEmpty');
    body.innerHTML = '';

    const list = activeFilter === 'All'
      ? entries
      : entries.filter((e) => e.category === activeFilter);

    $('#logCount').textContent = `${list.length} ${list.length === 1 ? 'entry' : 'entries'}` +
      (activeFilter === 'All' ? '' : ` · ${activeFilter}`);

    if (!list.length) {
      empty.textContent = activeFilter === 'All'
        ? 'No achievement entries yet.'
        : `No entries in ${activeFilter} yet.`;
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    let currentYear = null;
    let group = null;

    list.forEach((e) => {
      const y = yearOf(e.date);
      if (y !== currentYear) {
        currentYear = y;
        group = el('div', 'year-group');
        const label = el('div', 'year-label');
        label.appendChild(document.createTextNode(y));
        const count = list.filter((x) => yearOf(x.date) === y).length;
        label.appendChild(el('small', null, `${count} ${count === 1 ? 'entry' : 'entries'}`));
        group.appendChild(label);
        body.appendChild(group);
      }

      const art = el('article', 'entry');

      const when = el('div', 'entry-when');
      when.appendChild(el('span', 'entry-date', fmtDate(e.date)));
      if (e.category) {
        const c = el('span', 'entry-cat', e.category);
        c.dataset.cat = e.category;
        when.appendChild(c);
      }
      art.appendChild(when);

      const main = el('div', 'entry-body');
      main.appendChild(el('h3', null, e.title || 'Untitled entry'));
      if (e.description) main.appendChild(el('p', null, e.description));

      if (Array.isArray(e.tags) && e.tags.length) {
        const ul = el('ul', 'entry-tags');
        e.tags.forEach((t) => { if (t) ul.appendChild(el('li', null, t)); });
        main.appendChild(ul);
      }

      const href = safeUrl(e.link || '');
      if (href) {
        const label = /github\.com/i.test(href) ? 'View repository \u2197'
          : (e.category === 'Certificate' ? 'View credential \u2197' : 'Open link \u2197');
        const a = el('a', 'entry-link', label);
        a.href = href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        main.appendChild(a);
      }

      if (e.image) {
        const wrap = el('div', 'entry-photo');
        const img = new Image();
        img.src = e.image;
        img.alt = e.title || 'Achievement photo';
        img.loading = 'lazy';
        wrap.appendChild(img);
        wrap.addEventListener('click', () => openLightbox(e.image, img.alt));
        main.appendChild(wrap);
      }

      art.appendChild(main);
      group.appendChild(art);
    });
  }

  /* ── Lightbox ────────────────────────────────────────── */
  const lb = $('#lightbox');
  const lbImg = $('#lbImg');

  function openLightbox(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lb.hidden = true;
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  $('#lbClose').addEventListener('click', closeLightbox);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lb.hidden) closeLightbox();
  });

  /* ── Nav (same behaviour as the home page) ───────────── */
  const nav = $('#nav');
  const toggle = $('#navToggle');
  const links = $('#navLinks');

  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  $('#year').textContent = new Date().getFullYear();

  renderProfile();
  renderFilters();
  renderLog();
})();
