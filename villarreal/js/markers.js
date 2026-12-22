// ── MARKERS ───────────────────────────────────────────────────────────────
function renderMarkers() {
  const mapGroup = mapSvg.select('.map-group');

  const markerG = mapGroup.selectAll('.marker-group')
    .data(MARKETS, d => d.id)
    .join('g')
    .attr('class', 'marker-group')
    .attr('transform', d => {
      const [x, y] = projection([d.lng, d.lat]);
      return `translate(${x},${y})`;
    });

  const inner = markerG.append('g').attr('class', 'marker-inner');

  // Pulse rings - Tier 1 only, alternating pair for a steady sonar rhythm
  inner.filter(d => d.tier === 1)
    .append('circle')
    .attr('class', 'pulse-ring')
    .attr('r', d => TIER_CONFIG[d.tier].r)
    .attr('fill', 'none')
    .attr('stroke', '#F6E230')
    .attr('stroke-width', 2)
    .style('animation-delay', (d, i) => (i * 180) + 'ms');

  inner.filter(d => d.tier === 1)
    .append('circle')
    .attr('class', 'pulse-ring pulse-alt')
    .attr('r', d => TIER_CONFIG[d.tier].r)
    .attr('fill', 'none')
    .attr('stroke', '#F6E230')
    .attr('stroke-width', 2);

  // Main dot
  inner.append('circle')
    .attr('class', 'marker-dot')
    .attr('r', d => TIER_CONFIG[d.tier].r)
    .attr('fill', d => TIER_CONFIG[d.tier].fill)
    .attr('stroke', d => TIER_CONFIG[d.tier].stroke || 'none')
    .attr('stroke-width', d => TIER_CONFIG[d.tier].stroke ? 2 : 0);

  // City label
  inner.append('text')
    .attr('class', 'marker-label')
    .attr('y', d => -(TIER_CONFIG[d.tier].r + 9))
    .attr('text-anchor', 'middle')
    .attr('fill', '#DCE8F5')
    .attr('font-family', "'Trade Gothic Next', 'Arial Narrow', sans-serif")
    .attr('font-size', '11px')
    .attr('font-weight', '700')
    .attr('letter-spacing', '0.08em')
    .attr('stroke', '#050F1C')
    .attr('stroke-width', 2.5)
    .attr('paint-order', 'stroke')
    .style('opacity', 0)
    .text(d => d.name.toUpperCase());

  // D3-driven staggered pop-in
  markerG.each(function(d, i) {
    const el = this;
    setTimeout(() => { el.classList.add('popped'); }, 200 + (i * 80));
  });

  // Ensure labels are visible from the start
  setTimeout(updateLabelVisibility, 600 + (MARKETS.length * 80));

  // Events
  markerG
    .on('mouseenter', handleMarkerHover)
    .on('mousemove', handleMarkerMove)
    .on('mouseleave', handleMarkerLeave)
    .on('click', (event, d) => {
      event.stopPropagation();
      openModal(d);
    });
}

function updateLabelVisibility() {
  const k = currentTransform.k;
  const show = k >= 1.8;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  d3.selectAll('.marker-label')
    .transition()
    .duration(reducedMotion ? 0 : (show ? 320 : 220))
    .ease(d3.easeCubicOut)
    .style('opacity', show ? 1 : 0);
}

// ── TOOLTIP ───────────────────────────────────────────────────────────────
const tooltip = document.getElementById('tooltip');
let tX = 0, tY = 0, cX = 0, cY = 0;
let tooltipRaf;

function updateTooltipPos() {
  cX += (tX - cX) * 0.15;
  cY += (tY - cY) * 0.15;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const flipX = cX > vw - 220;
  const flipY = cY > vh - 160;

  tooltip.style.left   = flipX ? 'auto' : (cX + 14) + 'px';
  tooltip.style.right  = flipX ? (vw - cX + 14) + 'px' : 'auto';
  tooltip.style.top    = flipY ? 'auto' : (cY + 16) + 'px';
  tooltip.style.bottom = flipY ? (vh - cY + 12) + 'px' : 'auto';

  tooltipRaf = requestAnimationFrame(updateTooltipPos);
}

function showTooltip(d, screenX, screenY) {
  document.getElementById('tt-city').textContent = d.name;
  const tierLabel = d.suitability === 'High' ? 'Priority' : d.suitability === 'Watch' ? 'Watch List' : 'Secondary';
  document.getElementById('tt-tier').textContent = `Tier ${d.tier} — ${tierLabel}`;
  document.getElementById('tt-score').textContent = `${d.score}/100`;
  document.getElementById('tt-score-fill').style.width = `${d.score}%`;
  document.getElementById('tt-liner').textContent = d.oneLiner;

  tX = screenX; tY = screenY;
  if (!tooltipRaf) {
    cX = screenX; cY = screenY;
    updateTooltipPos();
  }

  tooltip.classList.add('visible');
}

function positionTooltip(screenX, screenY) {
  tX = screenX;
  tY = screenY;
}

function handleMarkerHover(event, d) {
  showTooltip(d, event.clientX, event.clientY);
}
function handleMarkerMove(event, d) {
  positionTooltip(event.clientX, event.clientY);
}
function handleMarkerLeave() {
  tooltip.classList.remove('visible');
  if (tooltipRaf) {
    cancelAnimationFrame(tooltipRaf);
    tooltipRaf = null;
  }
}
