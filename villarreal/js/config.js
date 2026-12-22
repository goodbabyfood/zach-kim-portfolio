// ── LOGO MAP ──────────────────────────────────────────────────────────────
const LOGO_BASE = 'assets/logos/';
const LOGO_MAP = {
  // MLS clubs
  'La Galaxy': 'clubs/la-galaxy.svg',
  'LA Galaxy': 'clubs/la-galaxy.svg',
  'LAFC': 'clubs/lafc.svg',
  'Inter Miami': 'clubs/inter-miami-cf.svg',
  'FC Dallas': 'clubs/fc-dallas.svg',
  'Fc Dallas': 'clubs/fc-dallas.svg',
  'New York Red Bulls': 'clubs/new-york-red-bulls.svg',
  'NY Red Bulls': 'clubs/new-york-red-bulls.svg',
  'New York City FC': 'clubs/new-york-city-fc.svg',
  'NYCFC': 'clubs/new-york-city-fc.svg',
  'Chicago Fire': 'clubs/chicago-fire-fc.svg',
  'Houston Dynamo': 'clubs/houston-dynamo-fc.svg',
  'Austin FC': 'clubs/austin-fc.svg',
  'Charlotte FC': 'clubs/charlotte-fc.svg',
  'Colorado Rapids': 'clubs/colorado-rapids.svg',
  'Atlanta United': 'clubs/atlanta-united.png',
  // European clubs
  'Atletico Madrid': 'clubs/atletico-madrid.svg',
  'Atlético Madrid': 'clubs/atletico-madrid.svg',
  'Atletico de Madrid': 'clubs/atletico-madrid.svg',
  'Atlético de Madrid': 'clubs/atletico-madrid.svg',
  'Atletico Morelia': 'clubs/atletico-morelia.svg',
  'Atlético Morelia': 'clubs/atletico-morelia.svg',
  // Liga MX / CPL
  'Pumas UNAM': 'clubs/pumas-unam.svg',
  'Pumas': 'clubs/pumas-unam.svg',
  'CF Monterrey': 'clubs/cf-monterrey.png',
  'Rayados': 'clubs/cf-monterrey.png',
  'CF Montréal': 'clubs/cf-montreal.png',
  'CF Montreal': 'clubs/cf-montreal.png',
  'Forge FC': 'clubs/forge-fc.png',
  'Pacific FC': 'clubs/pacific-fc.png',
  // Universities
  'UCLA': 'universities/ucla-bruins.svg',
  'Columbia': 'universities/columbia.png',
  'Concordia': 'universities/concordia.png',
  'DePaul': 'universities/depaul.png',
  'Emory': 'universities/emory.png',
  'Florida International': 'universities/fiu.png',
  'Georgia Tech': 'universities/georgia-tech.png',
  'Northwestern': 'universities/northwestern.png',
  'Rice': 'universities/rice.png',
  'SMU': 'universities/smu.png',
  'Simon Fraser': 'universities/simon-fraser.png',
  'Tecnológico de Monterrey': 'universities/tec-monterrey.png',
  'Tecnologico de Monterrey': 'universities/tec-monterrey.png',
  'ITESM': 'universities/tec-monterrey.png',
  'UANL': 'universities/uanl.png',
  'Universidad Autónoma de Nuevo León': 'universities/uanl.png',
  'UNAM': 'universities/unam.png',
  'Universidad Nacional Autónoma de México': 'universities/unam.png',
  'British Columbia': 'universities/ubc.png',
  'Houston Cougars': 'universities/houston-cougars.png',
  'University of Houston': 'universities/houston-cougars.png',
  'Miami Hurricanes': 'universities/miami-hurricanes.png',
  'University of Miami': 'universities/miami-hurricanes.png',
  'Toronto Varsity': 'universities/toronto-varsity.png',
  'University of Toronto': 'universities/toronto-varsity.png',
  'Université de Montréal': 'universities/universite-montreal.png',
  'Universite de Montreal': 'universities/universite-montreal.png',
  'York University': 'universities/york-university.png',
  // Leagues
  'Liga MX': 'leagues/liga-mx.svg',
};

function logoUrl(name) {
  // Check for an exact or partial match
  for (const [key, path] of Object.entries(LOGO_MAP)) {
    if (name.includes(key)) return LOGO_BASE + path;
  }
  return null;
}

// ── CONSTANTS ─────────────────────────────────────────────────────────────
const TIER_CONFIG = {
  1: { r: 9, fill: '#F6E230', stroke: null },
  2: { r: 6, fill: '#003D6E', stroke: '#F6E230' }
};
const SCORE_WEIGHTS = {
  youthMarket: 0.25, marketGap: 0.20, commercial: 0.20,
  operational: 0.15, partnerships: 0.10, scalability: 0.10
};
const SCORE_LABELS = {
  youthMarket: 'Youth Market', marketGap: 'Market Gap', commercial: 'Commercial',
  operational: 'Operational', partnerships: 'Partnerships', scalability: 'Scalability'
};
