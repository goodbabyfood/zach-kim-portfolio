// ── LOADING SEQUENCE ─────────────────────────────────────────────────────
function runLoadingSequence() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DURATION = prefersReduced ? 300 : 2200;
  const progressFill = document.getElementById('ld-progress-fill');

  return new Promise(resolve => {
    const start = performance.now();

    function tick(now) {
      const pct = Math.min(((now - start) / DURATION) * 100, 100);
      progressFill.style.width = `${pct}%`;
      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        resolve();
      }
    }

    requestAnimationFrame(tick);
  });
}

// ── MAP INIT ──────────────────────────────────────────────────────────────
const mapContainer = document.getElementById('map-container');
const mapSvg = d3.select('#map-svg');
let currentTransform = d3.zoomIdentity;
let projection;
let zoomBehavior;
let resizeTimer;

function getMapDimensions() {
  return { w: mapContainer.clientWidth, h: mapContainer.clientHeight };
}

function buildProjection(w, h) {
  return d3.geoConicConformal()
    .rotate([96, 0])
    .center([0, 37])
    .parallels([29.5, 45.5])
    .scale(Math.min(w, h) * 0.85)
    .translate([w / 2, h / 2]);
}

async function initMap() {
  const loadingDone = runLoadingSequence();

  const { w, h } = getMapDimensions();
  projection = buildProjection(w, h);
  const path = d3.geoPath().projection(projection);

  const [usData, worldData] = await Promise.all([
    d3.json('https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json'),
    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
  ]);
  window.__worldAtlasData = worldData;

  const mapGroup = mapSvg.append('g').attr('class', 'map-group');

  // Canada + Mexico from world atlas (country codes: 124 = Canada, 484 = Mexico)
  const worldFeatures = topojson.feature(worldData, worldData.objects.countries).features
    .filter(f => f.id === 124 || f.id === 484);

  mapGroup.selectAll('.country')
    .data(worldFeatures)
    .join('path')
    .attr('class', 'country')
    .attr('d', path)
    .attr('fill', '#091628')
    .attr('stroke', '#1C2E42')
    .attr('stroke-width', 0.5)
    .on('mouseenter', function() { d3.select(this).attr('fill', '#0D1F30'); })
    .on('mouseleave', function() { d3.select(this).attr('fill', '#091628'); });

  // US states
  const states = topojson.feature(usData, usData.objects.states).features;
  mapGroup.selectAll('.state')
    .data(states)
    .join('path')
    .attr('class', 'state')
    .attr('d', path)
    .attr('fill', '#091020')
    .attr('stroke', '#1C2E42')
    .attr('stroke-width', 0.3)
    .on('mouseenter', function() { d3.select(this).attr('fill', '#0D1F30'); })
    .on('mouseleave', function() { d3.select(this).attr('fill', '#091020'); });

  // Zoom behavior
  zoomBehavior = d3.zoom()
    .scaleExtent([1, 8])
    .on('zoom', (event) => {
      currentTransform = event.transform;
      mapGroup.attr('transform', event.transform);
      const k = event.transform.k;
      d3.selectAll('.marker-inner').attr('transform', `scale(${1/k})`);
      updateLabelVisibility();
    });

  mapSvg.call(zoomBehavior);

  renderSummaryPanel();

  // Wait for loading sequence to complete (ensures minimum 5s display)
  await loadingDone;

  // Hide loading overlay
  const loading = document.getElementById('loading');
  loading.classList.add('fade-out');
  setTimeout(() => {
    loading.style.display = 'none';

    // Choreographed entrance: map → header → legend → markers
    mapGroup.classed('loaded', true);

    setTimeout(() => document.getElementById('header').classList.add('entered'), 120);
    setTimeout(() => document.getElementById('legend').classList.add('entered'), 280);
    setTimeout(() => document.getElementById('summary-panel').classList.add('entered'), 320);
    setTimeout(renderMarkers, 420);
    setTimeout(showOnboardHint, 900);
  }, 650);
}

// ── ONBOARDING HINT ───────────────────────────────────────────────────────
let onboardDismissed = false;
function dismissOnboardHint() {
  if (onboardDismissed) return;
  onboardDismissed = true;
  const hint = document.getElementById('onboard-hint');
  hint.classList.add('dismissing');
  setTimeout(() => hint.classList.remove('visible'), 400);
}

function showOnboardHint() {
  const hint = document.getElementById('onboard-hint');
  hint.classList.add('visible');
  const autoTimer = setTimeout(dismissOnboardHint, 5000);

  document.getElementById('onboard-dismiss').addEventListener('click', () => {
    clearTimeout(autoTimer);
    dismissOnboardHint();
  }, { once: true });

  // Dismiss on first zoom or pan
  document.getElementById('map-svg').addEventListener('wheel', () => {
    clearTimeout(autoTimer);
    dismissOnboardHint();
  }, { once: true, passive: true });
  document.getElementById('map-svg').addEventListener('mousedown', () => {
    clearTimeout(autoTimer);
    dismissOnboardHint();
  }, { once: true });
}
