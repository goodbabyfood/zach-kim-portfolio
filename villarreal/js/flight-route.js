function buildFlightRouteViz(m) {
  const fr = m.flightRoute;
  if (!fr) return '';

  const uid = m.id.replace(/-/g, '_');
  const W = 420, H = 148;
  const ox = 52, oy = 88;
  const dx = 350, dy = 78;
  const vx = 406, vy = 93;
  const cpx = 202, cpy = 14;
  const pathLen = 490;
  const pathId = `frp_${uid}`;

  const isNonstop = fr.type === 'nonstop';
  const routeColor = isNonstop ? '#F6E230' : '#B89A30';
  const typeLabel  = isNonstop ? 'NONSTOP' : `VIA ${fr.via || '—'}`;

  let viaMarkup = '';
  if (!isNonstop && fr.via) {
    const t = 0.65;
    const wx = Math.round((1-t)*(1-t)*ox + 2*t*(1-t)*cpx + t*t*dx);
    const wy = Math.round((1-t)*(1-t)*oy + 2*t*(1-t)*cpy + t*t*dy);
    viaMarkup = `<circle cx="${wx}" cy="${wy}" r="3" fill="none" stroke="${routeColor}" stroke-width="1.5" opacity="0.7"/>
      <text x="${wx}" y="${wy - 7}" text-anchor="middle" fill="#6888A5" font-size="7.5" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.05em">${fr.via}</text>`;
  }

  const airlineLabel = fr.airline.length > 24 ? fr.airline.substring(0, 23) + '…' : fr.airline;
  const cityLabel = m.name.split('/')[0].trim().toUpperCase();

  // ── Real map from TopoJSON data ───────────────────────────────────
  let mapPaths = '';
  try {
    const wd = window.__worldAtlasData;
    if (wd) {
      const countries = topojson.feature(wd, wd.objects.countries);
      const ids = [840, 124, 484, 250, 826, 372, 724, 620, 504, 192, 44];
      const features = countries.features.filter(f => ids.includes(f.id));
      const projection = d3.geoEquirectangular()
        .fitSize([W, H], {type: "Polygon", coordinates: [[[-98,15],[12,15],[12,60],[-98,60],[-98,15]]]})
        .clipExtent([[0, 0], [W, H]]);
      const gp = d3.geoPath().projection(projection);
      mapPaths = features.map(f => `<path d="${gp(f)}" fill="#0B1828" stroke="#152A3E" stroke-width="0.6"/>`).join('');
    }
  } catch (e) { /* fallback — no map */ }

  // ── Animated dot ───────────────────────────────────────────────────

  return `<svg viewBox="0 0 ${W} ${H}" class="flight-route-svg" role="img" aria-label="Flight route from ${m.name} to Valencia via Madrid">
    <defs>
      <filter id="frGlow_${uid}" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="2.5" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <rect width="${W}" height="${H}" fill="#060E1A" rx="3"/>

    <!-- Ocean grid lines -->
    <line x1="0" y1="36" x2="${W}" y2="36" stroke="#0B1A2C" stroke-width="0.5"/>
    <line x1="0" y1="60" x2="${W}" y2="60" stroke="#0B1A2C" stroke-width="0.5"/>
    <line x1="0" y1="84" x2="${W}" y2="84" stroke="#0B1A2C" stroke-width="0.5"/>
    <line x1="0" y1="108" x2="${W}" y2="108" stroke="#0B1A2C" stroke-width="0.5"/>
    <line x1="0" y1="132" x2="${W}" y2="132" stroke="#0B1A2C" stroke-width="0.5"/>

    <!-- Latitude labels -->
    <text x="3" y="37" fill="#0E2038" font-size="5.5" font-family="'Barlow Condensed',sans-serif">45°</text>
    <text x="3" y="85" fill="#0E2038" font-size="5.5" font-family="'Barlow Condensed',sans-serif">35°</text>
    <text x="3" y="133" fill="#0E2038" font-size="5.5" font-family="'Barlow Condensed',sans-serif">25°</text>

    <!-- Real country coastlines (D3-projected from TopoJSON) -->
    ${mapPaths}

    <!-- Atlantic label -->
    <text x="205" y="${H - 9}" text-anchor="middle" fill="#081420" font-size="10" font-family="'Barlow Condensed',sans-serif" font-weight="700" letter-spacing="0.38em">ATLANTIC</text>

    <!-- Route arc -->
    <path d="M${ox},${oy} Q${cpx},${cpy} ${dx},${dy}" fill="none" stroke="${routeColor}" stroke-width="5" stroke-linecap="round" opacity="0.07" stroke-dasharray="${pathLen}" stroke-dashoffset="${pathLen}" class="frviz-route"/>
    <path id="${pathId}" d="M${ox},${oy} Q${cpx},${cpy} ${dx},${dy}" fill="none" stroke="${routeColor}" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="${pathLen}" stroke-dashoffset="${pathLen}" class="frviz-route"/>

    <line x1="${dx}" y1="${dy}" x2="${vx}" y2="${vy}" stroke="${routeColor}" stroke-width="1" stroke-opacity="0.4" stroke-dasharray="3 2.5"/>
    ${viaMarkup}

    <!-- Origin marker -->
    <circle cx="${ox}" cy="${oy}" r="4.5" fill="${routeColor}" filter="url(#frGlow_${uid})"/>
    <text x="${ox}" y="${oy - 11}" text-anchor="middle" fill="#C8D8E8" font-size="8.5" font-family="'Barlow Condensed',sans-serif" font-weight="700" letter-spacing="0.09em">${fr.originCode}</text>
    <text x="${ox}" y="${H - 8}" text-anchor="middle" fill="#2A4054" font-size="6.5" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.06em">${cityLabel}</text>

    <!-- Madrid marker -->
    <circle cx="${dx}" cy="${dy}" r="3.5" fill="#7A9CB8"/>
    <text x="${dx}" y="${dy - 9}" text-anchor="middle" fill="#7A9CB8" font-size="8.5" font-family="'Barlow Condensed',sans-serif" font-weight="700" letter-spacing="0.09em">MAD</text>

    <!-- Valencia marker -->
    <circle cx="${vx}" cy="${vy}" r="4.5" fill="${routeColor}" class="frviz-vlc"/>
    <text x="${vx - 7}" y="${vy - 9}" text-anchor="end" fill="${routeColor}" font-size="8.5" font-family="'Barlow Condensed',sans-serif" font-weight="700" letter-spacing="0.09em">VLC</text>
    <text x="${vx}" y="${H - 8}" text-anchor="end" fill="#2A4054" font-size="6" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.07em">VALENCIÀ</text>

    <!-- Info panel -->
    <text x="205" y="100" text-anchor="middle" fill="#3E5870" font-size="7.5" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.06em">${airlineLabel.toUpperCase()}</text>
    <text x="205" y="116" text-anchor="middle" fill="#C8D8E8" font-size="14" font-weight="700" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.03em">${fr.duration}</text>
    <text x="205" y="128" text-anchor="middle" fill="${isNonstop ? '#4E7898' : '#7A6830'}" font-size="7.5" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.12em">${typeLabel}</text>
    <text x="205" y="139" text-anchor="middle" fill="#1E3044" font-size="6.5" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.07em">${fr.frequency.toUpperCase()}</text>

    <!-- Animated dot (hidden via CSS until animation starts) -->
    <circle class="frviz-plane-dot" r="4" fill="${routeColor}" filter="url(#frGlow_${uid})">
      <animateMotion dur="5s" repeatCount="indefinite" begin="1.6s" calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.6 1">
        <mpath href="#${pathId}"/>
      </animateMotion>
    </circle>
  </svg>
  <p class="flight-route-note">${fr.note}</p>`;
}
