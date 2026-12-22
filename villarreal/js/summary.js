// ── SUMMARY PANEL ─────────────────────────────────────────────────────────
function renderSummaryPanel() {
  const sorted = [...MARKETS].sort((a, b) => b.score - a.score);

  const rows = sorted.map((m, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${m.name}, ${m.country}</td>
      <td><span class="tier-tag t${m.tier}">${m.tier === 3 ? 'Watch' : 'Tier ' + m.tier}</span></td>
      <td>${m.score}</td>
      <td>${m.recommendation || m.oneLiner}</td>
    </tr>`).join('');

  const tier1 = sorted.filter(m => m.tier === 1).map(m => m.name).join(', ');
  const tier2 = sorted.filter(m => m.tier === 2).map(m => m.name).join(', ');

  document.getElementById('summary-body').innerHTML = `
    <table class="summary-table">
      <thead><tr>
        <th>Rank</th><th>Market</th><th>Tier</th><th>Score</th><th>Villarreal CF Differentiator</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="summary-footer">
      <span class="tier1-label">Short-term priorities:</span> ${tier1 || '—'} &nbsp;·&nbsp;
      <span class="tier2-label">Medium-term:</span> ${tier2 || '—'}
    </div>
  `;
}

const summaryPanel = document.getElementById('summary-panel');
const expandPill = document.getElementById('summary-expand-pill');
const toggleChevron = document.getElementById('summary-toggle-chevron');

function setSummaryExpanded(expanded) {
  summaryPanel.classList.toggle('expanded', expanded);
  expandPill.classList.toggle('visible', !expanded);
  if (toggleChevron) toggleChevron.style.transform = expanded ? 'rotate(180deg)' : '';
}

// pill starts visible after panel enters
setTimeout(() => expandPill.classList.add('visible'), 5000);

expandPill.addEventListener('click', () => setSummaryExpanded(true));
document.getElementById('summary-toggle').addEventListener('click', () => {
  setSummaryExpanded(!summaryPanel.classList.contains('expanded'));
});
