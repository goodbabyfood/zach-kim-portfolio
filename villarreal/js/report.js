// ── MODAL ─────────────────────────────────────────────────────────────────
const modalBackdrop = document.getElementById('modal-backdrop');
const mapContainerEl = document.getElementById('map-container');
const headerEl = document.getElementById('header');
const legendEl = document.getElementById('legend');

function openModal(market) {
  document.removeEventListener('keydown', handleEscape);
  handleMarkerLeave();
  populateModal(market);
  modalBackdrop.style.display = 'flex';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { modalBackdrop.classList.add('open'); });
  });
  setTimeout(() => { document.getElementById('modal-card').focus(); }, 210);
  mapContainerEl.style.filter = 'blur(4px)';
  headerEl.style.filter = 'blur(4px)';
  legendEl.style.filter = 'blur(4px)';
  document.addEventListener('keydown', handleEscape);
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  mapContainerEl.style.filter = '';
  headerEl.style.filter = '';
  legendEl.style.filter = '';
  document.removeEventListener('keydown', handleEscape);
  setTimeout(() => { modalBackdrop.style.display = 'none'; }, 420);
}

function handleEscape(e) {
  if (e.key === 'Escape') closeModal();
}

// Close on backdrop click (not card click)
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.getElementById('modal-close').addEventListener('click', closeModal);

function suitabilityClass(s) {
  if (s === 'High') return 'high';
  if (s === 'Watch') return 'watch';
  return 'med';
}

function populateModal(m) {
  document.getElementById('modal-city').textContent = m.name;
  const photo = document.getElementById('modal-city-photo');
  photo.src = m.image || '';
  photo.alt = m.name;
  photo.style.display = m.image ? 'block' : 'none';

  const badge = document.getElementById('modal-tier-badge');
  const suitLabels = { High: 'HIGH SUITABILITY', Medium: 'MEDIUM SUITABILITY', Watch: 'WATCH LIST' };
  badge.textContent = suitLabels[m.suitability] || 'MEDIUM SUITABILITY';
  badge.className = `modal-tier-badge ${suitabilityClass(m.suitability)}`;

  document.getElementById('modal-score').innerHTML =
    `Tier ${m.tier} &nbsp;&middot;&nbsp; ${m.score}/100 Composite Score`;

  // Left column
  document.getElementById('modal-left').innerHTML = `
    <div class="modal-section">
      <span class="modal-section-title">Market Overview</span>
      <p class="modal-body-text">${m.overview}</p>
    </div>
    <div class="modal-section">
      <span class="modal-section-title">Market Indicators</span>
      <div class="modal-kv">
        ${Object.entries(m.marketIndicators).map(([k, v]) => `
          <div class="modal-kv-row">
            <span class="modal-kv-label">${k.replace(/([A-Z])/g,' $1').replace(/^./, c => c.toUpperCase())}</span>
            <span class="modal-kv-value">${v}</span>
          </div>`).join('')}
      </div>
    </div>
    ${m.flightRoute ? `<div class="modal-section">
      <span class="modal-section-title">European Connectivity</span>
      ${buildFlightRouteViz(m)}
    </div>` : ''}
    <div class="modal-section">
      <span class="modal-section-title">Competitive Landscape</span>
      <div class="modal-kv">
        <div class="modal-kv-row">
          <span class="modal-kv-label">European Academies</span>
          <span class="modal-kv-value">
            ${m.competitiveLandscape.europeanAcademies.length
              ? m.competitiveLandscape.europeanAcademies.map(a => {
                  const logoSrc = logoUrl(a);
                  return `<span class="euro-academy-item">${logoSrc ? `<img class="euro-academy-logo" src="${logoSrc}" alt="" width="14" height="14">` : ''}${a}</span>`;
                }).join('<span class="euro-academy-sep">, </span>')
              : 'None established'}
          </span>
        </div>
        <div class="modal-kv-row">
          <span class="modal-kv-label">Market Saturation</span>
          <span class="modal-kv-value">${m.competitiveLandscape.marketSaturation}</span>
        </div>
      </div>
      <p class="modal-body-text" style="margin-top:8px">${m.competitiveLandscape.gap}</p>
    </div>
    <div class="modal-section">
      <span class="modal-section-title">Partnership Ecosystem</span>
      <div class="modal-partnerships">
        ${m.partnerships.map(p => {
          const logoSrc = logoUrl(p.name);
          return `
          <div class="modal-partnership">
            <div class="modal-partnership-type">${p.type}</div>
            <div class="modal-partnership-name">
              ${logoSrc ? `<img class="partner-logo" src="${logoSrc}" alt="" width="18" height="18">` : ''}
              ${p.name}
            </div>
            <div class="modal-partnership-note">${p.note}</div>
            ${p.website ? `<a class="modal-partnership-link" href="${p.website}" target="_blank" rel="noopener">Visit website →</a>` : ''}
          </div>`;
        }).join('')}
      </div>
    </div>
  `;

  // Right column
  const scoreKeys = Object.keys(SCORE_WEIGHTS);
  const scoreBars = scoreKeys.map((key, i) => {
    const val = m.scores[key];
    const elite = val > 90;
    // bar starts filling at 450ms + i*60ms, takes 900ms — pop fires as bar lands
    const popDelay = elite ? `animation-delay:${450 + i * 60 + 880}ms` : '';
    return `
    <div class="score-bar-row${elite ? ' elite' : ''}">
      <div class="score-bar-header">
        <span class="score-bar-label">${SCORE_LABELS[key]}</span>
        <span class="score-bar-value" ${popDelay ? `style="${popDelay}"` : ''}>${val}</span>
      </div>
      <div class="score-bar-track${elite ? ' elite' : ''}">
        <div class="score-bar-fill${elite ? ' elite' : ''}" data-target="${val}" style="width:0%"></div>
      </div>
    </div>`;
  }).join('');

  document.getElementById('modal-right').innerHTML = `
    <div class="modal-section">
      <span class="suitability-badge ${suitabilityClass(m.suitability)}">
        ${suitLabels[m.suitability] || 'MEDIUM SUITABILITY'}
      </span>
      <span class="modal-section-title">Score Breakdown</span>
      <div class="score-bars">${scoreBars}</div>
    </div>
    <div class="modal-section">
      <span class="modal-section-title">Key Strengths</span>
      <div class="bullet-list">
        ${m.strengths.map(s => `
          <div class="bullet-item">
            <span class="bullet-dot yellow"></span>${s}
          </div>`).join('')}
      </div>
    </div>
    <div class="modal-section">
      <span class="modal-section-title">Key Risks</span>
      <div class="bullet-list">
        ${m.risks.map(r => `
          <div class="bullet-item">
            <span class="bullet-dot red"></span>${r}
          </div>`).join('')}
      </div>
    </div>
    <div class="modal-section">
      <span class="modal-section-title">Entry Strategy</span>
      <p class="modal-body-text">${m.entryStrategy}</p>
    </div>
  `;

  // Animate score bars after the modal entrance finishes
  setTimeout(animateScoreBars, 450);
}

function animateScoreBars() {
  const fills = document.querySelectorAll('.score-bar-fill');
  fills.forEach((el, i) => {
    const target = parseInt(el.dataset.target, 10);
    setTimeout(() => { el.style.width = target + '%'; }, i * 60);
  });
}
