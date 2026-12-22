const MARKETS = [
  {
    id: "los-angeles",
    name: "Los Angeles",
    country: "USA",
    lat: 34.0522,
    lng: -118.2437,
    tier: 1,
    score: 90,
    oneLiner: "Largest Hispanic youth market in the US. Year-round training weather.",
    overview: "Greater LA has 2.1 million kids ages 6–18 and the highest Hispanic/Latino density of any major US metro. Soccer participation is among the highest in the country, driven by Mexican and Central American community ties. MLS academies are strong here, but no Spanish club below Real Madrid runs a permanent youth program. That gap is what makes this market interesting for Villarreal.",
    marketIndicators: {
      youthPopulation: "<a href='https://www.discoverlosangeles.com/things-to-do/top-10-reasons-why-la-is-a-soccer-city'>More than 160,000 active players 6–18</a>",
      participationRate: "<a href='https://share.google/eMiVJRzLqPz1gtsfQ'> soccer participation is 24.2% youth participation in sports is 82.7%</a>",
      growthTrend: "<a href='https://share.google/eMiVJRzLqPz1gtsfQ'> participation rate has increased by 2% from 2018-2020</a>",
      hispanicPopulation: "<a href='https://kidsdata.org/region/364/los-angeles-county/results'>47%</a>",
      mlsPresence: "LA Galaxy (top-rated MLS academy, multiple Homegrown signings), LAFC (expanding academy, strong USL affiliate pipeline)",
      europeanClubPresence: "PSG, Juventus F.C, F.C Bayern Munich, F.C Barcelona, Real Madrid, Girona F.C"
    },
    competitiveLandscape: {
      europeanAcademies: ["Real Madrid Foundation (residential camps)", "FC Barcelona Academy (training center, Chino Hills)", "Ajax Orange Academy (regional camps)"],
      marketSaturation: "High ",
      gap: " Villarreal is Uniquely suited in scouting and developing talent, many of these clubs are focused on big tournaments and not lookinga the local region"
    },
    partnerships: [
      { name: "UCLA Bruins Soccer", type: "University", note: "Pac-12 program. Fields available off-season. Strong dual-enrollment scholarship pipeline.", website: "https://uclabruins.com/sports/mens-soccer" },
      { name: "LA Galaxy Academy", type: "Club", note: "Potential feeder agreement for dual-registered players below MLS Homegrown threshold", website: "https://www.lagalaxy.com/academy" },
      { name: "StubHub Center / Dignity Health Sports Park", type: "Facility", note: "Full training complex with youth practice pitches available for lease.", website: "https://www.lagalaxy.com/stadium" }
    ],
    scores: {
      youthMarket: 93,
      marketGap: 62,
      commercial: 92,
      operational: 84,
      partnerships: 88,
      scalability: 91
    },
    strengths: [
      "Mediterranean climate. Twelve months of outdoor training, weather is less of a factor in delaying training",
      "Massive media market",
      "City for American talent pipelines."
    ],
    risks: [
      "Intense competition from LA Galaxy, LaLiga, Bundesliga, Ligue 1 academies for top youth talent"
    ],
    image: "https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=800&h=320&q=80",
    flightRoute: {
      originCode: "LAX",
      airline: "Iberia",
      type: "nonstop",
      duration: "11h",
      frequency: "Daily",
      via: null,
      note: "Iberia operates daily nonstop service LAX→MAD (~11h). From Madrid, Valencia is 1h by connecting flight or 1.5h by AVE high-speed rail."
    },
    entryStrategy: "Establish a temporary training ground with renoun coaches. Travel into the Heart of LA for community hosted tournaments. Scout for top-tier talent and set up a strong team to compete in the large-scale youth tournaments.",
    recommendation: "Villarreal can compete in LA, but it wont be easy. Start from the ground up, one player at a time. Build a solid foundation and then expand from there.",
    suitability: "High"
  },
  {
    id: "miami",
    name: "Miami",
    country: "USA",
    lat: 25.7617,
    lng: -80.1918,
    tier: 1,
    score: 83,
    oneLiner: "Fastest-growing youth soccer base in the Southeast.",
    overview: "<a href=\"https://www.intermiamicf.com/academy/\" target=\"_blank\">Miami-Dade is the most Latino-dense large metro in the US. Inter Miami CF has pushed youth soccer participation up sharply, but the academy landscape is still fragmented. Direct flights to Madrid and Valencia.</a>",
    marketIndicators: {
      youthPopulation: '<a href="https://www.miamidadematters.org/indicators/index/view?indicatorId=375&localeId=414" target="_blank">540,000 - 560,000 under the age of 18</a>',
      participationRate: '<a href="https://projectplay.org/state-of-play-2025/participation-trends" target="_blank">49% participation in sports (no data on soccer specifically)</a>',
      hispanicPopulation: '<a href="https://datausa.io/profile/geo/miami-fl/" target="_blank">Around 71.5%</a>',
      mlsPresence: "Inter Miami CF (new academy, still developing; Beckham brand drives enrollment but quality pipeline not yet proven)"
    },
    competitiveLandscape: {
      europeanAcademies: ["FC Barcelona Academy (Coral Gables training center)", "Real Madrid Foundation (camps only, no permanent structure)"],
      marketSaturation: "Low",
      gap: "Barcelona has a Coral Gables center, but no La Liga club with a real development-to-first-team pathway has a permanent Miami operation. Villarreal's record of producing and selling players is a compelling alternative."
    },
    partnerships: [
      { name: "University of Miami Hurricanes Soccer", type: "University", note: "ACC program with excellent facilities; strong academic profile appeals to dual-track athlete families", website: "https://hurricanesports.com/sports/mens-soccer" },
      { name: "Inter Miami CF Academy", type: "Club", note: "Non-competing age-group partnership or feeder model possible for U12–U14 players", website: "https://www.intermiamicf.com/academy" },
      { name: "Florida International University", type: "University", note: "Largest Hispanic-majority university in the US; natural community recruitment partner", website: "https://fiusports.com/sports/mens-soccer" }
    ],
    scores: {
      youthMarket: 82,
      marketGap: 88,
      commercial: 92,
      operational: 85,
      partnerships: 80,
      scalability: 85
    },
    strengths: [
      "70% Hispanic/Latino metro. Strongest cultural alignment in North America.",
      "Low European academy saturation relative to the size of the soccer-engaged community",
      "Latin American business capital. High sponsorship and commercial revenue potential.",
      "Year-round subtropical training climate with no weather downtime"
    ],
    risks: [
      "Smaller absolute youth population versus LA or New York",
      "Hurricane season disrupts August–October scheduling and facility planning"
    ],
    image: "https://images.unsplash.com/photo-1503891450247-ee5f8ec46dc3?auto=format&fit=crop&w=800&h=320&q=80",
    flightRoute: {
      originCode: "MIA",
      airline: "Iberia · American · Air Europa",
      type: "nonstop",
      duration: "8h 20min",
      frequency: "Multiple daily",
      via: null,
      note: "Three airlines fly nonstop MIA→MAD, the best transatlantic frequency in the Southeast US. Valencia is 1.5h from Madrid by AVE high-speed rail."
    },
    entryStrategy: "Run a bilingual program from day one. Miami's Cuban, Colombian, Venezuelan, and Argentine communities are the primary target, not the general market. Find a USL League One club for match integration and use their infrastructure rather than building anything standalone in year one.",
    recommendation: "Villarreal is authentically Spanish and affordable. That sets it apart from Inter Miami's glamour and the Barcelona Academy's corporate feel.",
    suitability: "High"
  },
  {
    id: "dallas-fort-worth",
    name: "Dallas / Fort Worth",
    country: "USA",
    lat: 32.7767,
    lng: -96.7970,
    tier: 1,
    score: 86,
    oneLiner: "Fastest-growing major US metro. Nearly no European academy competition. Strong youth base.",
    overview: "DFW has added 1.3 million residents in the past decade. Fastest-growing large metro in the country. The 28% Hispanic population and expanding suburban youth leagues — FC Dallas's MLS academy is well-regarded — make this a talent-rich market. Crucially, no European club has a permanent academy here. First-mover territory.",
    marketIndicators: {
      youthPopulation: "1.4M ages 6–18",
      participationRate: "31% soccer participation",
      growthTrend: "+15% over 5 years",
      hispanicPopulation: "28%",
      mlsPresence: "FC Dallas (MLS Academy — one of the most respected in the league, with multiple Generation adidas signings; strong feeder from North Texas soccer corridor)"
    },
    competitiveLandscape: {
      europeanAcademies: ["No permanent European club academies established"],
      marketSaturation: "Low",
      gap: "DFW is open territory for European football academies. Villarreal would be the first La Liga club with a permanent presence here. That is a big head start."
    },
    partnerships: [
      { name: "SMU Mustangs Soccer", type: "University", note: "ACC member with growing program and strong Dallas alumni donor base", website: "https://smumustangs.com/sports/mens-soccer" },
      { name: "FC Dallas Academy", type: "Club", note: "Collaboration on age groups below U15 where FC Dallas does not compete for MLS Homegrown players", website: "https://www.fcdallas.com/academy" },
      { name: "Soccer Metroplex / Toyota Stadium", type: "Facility", note: "Toyota Stadium in Frisco anchors a broader soccer campus with adjacent training fields", website: "https://www.toyotastadium.com" }
    ],
    scores: {
      youthMarket: 88,
      marketGap: 92,
      commercial: 80,
      operational: 88,
      partnerships: 72,
      scalability: 90
    },
    strengths: [
      "Fastest-growing major US metro. Youth population trajectory is strongly upward.",
      "No European academy competition. Clear first-mover advantage.",
      "Excellent year-round climate (300+ sun days) for uninterrupted training",
      "Lower operational costs than coastal cities with equivalent soccer infrastructure"
    ],
    risks: [
      "FC Dallas Academy commands strong loyalty among top youth talent and families",
      "Extreme summer heat (June–August) requires adjusted training schedules and indoor facility investment"
    ],
    image: "https://images.unsplash.com/photo-1545194445-dddb8f4487c6?auto=format&fit=crop&w=800&h=320&q=80",
    flightRoute: {
      originCode: "DFW",
      airline: "American Airlines · Iberia",
      type: "nonstop",
      duration: "9h 20min",
      frequency: "Daily",
      via: null,
      note: "American Airlines and Iberia codeshare offer daily nonstop DFW→MAD. Villarreal's home ground in Castellón is 2h from Madrid by AVE high-speed rail."
    },
    entryStrategy: "Base operations in the Frisco and Allen corridor where youth club density and family spending on soccer are both high. ID camps first, then a residential U15-U18 program once the brand has traction. Talk to FC Dallas about a co-development deal for players who fall short of their intake cutoff.",
    recommendation: "As DFW's first permanent La Liga academy, Villarreal gets to define what European development looks like here. That is a rare positioning opportunity.",
    suitability: "High"
  },
  {
    id: "new-york-new-jersey",
    name: "New York / New Jersey",
    country: "USA",
    lat: 40.7128,
    lng: -74.0060,
    tier: 1,
    score: 79,
    oneLiner: "Biggest talent pool in North America. Also the most saturated market. High cost, high reward.",
    overview: "NY-NJ has 3.5 million kids ages 6–18 and a deeply soccer-engaged immigrant community covering every Latin American and European nationality. The sheer scale means even a small slice delivers real volume. But it is also the most saturated European academy market on the continent. Villarreal would have to compete on development philosophy, not name recognition.",
    marketIndicators: {
      youthPopulation: "3.5M ages 6–18",
      participationRate: "28% soccer participation",
      growthTrend: "+7% over 5 years",
      hispanicPopulation: "24% NYC proper (higher in NJ suburbs — 22% statewide)",
      mlsPresence: "New York Red Bulls (top-rated MLS academy nationally, multiple MLS signings), New York City FC (developing academy, strong Manchester City pipeline)"
    },
    competitiveLandscape: {
      europeanAcademies: ["FC Barcelona Academy (New Jersey training center)", "Real Madrid Foundation (New York programs)", "Ajax North America (partnership programs)", "Manchester City (NYCFC pathway)", "Liverpool FC Foundation (camps)"],
      marketSaturation: "High",
      gap: "The elite brands are here — Barcelona, Madrid, Ajax, City. But no mid-tier La Liga club with a real promotion pipeline has planted a flag. Villarreal's Europa League and UCL track record offers something the trophy brands don't."
    },
    partnerships: [
      { name: "Columbia University Lions Soccer", type: "University", note: "Ivy League program in Manhattan; academic prestige appeals to dual-track families", website: "https://gocolumbialions.com/sports/mens-soccer" },
      { name: "New York Red Bulls II (USL)", type: "Club", note: "Potential player-exchange or observation agreement for players in the 18–21 development window", website: "https://www.newyorkredbulls.com/academy" },
      { name: "Red Bull Arena training complex", type: "Facility", note: "State-of-the-art training infrastructure in Harrison, NJ with multiple fields", website: "https://www.redbullarena.us" }
    ],
    scores: {
      youthMarket: 98,
      marketGap: 55,
      commercial: 92,
      operational: 60,
      partnerships: 80,
      scalability: 85
    },
    strengths: [
      "Largest absolute youth population on the continent. Enormous talent pool.",
      "Diverse immigrant communities with direct ties to Spanish football culture",
      "Major media market for sponsorship and brand visibility",
      "Strong NCAA Division I soccer ecosystem for dual-enrollment pathways"
    ],
    risks: [
      "Extremely high facility and operational costs — among the highest in North America",
      "Saturated European academy market requiring significant marketing investment to stand out"
    ],
    image: "https://images.unsplash.com/photo-1490644658840-3f2e3f8c5625?auto=format&fit=crop&w=800&h=320&q=80",
    flightRoute: {
      originCode: "JFK",
      airline: "Iberia · American · United",
      type: "nonstop",
      duration: "7h 30min",
      frequency: "Multiple daily",
      via: null,
      note: "Fastest transatlantic crossing of any market evaluated. Multiple nonstops daily from JFK and EWR to MAD. Best European air connectivity in North America."
    },
    entryStrategy: "Go through New Jersey, not New York City. Lower costs, higher youth club density, and easier access to facilities. NY Red Bulls II is the obvious partner for match integration. The pitch to families here should be concrete career outcomes from the La Liga pathway, not badge prestige.",
    recommendation: "Villarreal is a consistent top-half La Liga club that actually sells its developed players to elite clubs. That is a more credible pitch in NYC than a trophy-brand camp.",
    suitability: "High"
  },
  {
    id: "chicago",
    name: "Chicago",
    country: "USA",
    lat: 41.8781,
    lng: -87.6298,
    tier: 2,
    score: 71,
    oneLiner: "Large Midwest metro. Strong Mexican-American soccer culture. Virtually no European academy presence.",
    overview: "Chicago has one of the most established Mexican-American communities in the US, giving it a natural connection to Spanish football. Youth soccer runs through the suburban leagues in DuPage and Lake Counties plus a robust immigrant recreational system. Chicago Fire FC has a solid academy. European club development programs are nearly absent. That is the opening.",
    marketIndicators: {
      youthPopulation: "1.3M ages 6–18",
      participationRate: "26% soccer participation",
      growthTrend: "+6% over 5 years",
      hispanicPopulation: "29%",
      mlsPresence: "Chicago Fire FC (established MLS academy, produced Homegrown players; partnered with DePaul for some programming)"
    },
    competitiveLandscape: {
      europeanAcademies: ["No permanent European club academy programs established"],
      marketSaturation: "Low",
      gap: "A market this size and this Hispanic warrants a European academy presence. None exists. Villarreal would have the whole field to itself."
    },
    partnerships: [
      { name: "DePaul Blue Demons Soccer", type: "University", note: "Urban campus partnership opportunity with existing Fire FC relationship as a model", website: "https://depaulbluedemons.com/sports/mens-soccer" },
      { name: "Northwestern University", type: "University", note: "Big Ten program with strong academic profile in Evanston — appealing to dual-track families", website: "https://nusports.com/sports/mens-soccer" },
      { name: "Chicago Fire FC Academy", type: "Club", note: "Potential coordination at sub-U15 age groups where roster competition is lower", website: "https://www.chicago-fire.com/academy" }
    ],
    scores: {
      youthMarket: 82,
      marketGap: 75,
      commercial: 72,
      operational: 55,
      partnerships: 65,
      scalability: 70
    },
    strengths: [
      "Large Mexican-American community. Strong natural fit for a Spanish club brand.",
      "No European academy competition. Villarreal would be first.",
      "Strong suburban youth league infrastructure in Chicagoland.",
      "Lower operational costs than coastal markets"
    ],
    risks: [
      "Harsh winter climate limits outdoor training to approximately 7 months; significant indoor facility investment required",
      "Chicago Fire FC's established community relationships create a loyalty headwind for new academies"
    ],
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&h=320&q=80",
    flightRoute: {
      originCode: "ORD",
      airline: "American Airlines · Iberia",
      type: "nonstop",
      duration: "8h 20min",
      frequency: "2× daily",
      via: null,
      note: "American and Iberia operate twice-daily nonstop ORD→MAD, the most frequent Midwest-to-Spain connection. Valencia is 1.5h by AVE from Madrid."
    },
    entryStrategy: "Stay out of the city center where Chicago Fire dominates. Naperville, Schaumburg, and Elgin have the Hispanic youth soccer numbers and far less competition. An indoor training deal with an existing facility solves the winter problem without heavy capital investment. The Liga MX connection in these communities is the entry point for the La Liga conversation.",
    recommendation: "Spanish authenticity and an accessible La Liga platform. In a community that follows Liga MX and wants a real European pathway, that combination is hard to beat.",
    suitability: "Medium"
  },
  {
    id: "houston",
    name: "Houston",
    country: "USA",
    lat: 29.7604,
    lng: -95.3698,
    tier: 1,
    score: 84,
    oneLiner: "Largest absolute Hispanic population of any US metro. Zero European academy competition. Hot, flat, soccer-rich.",
    overview: "Houston has about 2.5 million Hispanic/Latino residents, 44% of the metro. That is the largest absolute number in the country. Add a warm year-round climate and expanding youth soccer infrastructure, and you have a natural market for a Spanish football academy. Houston Dynamo's academy is solid but not nationally dominant. No European club has a permanent presence here.",
    marketIndicators: {
      youthPopulation: "1.5M ages 6–18",
      participationRate: "30% soccer participation",
      growthTrend: "+14% over 5 years",
      hispanicPopulation: "44%",
      mlsPresence: "Houston Dynamo FC (established MLS academy; several Homegrown players produced; also operates Dash Women's team with youth development)"
    },
    competitiveLandscape: {
      europeanAcademies: ["No permanent European club academy programs established"],
      marketSaturation: "Low",
      gap: "Given its size, growth, and the complete absence of any European club development, Houston might be the single largest underserved academy market in North America."
    },
    partnerships: [
      { name: "University of Houston Cougars Soccer", type: "University", note: "American Athletic Conference program in the heart of the city with community ties", website: "https://uhcougars.com/sports/mens-soccer" },
      { name: "Rice University", type: "University", note: "AAC program with strong academic prestige; appeals to academically-oriented families", website: "https://riceowls.com/sports/mens-soccer" },
      { name: "Houston Dynamo FC Academy", type: "Club", note: "Potential observation and feeder arrangement for U12–U14 age groups below MLS Homegrown priority", website: "https://www.houstondynamofc.com/academy" }
    ],
    scores: {
      youthMarket: 90,
      marketGap: 90,
      commercial: 78,
      operational: 85,
      partnerships: 68,
      scalability: 88
    },
    strengths: [
      "Largest Hispanic/Latino absolute population in any US metro. Cultural fit with a Spanish brand is unmatched.",
      "Warm year-round climate. No weather downtime for training.",
      "Zero European academy competition. Wide open market.",
      "Lower operational and real estate costs than LA, Miami, or NY."
    ],
    risks: [
      "Extreme summer heat and humidity (June–September) requires covered or climate-controlled training facilities",
      "Smaller commercial sponsorship market relative to coastal cities"
    ],
    image: "https://images.unsplash.com/photo-1530089711124-9ca31fb9e863?auto=format&fit=crop&w=800&h=320&q=80",
    flightRoute: {
      originCode: "IAH",
      airline: "United · Air France · Lufthansa",
      type: "connecting",
      duration: "~14h total",
      frequency: "Daily (via hubs)",
      via: "LHR / CDG",
      note: "No nonstop service to Spain from Houston. Typical routing connects via London Heathrow, Paris CDG, or Frankfurt. Total journey ~13-14 hours depending on connection."
    },
    entryStrategy: "Sugar Land, Katy, and The Woodlands are the target, not Houston proper. That suburban corridor has the income, the participation rates, and the Hispanic family density that make this work. Partner with a USL League One or Two club for games. Houston is also three hours from Mexico City, which opens a cross-border scouting angle worth developing.",
    recommendation: "Villarreal can be the authentic La Liga gateway for the largest Hispanic community in North America. No European club has claimed this market yet.",
    suitability: "High"
  }
];
