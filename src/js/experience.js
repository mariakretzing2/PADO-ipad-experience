const Experience = (() => {
  let currentPeriod = '1month';
  let dcName = null;

  // ── DOM refs ────────────────────────────────────────────────
  const $ = id => document.getElementById(id);
  const els = {};

  function cacheEls() {
    [
      'val-pue', 'val-temp', 'val-gpu', 'val-power',
      'recs-badge', 'btn-recs-label',
      'stat-value', 'stat-power-change', 'stat-recs-accepted', 'stat-util',
      'recs-list', 'panel-recs', 'panel-recs-sub',
      'panel-rec-detail', 'detail-title', 'detail-desc', 'detail-status-badge',
      'detail-savings', 'detail-impact', 'detail-reasoning', 'detail-risks',
      'backdrop', 'touch-hint', 'btn-recs', 'btn-close-recs', 'btn-close-detail',
      'dc-name',
    ].forEach(id => { els[id] = $(id); });
  }

  // ── KPI bar ─────────────────────────────────────────────────
  function renderKPIs() {
    const dc = DataStore.getDC(dcName);
    const k = dc.operationalKPIs;
    const it = dc.itMetrics;

    els['val-pue'].textContent   = k.pue.toFixed(2);
    els['val-temp'].textContent  = `${k.facilityTemp}°F`;
    els['val-gpu'].textContent   = `${it.gpuUtil}%`;
    els['val-power'].textContent = dc.powerAllotted;
    els['dc-name'].textContent   = dc.name;
  }

  // ── Time-period stats ────────────────────────────────────────
  function renderPeriodStats(period) {
    const stats = DataStore.getPeriodStats(dcName, period);
    if (!stats) return;

    animateCount(els['stat-value'],        0, stats.valueRealized,            v => `$${Math.round(v).toLocaleString()}`);
    animateCount(els['stat-power-change'], 0, stats.power.change,             v => `+${v.toFixed(1)}%`);
    animateCount(els['stat-recs-accepted'],0, stats.recommendationsAccepted,  v => String(Math.round(v)));
    animateCount(els['stat-util'],         0, stats.overall.value,            v => `+${Math.round(v)}%`);
  }

  function animateCount(el, from, to, fmt, duration = 700) {
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (to - from) * ease);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ── Recommendations list ─────────────────────────────────────
  function renderRecommendations() {
    const list = DataStore.getRecommendations(dcName);

    els['recs-badge'].textContent   = list.length;
    els['btn-recs-label'].textContent = `Recommendations`;
    els['panel-recs-sub'].textContent = `${list.length} active optimizations for ${dcName || 'your data center'}`;

    els['recs-list'].innerHTML = list.map((rec, i) => `
      <div class="rec-card" data-index="${i}">
        <div class="rec-card-top">
          <span class="rec-card-title">${rec.title}</span>
          <span class="status-badge ${rec.status}">${rec.status}</span>
        </div>
        <p class="rec-card-desc">${rec.description}</p>
        <div class="rec-card-footer">
          <span class="rec-savings">${rec.savingsMin} – ${rec.savingsMax}</span>
          <span class="rec-impact">${rec.impact}</span>
          <span class="rec-chevron">›</span>
        </div>
      </div>
    `).join('');

    // Tap rec card → detail sheet
    els['recs-list'].addEventListener('click', e => {
      const card = e.target.closest('.rec-card');
      if (!card) return;
      openDetail(list[parseInt(card.dataset.index, 10)]);
    });
  }

  // ── Detail sheet ─────────────────────────────────────────────
  function openDetail(rec) {
    els['detail-title'].textContent       = rec.title;
    els['detail-desc'].textContent        = rec.description;
    els['detail-status-badge'].textContent = rec.status;
    els['detail-status-badge'].className  = `status-badge ${rec.status}`;
    els['detail-savings'].textContent     = `${rec.savingsMin} – ${rec.savingsMax}`;
    els['detail-impact'].textContent      = rec.impact;

    els['detail-reasoning'].innerHTML = rec.reasoning.map(r => `<li>${r}</li>`).join('');
    els['detail-risks'].innerHTML     = rec.risks.map(r => `<li>${r}</li>`).join('');

    els['panel-rec-detail'].classList.add('open');
  }

  function closeDetail() {
    els['panel-rec-detail'].classList.remove('open');
  }

  // ── Panel open/close ─────────────────────────────────────────
  function openRecsPanel() {
    els['panel-recs'].classList.add('open');
    els['backdrop'].classList.add('visible');
  }

  function closeRecsPanel() {
    els['panel-recs'].classList.remove('open');
    closeDetail();
    els['backdrop'].classList.remove('visible');
  }

  // ── Period buttons ───────────────────────────────────────────
  function bindPeriodButtons() {
    document.querySelectorAll('.period-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentPeriod = btn.dataset.period;
        renderPeriodStats(currentPeriod);
      });
    });
  }

  // ── Touch hint (hide after first interaction with viewer) ────
  function bindTouchHint() {
    let hidden = false;
    function hide() {
      if (hidden) return;
      hidden = true;
      els['touch-hint'].classList.add('hidden');
    }
    // Hide after 5s automatically, or on first touch
    setTimeout(hide, 5000);
    document.getElementById('viewer-3d').addEventListener('load', () => {
      setTimeout(hide, 3000);
    });
  }

  // ── Init ─────────────────────────────────────────────────────
  function init() {
    cacheEls();
    dcName = DataStore.getDC().name;

    renderKPIs();
    renderPeriodStats(currentPeriod);
    renderRecommendations();
    bindPeriodButtons();
    bindTouchHint();

    els['btn-recs'].addEventListener('click',       openRecsPanel);
    els['btn-close-recs'].addEventListener('click', closeRecsPanel);
    els['btn-close-detail'].addEventListener('click', closeDetail);
    els['backdrop'].addEventListener('click',       closeRecsPanel);
  }

  return { init };
})();
