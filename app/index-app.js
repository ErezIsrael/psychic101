// ─── App registry for activity summary ────────────────────
const APPS = [
  { key: 'rv_sessions', label: 'analyzer-rv', icon: '🔮', scoreFn: (arr) => arr.length ? (arr.reduce((s,e) => s + (e.rating||0), 0) / arr.length).toFixed(1) + '⭐' : '—' },
  { key: 'rv_history', label: 'analyzer-random', icon: '🌍', scoreFn: (arr) => arr.length ? (arr.reduce((s,e) => s + (e.rating||0), 0) / arr.length).toFixed(1) + '⭐' : '—' },
  { key: 'partner_history', label: 'analyzer-partner', icon: '👥', scoreFn: (arr) => arr.length ? (arr.reduce((s,e) => s + (e.rating||0), 0) / arr.length).toFixed(1) + '⭐' : '—' },
  { key: 'card_guess_history', label: 'analyzer-card', icon: '🃏', scoreFn: (arr) => arr.length ? Math.round(arr.reduce((s,e) => s + (e.accuracy||0), 0) / arr.length) + '%' : '—' },
  { key: 'zener_history', label: 'analyzer-zener', icon: '⭕', scoreFn: (arr) => arr.length ? Math.round(arr.reduce((s,e) => s + (e.accuracy||0), 0) / arr.length) + '%' : '—' },
  { key: 'dial_history', label: 'analyzer-dial', icon: '🎯', scoreFn: (arr) => arr.length ? (arr.reduce((s,e) => s + (e.towardRatio||0), 0) / arr.length).toFixed(0) + '%' : '—' },
  { key: 'journal_entries', label: 'analyzer-journal', icon: '📓', scoreFn: (arr) => arr.length ? arr.length + ' ' + t('hub-entries') : '—' },
  { key: 'dream_entries', label: 'analyzer-dream', icon: '🌙', scoreFn: (arr) => arr.length ? arr.length + ' ' + t('hub-entries') : '—' },
  { key: 'grounding_history', label: 'analyzer-grounding', icon: '🌳', scoreFn: (arr) => arr.length ? arr.length + ' ' + t('hub-sessions') : '—' },
];

function renderActivity() {
  const list = document.getElementById('activity-list');
  let items = [];

  APPS.forEach(app => {
    const data = loadData(app.key) || [];
    if (!data.length) return;
    const last = data[data.length - 1];
    const dateStr = last.timestamp ? formatDate(last.timestamp) : '—';
    const score = app.scoreFn(data);
    items.push({
      icon: app.icon,
      label: t(app.label),
      count: data.length,
      score: score,
      date: dateStr
    });
  });

  if (!items.length) {
    list.innerHTML = `<div class="card" style="text-align:center;color:var(--text-dim);padding:2rem">
      <div style="font-size:3rem;margin-bottom:1rem">📋</div>
      <div style="font-weight:600;margin-bottom:0.5rem">${t('hub-no-activity-title') || 'No activity yet'}</div>
      <div style="font-size:0.95rem;margin-bottom:1rem">${t('hub-no-activity-desc') || 'Start your first session to see progress here.'}</div>
      <a class="app-link" href="intuition-dice.html" style="display:inline-block;padding:0.5rem 1rem;background:var(--accent);color:white;border-radius:8px;text-decoration:none">${t('hub-no-activity-cta') || 'Start Intuition Dice →'}</a>
    </div>`;
    return;
  }

  list.innerHTML = items.map(item => `
    <div class="activity-item">
      <span class="activity-icon">${item.icon}</span>
      <span class="activity-label">${item.label}</span>
      <span class="activity-score">${item.score}</span>
      <span class="activity-meta">${item.count} ${t('hub-sessions')} · ${item.date}</span>
    </div>
  `).join('');
}

// ─── Hub: app-card "last played" status (v1.11.0) ──────────
function relativeTime(ts) {
  const startOfToday = new Date(); startOfToday.setHours(0, 0, 0, 0);
  const startOfThen = new Date(ts); startOfThen.setHours(0, 0, 0, 0);
  const diffDays = Math.round((startOfToday - startOfThen) / 86400000);
  if (diffDays <= 0) return t('status-today');
  if (diffDays === 1) return t('status-yesterday');
  return t('status-days-ago', { n: diffDays });
}

function renderAppStatus() {
  let last = {};
  try { last = JSON.parse(localStorage.getItem('p101_app_last') || '{}'); } catch (e) {}
  document.querySelectorAll('.app-card').forEach(card => {
    const href = card.getAttribute('href') || '';
    const app = href.replace(/^.*\//, '').replace(/\.html.*$/, '');
    let st = card.querySelector('.app-status');
    if (!st) {
      st = document.createElement('span');
      st.className = 'app-status';
      const link = card.querySelector('.app-link');
      if (link) card.insertBefore(st, link); else card.appendChild(st);
    }
    const ts = last[app];
    if (ts) { st.textContent = '🕐 ' + relativeTime(ts); st.style.display = ''; }
    else { st.style.display = 'none'; }
  });
}

// ─── Hub: prominent streak + practice CTA (v1.11.0) ────────
// Runs after updateStreak() so the count matches the about-card streak
// display. Count-based (not today/yesterday) because updateStreak marks
// lastDate=today on load, which would make a "practiced today" claim unreliable.
function renderStreakCTA() {
  const el = document.getElementById('streak-cta-container');
  if (!el) return;
  const streak = getStreak();
  const msgKey = streak.current > 0 ? 'streak-cta-keep' : 'streak-cta-start';
  const msg = t(msgKey, { n: streak.current || 0 });
  const ctaHref = 'intuition-dice.html?lang=' + encodeURIComponent(getStoredLang());
  el.innerHTML =
    '<div class="streak-cta entrance">' +
    '<span class="streak-cta-msg">' + msg + '</span>' +
    '<a class="streak-cta-btn" href="' + ctaHref + '">' + t('streak-cta-btn') + '</a>' +
    '</div>';
}

// ─── Hub: sticky-offset CSS vars for the category chips ────
function setLayoutVars() {
  const root = document.documentElement;
  const header = document.querySelector('header');
  const chips = document.querySelector('.cat-chips');
  if (header) root.style.setProperty('--header-h', header.offsetHeight + 'px');
  if (chips) root.style.setProperty('--chip-h', chips.offsetHeight + 'px');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('lang-selector').innerHTML = langSelectorHTML();
  applyTranslations();
  renderVersion();
  renderActivity();
  // Phase 1 — Gamification
  updateStreak();
  renderStreak('streak-display');
  renderStreakCTA();
  renderAppStatus();
  setLayoutVars();
  window.addEventListener('resize', setLayoutVars);
  renderDailyChallenge('challenge-container');
  renderTimePrompt('time-prompt-container');
  renderFunFact('fun-fact-container');
  // Phase 3 — Onboarding
  renderOnboarding();
  // Phase 3 — Badge checks
  checkBadges();
  // Accessibility: hide decorative emojis from screen readers
  document.querySelectorAll('.app-icon').forEach(icon => {
    icon.setAttribute('aria-hidden', 'true');
  });
  // Accessibility: add concise aria-labels to app cards
  document.querySelectorAll('.app-card').forEach(card => {
    const titleEl = card.querySelector('.app-title');
    if (titleEl) {
      card.setAttribute('aria-label', 'Open ' + titleEl.textContent.trim());
    }
  });
  // Accessibility: add aria-labels to language selector buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.setAttribute('aria-label', 'Select ' + btn.textContent.trim() + ' language');
  });
  // Append ?lang=XX to all app links so language persists across pages
  document.querySelectorAll('.app-card').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href.endsWith('.html')) {
        const sep = href.includes('?') ? '&' : '?';
        a.setAttribute('href', href + sep + 'lang=' + getStoredLang());
      }
    });
  });
});

// ─── Onboarding: Escape key to dismiss ──────────────────────────────
function dismissOnboarding() {
  const overlay = document.getElementById('onboarding-overlay');
  if (overlay) {
    overlay.remove();
    completeOnboarding();
  }
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const overlay = document.getElementById('onboarding-overlay');
    if (overlay && overlay.querySelector('.onboarding-modal')) {
      dismissOnboarding();
      document.removeEventListener('keydown', dismissOnboarding);
    }
  }
});
