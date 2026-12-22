document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('legend-count').textContent =
    `${MARKETS.length} Markets Analyzed`;
  MARKETS.forEach(m => { if (m.image) { new Image().src = m.image; } });
});

// ── RESIZE HANDLER ────────────────────────────────────────────────────────
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (!zoomBehavior) return;
    const { w, h } = getMapDimensions();
    projection = buildProjection(w, h);
    currentTransform = d3.zoomIdentity;

    mapSvg.call(zoomBehavior.transform, d3.zoomIdentity);

    mapSvg.select('.map-group')
      .attr('transform', null)
      .selectAll('.country, .state')
      .attr('d', d3.geoPath().projection(projection));

    d3.selectAll('.marker-group')
      .attr('transform', d => {
        const [x, y] = projection([d.lng, d.lat]);
        return `translate(${x},${y})`;
      });

    d3.selectAll('.marker-inner').attr('transform', null);
    updateLabelVisibility();
  }, 150);
});

initMap().catch(err => console.error('Map init failed:', err));
