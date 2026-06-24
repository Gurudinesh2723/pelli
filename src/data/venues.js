// ─── Vivaha Wedding Marketplace — Venue Data ────────────────────────────────

// ─── Image helper ────────────────────────────────────────────────────────────
function sImg(keyword, i) {
  const ids = [
    '1519167758481-83f550bb49b3','1464366400600-7168b8af9bc3','1566073771259-6a6150012585',
    '1571896349842-33c89424de2d','1542314831-de8b4b7e2f20','1578683010236-d716f9a3f461',
    '1519225421980-715cb0215aed','1464699908537-0954e50791ee','1553434320-e9f5757140b4',
    '1530023367847-a683933f4172','1517457373958-b7bdd4587205','1561501900-e5c22cc1ace1',
    '1600585154340-be6161a56a0c','1571003123894-1f0594d2b5d9','1533395427226-788cee25cc7b'
  ];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=600&h=400&fit=crop&auto=format&q=80`;
}

// ─── Seeded random ───────────────────────────────────────────────────────────
function seededRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function seededRandRange(seed, min, max) {
  return Math.floor(seededRand(seed) * (max - min + 1)) + min;
}

function seededPick(seed, arr) {
  return arr[Math.floor(seededRand(seed) * arr.length)];
}

function seededPickN(seed, arr, n) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(seededRand(seed + i) * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, n);
}

// ─── Cities (41 main + 8 destination-only = 49) ─────────────────────────────
export const cities = [
  // Main cities
  { name: 'Hyderabad',      state: 'Telangana',         lat: 17.3850, lng: 78.4867, isDestination: false },
  { name: 'Bengaluru',      state: 'Karnataka',         lat: 12.9716, lng: 77.5946, isDestination: false },
  { name: 'Chennai',        state: 'Tamil Nadu',        lat: 13.0827, lng: 80.2707, isDestination: false },
  { name: 'Mumbai',         state: 'Maharashtra',       lat: 19.0760, lng: 72.8777, isDestination: false },
  { name: 'Pune',           state: 'Maharashtra',       lat: 18.5204, lng: 73.8567, isDestination: false },
  { name: 'Delhi',          state: 'Delhi',             lat: 28.7041, lng: 77.1025, isDestination: false },
  { name: 'Noida',          state: 'Uttar Pradesh',     lat: 28.5355, lng: 77.3910, isDestination: false },
  { name: 'Gurgaon',        state: 'Haryana',           lat: 28.4595, lng: 77.0266, isDestination: false },
  { name: 'Jaipur',         state: 'Rajasthan',         lat: 26.9124, lng: 75.7873, isDestination: true },
  { name: 'Udaipur',        state: 'Rajasthan',         lat: 24.5854, lng: 73.7125, isDestination: true },
  { name: 'Jodhpur',        state: 'Rajasthan',         lat: 26.2389, lng: 73.0243, isDestination: true },
  { name: 'Ahmedabad',      state: 'Gujarat',           lat: 23.0225, lng: 72.5714, isDestination: false },
  { name: 'Surat',          state: 'Gujarat',           lat: 21.1702, lng: 72.8311, isDestination: false },
  { name: 'Vadodara',       state: 'Gujarat',           lat: 22.3072, lng: 73.1812, isDestination: false },
  { name: 'Indore',         state: 'Madhya Pradesh',    lat: 22.7196, lng: 75.8577, isDestination: false },
  { name: 'Bhopal',         state: 'Madhya Pradesh',    lat: 23.2599, lng: 77.4126, isDestination: false },
  { name: 'Nagpur',         state: 'Maharashtra',       lat: 21.1458, lng: 79.0882, isDestination: false },
  { name: 'Nashik',         state: 'Maharashtra',       lat: 19.9975, lng: 73.7898, isDestination: false },
  { name: 'Kolkata',        state: 'West Bengal',       lat: 22.5726, lng: 88.3639, isDestination: false },
  { name: 'Bhubaneswar',    state: 'Odisha',            lat: 20.2961, lng: 85.8245, isDestination: false },
  { name: 'Ranchi',         state: 'Jharkhand',         lat: 23.3441, lng: 85.3096, isDestination: false },
  { name: 'Patna',          state: 'Bihar',             lat: 25.6093, lng: 85.1376, isDestination: false },
  { name: 'Lucknow',        state: 'Uttar Pradesh',     lat: 26.8467, lng: 80.9462, isDestination: false },
  { name: 'Kanpur',         state: 'Uttar Pradesh',     lat: 26.4499, lng: 80.3319, isDestination: false },
  { name: 'Varanasi',       state: 'Uttar Pradesh',     lat: 25.3176, lng: 82.9739, isDestination: false },
  { name: 'Chandigarh',     state: 'Chandigarh',        lat: 30.7333, lng: 76.7794, isDestination: false },
  { name: 'Amritsar',       state: 'Punjab',            lat: 31.6340, lng: 74.8723, isDestination: false },
  { name: 'Dehradun',       state: 'Uttarakhand',       lat: 30.3165, lng: 78.0322, isDestination: false },
  { name: 'Guwahati',       state: 'Assam',             lat: 26.1445, lng: 91.7362, isDestination: false },
  { name: 'Kochi',          state: 'Kerala',            lat: 9.9312,  lng: 76.2673, isDestination: true },
  { name: 'Trivandrum',     state: 'Kerala',            lat: 8.5241,  lng: 76.9366, isDestination: false },
  { name: 'Mysore',         state: 'Karnataka',         lat: 12.2958, lng: 76.6394, isDestination: false },
  { name: 'Mangalore',      state: 'Karnataka',         lat: 12.9141, lng: 74.8560, isDestination: false },
  { name: 'Coimbatore',     state: 'Tamil Nadu',        lat: 11.0168, lng: 76.9558, isDestination: false },
  { name: 'Madurai',        state: 'Tamil Nadu',        lat: 9.9252,  lng: 78.1198, isDestination: false },
  { name: 'Trichy',         state: 'Tamil Nadu',        lat: 10.7905, lng: 78.7047, isDestination: false },
  { name: 'Vijayawada',     state: 'Andhra Pradesh',    lat: 16.5062, lng: 80.6480, isDestination: false },
  { name: 'Visakhapatnam',  state: 'Andhra Pradesh',    lat: 17.6868, lng: 83.2185, isDestination: false },
  { name: 'Warangal',       state: 'Telangana',         lat: 17.9784, lng: 79.5941, isDestination: false },
  { name: 'Goa',            state: 'Goa',               lat: 15.2993, lng: 74.1240, isDestination: true },
  { name: 'Pondicherry',    state: 'Puducherry',        lat: 11.9416, lng: 79.8083, isDestination: true },

  // Destination-only cities
  { name: 'Shimla',         state: 'Himachal Pradesh',  lat: 31.1048, lng: 77.1734, isDestination: true },
  { name: 'Manali',         state: 'Himachal Pradesh',  lat: 32.2396, lng: 77.1887, isDestination: true },
  { name: 'Mussoorie',      state: 'Uttarakhand',       lat: 30.4598, lng: 78.0644, isDestination: true },
  { name: 'Ooty',           state: 'Tamil Nadu',        lat: 11.4102, lng: 76.6950, isDestination: true },
  { name: 'Coorg',          state: 'Karnataka',         lat: 12.3375, lng: 75.8069, isDestination: true },
  { name: 'Rishikesh',      state: 'Uttarakhand',       lat: 30.0869, lng: 78.2676, isDestination: true },
  { name: 'Mahabalipuram',  state: 'Tamil Nadu',        lat: 12.6269, lng: 80.1927, isDestination: true },
  { name: 'Andaman',        state: 'Andaman',           lat: 11.7401, lng: 92.6586, isDestination: true },
];

// ─── Venue types ─────────────────────────────────────────────────────────────
export const venueTypes = [
  'All', 'Banquet Hall', 'Marriage Hall', 'Convention Center', 'Resort', 'Hotel',
  'Farmhouse', 'Beach Venue', 'Palace', 'Fort', 'Heritage Property',
  'Temple Venue', 'Church Venue', 'Community Hall', 'Destination Wedding Venue',
  'Lawn', 'Garden', 'Rooftop Venue', 'Poolside Venue', 'Private Villa', 'Club House'
];

// ─── Features ────────────────────────────────────────────────────────────────
export const venueFeatures = [
  'Parking Available', 'AC Hall', 'Outdoor Lawn', 'Indoor Hall', 'Rooms Available',
  'Catering Available', 'Decoration Available', 'DJ Available', 'Alcohol Allowed',
  'Fireworks Allowed', 'Poolside Venue', 'Wheelchair Accessible', 'Pet Friendly',
  'Bridal Suite', 'Generator Backup', 'Valet Parking', 'Sound System Included',
  'Stage Setup Included'
];

// ─── Capacity ranges ────────────────────────────────────────────────────────
export const capacityRanges = [
  { label: 'All',        min: 0,    max: Infinity },
  { label: '50–100',     min: 50,   max: 100 },
  { label: '100–250',    min: 100,  max: 250 },
  { label: '250–500',    min: 250,  max: 500 },
  { label: '500–1000',   min: 500,  max: 1000 },
  { label: '1000–2000',  min: 1000, max: 2000 },
  { label: '2000+',      min: 2000, max: Infinity },
];

// ─── Budget ranges ──────────────────────────────────────────────────────────
export const budgetRanges = [
  { label: 'All',              min: 0,       max: Infinity },
  { label: 'Under ₹50,000',   min: 0,       max: 50000 },
  { label: '₹50K – ₹1 Lakh',  min: 50000,   max: 100000 },
  { label: '₹1L – ₹3 Lakhs',  min: 100000,  max: 300000 },
  { label: '₹3L – ₹5 Lakhs',  min: 300000,  max: 500000 },
  { label: '₹5L – ₹10 Lakhs', min: 500000,  max: 1000000 },
  { label: '₹10 Lakhs+',      min: 1000000, max: Infinity },
];

// ─── Occasions ──────────────────────────────────────────────────────────────
export const venueOccasions = [
  'All', 'Wedding', 'Reception', 'Engagement', 'Sangeet', 'Mehendi',
  'Haldi', 'Cocktail Party', 'Bachelor Party', 'Anniversary',
  'Corporate Event', 'Birthday Party'
];

// ─── Quick tabs ─────────────────────────────────────────────────────────────
export const venueQuickTabs = [
  'All', 'Popular', 'Luxury', 'Budget', 'Destination', 'Palace',
  'Resort', 'Farmhouse', 'Beach', 'Newly Added', 'Trending'
];

// ─── Sort options ───────────────────────────────────────────────────────────
export const venueSortOptions = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'popular',     label: 'Most Popular' },
  { value: 'rating',      label: 'Highest Rated' },
  { value: 'price-low',   label: 'Lowest Price' },
  { value: 'price-high',  label: 'Highest Price' },
  { value: 'capacity',    label: 'Capacity' },
  { value: 'newest',      label: 'Newest' },
];

// ─── Venue name templates per type ──────────────────────────────────────────
const nameTemplates = {
  'Banquet Hall': [
    'The Grand Banquet', 'Emerald Banquet Hall', 'Royal Banquet Palace', 'Crystal Banquet',
    'Golden Banquet Hall', 'Imperial Banquet', 'Sapphire Banquet', 'Majestic Banquet Hall',
    'Diamond Banquet', 'Platinum Banquet Hall'
  ],
  'Marriage Hall': [
    'Shubh Vivah Hall', 'Kalyana Mandapam', 'Sri Lakshmi Marriage Hall', 'Mangal Marriage Hall',
    'Auspicious Marriage Hall', 'Sai Marriage Hall', 'Sri Krishna Kalyana Mandapam',
    'Pavithra Marriage Hall', 'Divya Marriage Hall', 'Sri Ganesh Marriage Hall'
  ],
  'Convention Center': [
    'Grand Convention Center', 'Metro Convention Hall', 'City Convention Center',
    'Prime Convention Center', 'Elite Convention Hall', 'Royal Convention Center',
    'Pinnacle Convention Hall', 'Horizon Convention Center', 'Summit Convention Hall',
    'Central Convention Center'
  ],
  'Resort': [
    'Lakeside Resort', 'The Grand Resort', 'Paradise Resort & Spa', 'Serenity Resort',
    'Greenwood Resort', 'Sunset Resort', 'Silver Oak Resort', 'Mountain View Resort',
    'Harmony Resort', 'Windmill Resort'
  ],
  'Hotel': [
    'The Regal Hotel', 'Hotel Grand Plaza', 'Royal Orchid Hotel', 'Hotel Sapphire Inn',
    'The Crown Hotel', 'Hotel Imperial', 'Palazzo Hotel', 'Hotel Monarch',
    'The Heritage Hotel', 'Hotel Royal Garden'
  ],
  'Farmhouse': [
    'Green Meadows Farm', 'Sunset Farmhouse', 'The Rustic Farmhouse', 'Golden Acres Farm',
    'Countryside Farmhouse', 'Natures Bliss Farmhouse', 'The Barn Farmhouse',
    'Olive Grove Farm', 'Wildflower Farmhouse', 'Moonlit Farmhouse'
  ],
  'Beach Venue': [
    'Azure Beach Resort', 'Seaside Paradise', 'Ocean Breeze Venue', 'Coral Beach Club',
    'Sandy Shores Venue', 'Tidal Wave Beach Resort', 'Oceanfront Venue',
    'Beachside Bliss', 'Palm Beach Venue', 'Sunset Beach Club'
  ],
  'Palace': [
    'Raj Mahal Palace', 'Royal Heritage Palace', 'The Ivory Palace', 'Maharaja Palace',
    'Golden Crown Palace', 'Amber Palace Venue', 'Sheesh Mahal Palace',
    'Padmini Palace', 'Raniwara Palace', 'Noor Mahal Palace'
  ],
  'Fort': [
    'Rajputana Fort Venue', 'The Golden Fort', 'Heritage Fort Hall', 'Amber Fort Venue',
    'Kumbhalgarh Fort Hall', 'Warrior Fort Venue', 'Shahi Fort Hall',
    'Mehrangarh Fort Venue', 'Junagarh Fort Hall', 'Chittorgarh Fort Venue'
  ],
  'Heritage Property': [
    'The Heritage Haveli', 'Vintage Heritage Hall', 'Royal Heritage Mansion',
    'Colonial Heritage Venue', 'Ancestral Heritage Hall', 'Grand Heritage Bungalow',
    'Victorian Heritage Venue', 'Timeless Heritage Hall', 'Noble Heritage House',
    'Classic Heritage Venue'
  ],
  'Temple Venue': [
    'Sri Venkateswara Kalyana Mandapam', 'Divine Temple Hall', 'Sacred Temple Venue',
    'Lakshmi Narasimha Temple Hall', 'Ayyappa Temple Venue', 'Shiva Temple Hall',
    'Ganesh Temple Venue', 'Rama Temple Hall', 'Hanuman Temple Venue',
    'Durga Temple Hall'
  ],
  'Church Venue': [
    'St. Mary Church Hall', 'Holy Cross Church Venue', 'Sacred Heart Church Hall',
    'Christ Church Venue', 'St. Thomas Church Hall', 'Cathedral Church Venue',
    'Grace Church Hall', 'Trinity Church Venue', 'St. Andrews Church Hall',
    'St. Josephs Church Venue'
  ],
  'Community Hall': [
    'City Community Hall', 'Peoples Community Hall', 'Civic Community Center',
    'Unity Community Hall', 'Metro Community Center', 'Harmony Community Hall',
    'Town Community Hall', 'Central Community Center', 'District Community Hall',
    'Modern Community Center'
  ],
  'Destination Wedding Venue': [
    'Dreamscape Destination Venue', 'Heavenly Destination Resort', 'Paradise Destination Venue',
    'Enchanted Destination Resort', 'Blissful Destination Hall', 'Serenity Destination Venue',
    'Majestic Destination Resort', 'Utopia Destination Venue', 'Celestial Destination Hall',
    'Nirvana Destination Venue'
  ],
  'Lawn': [
    'Green Garden Lawn', 'Sunrise Lawn Venue', 'Golden Lawn', 'Royal Lawn Venue',
    'Emerald Lawn', 'Moonlight Lawn', 'Silver Lawn Venue', 'Jasmine Lawn',
    'Lotus Lawn Venue', 'Pearl Lawn'
  ],
  'Garden': [
    'Rose Garden Venue', 'Lily Garden', 'Jasmine Garden Venue', 'Orchid Garden',
    'Tulip Garden Venue', 'Marigold Garden', 'Bougainvillea Garden Venue',
    'Lavender Garden', 'Hibiscus Garden Venue', 'Sunflower Garden'
  ],
  'Rooftop Venue': [
    'Skyline Rooftop', 'The Terrace Rooftop Venue', 'Cloud Nine Rooftop',
    'Starlight Rooftop Venue', 'Horizon Rooftop', 'Pinnacle Rooftop Venue',
    'Sky Lounge Rooftop', 'Moonrise Rooftop Venue', 'Zenith Rooftop',
    'Celestial Rooftop Venue'
  ],
  'Poolside Venue': [
    'Aqua Poolside Venue', 'Crystal Pool Club', 'Blue Lagoon Poolside',
    'Sapphire Poolside Venue', 'The Splash Pool Club', 'Oasis Poolside Venue',
    'Serenity Poolside', 'Azure Poolside Club', 'Cascade Poolside Venue',
    'Infinity Pool Venue'
  ],
  'Private Villa': [
    'The Royal Villa', 'Sunset Private Villa', 'Heritage Villa Venue', 'Emerald Villa',
    'The Grand Villa', 'Riverside Private Villa', 'Hilltop Villa Venue',
    'Ivory Private Villa', 'Jasmine Villa', 'Golden Villa Venue'
  ],
  'Club House': [
    'Elite Club House', 'Royal Club House', 'Grand Club House', 'Premier Club House',
    'The Platinum Club', 'Metro Club House', 'City Club House', 'Heritage Club House',
    'Crown Club House', 'Diamond Club House'
  ],
};

// ─── Coastal and Rajasthan city helpers ─────────────────────────────────────
const beachCities = new Set(['Goa', 'Kochi', 'Mangalore', 'Pondicherry', 'Visakhapatnam', 'Andaman', 'Mahabalipuram', 'Trivandrum', 'Chennai', 'Mumbai']);
const rajasthanCities = new Set(['Jaipur', 'Udaipur', 'Jodhpur']);
const hillStations = new Set(['Shimla', 'Manali', 'Mussoorie', 'Ooty', 'Coorg', 'Rishikesh', 'Dehradun']);
const destinationOnlyCities = new Set(['Shimla', 'Manali', 'Mussoorie', 'Ooty', 'Coorg', 'Rishikesh', 'Mahabalipuram', 'Andaman']);

// ─── Badge cycle ────────────────────────────────────────────────────────────
const badgeCycle = [null, 'trending', null, 'new', null, null, 'popular', null, null, 'trending'];

// ─── Occasions (without 'All') for picking ──────────────────────────────────
const occasionsList = venueOccasions.filter(o => o !== 'All');

// ─── Type pools per city category ───────────────────────────────────────────
const commonTypes = ['Banquet Hall', 'Marriage Hall', 'Convention Center', 'Hotel', 'Farmhouse', 'Lawn', 'Garden', 'Rooftop Venue', 'Poolside Venue', 'Community Hall', 'Club House', 'Private Villa'];
const beachTypes  = ['Beach Venue', 'Resort', 'Hotel', 'Destination Wedding Venue', 'Private Villa', 'Farmhouse', 'Banquet Hall', 'Poolside Venue', 'Lawn', 'Garden'];
const rajTypes    = ['Palace', 'Fort', 'Heritage Property', 'Hotel', 'Resort', 'Banquet Hall', 'Farmhouse', 'Destination Wedding Venue', 'Lawn', 'Rooftop Venue'];
const hillTypes   = ['Resort', 'Destination Wedding Venue', 'Hotel', 'Private Villa', 'Farmhouse', 'Heritage Property', 'Garden', 'Lawn', 'Club House', 'Rooftop Venue'];
const metroTypes  = ['Banquet Hall', 'Marriage Hall', 'Convention Center', 'Hotel', 'Farmhouse', 'Lawn', 'Garden', 'Rooftop Venue', 'Poolside Venue', 'Club House', 'Private Villa', 'Heritage Property', 'Resort', 'Community Hall'];

// ─── Tier descriptions ──────────────────────────────────────────────────────
const tierDescriptions = {
  luxury:  ['Perfect for grand celebrations with world-class amenities and impeccable service.',
            'An opulent venue offering a magnificent setting for your dream wedding.',
            'Experience unmatched luxury with premium decor, fine dining, and dedicated wedding planners.'],
  premium: ['A wonderful venue combining elegance with comfort for your special day.',
            'Offering premium facilities and beautiful ambiance for memorable celebrations.',
            'An ideal blend of sophistication and warmth for your wedding festivities.'],
  budget:  ['An affordable and charming venue perfect for intimate wedding celebrations.',
            'Great value with all essential amenities for a beautiful wedding experience.',
            'A budget-friendly venue that does not compromise on quality or charm.']
};

// ─── makeVenue ──────────────────────────────────────────────────────────────
function makeVenue(id, name, city, type, tier) {
  const s = id * 7 + 13; // base seed

  // Capacity
  const capacity =
    tier === 'luxury'  ? seededRandRange(s,     500, 2000) :
    tier === 'premium' ? seededRandRange(s,     200, 800)  :
                         seededRandRange(s,     50,  300);

  // Price per plate
  const pricePerPlate =
    tier === 'luxury'  ? seededRandRange(s + 1, 2000, 5000) :
    tier === 'premium' ? seededRandRange(s + 1, 800,  2000) :
                         seededRandRange(s + 1, 300,  800);

  // Starting cost
  const startingCost =
    tier === 'luxury'  ? seededRandRange(s + 2, 300000,  1500000) :
    tier === 'premium' ? seededRandRange(s + 2, 100000,  500000)  :
                         seededRandRange(s + 2, 30000,   150000);

  // Rooms
  const rooms =
    tier === 'luxury'  ? seededRandRange(s + 3, 30, 100) :
    tier === 'premium' ? seededRandRange(s + 3, 10, 40)  :
                         seededRandRange(s + 3, 0,  10);

  // Rating
  const ratingBase =
    tier === 'luxury'  ? 4.5 :
    tier === 'premium' ? 4.2 :
                         3.8;
  const ratingRange =
    tier === 'luxury'  ? 0.4 :
    tier === 'premium' ? 0.4 :
                         0.5;
  const rating = Math.round((ratingBase + seededRand(s + 4) * ratingRange) * 10) / 10;

  // Reviews
  const reviews = seededRandRange(s + 5, 50, 800);

  // Features — pick 6 to 10
  const featureCount = seededRandRange(s + 6, 6, 10);
  const features = seededPickN(s + 7, venueFeatures, featureCount);

  // Occasions — pick 3 to 6
  const occasionCount = seededRandRange(s + 8, 3, 6);
  const occasions = seededPickN(s + 9, occasionsList, occasionCount);

  // Badge
  const badge = badgeCycle[id % badgeCycle.length];

  // Description
  const descIdx = seededRandRange(s + 10, 0, 2);
  const descSuffix = tierDescriptions[tier][descIdx];
  const description = `${name} — a ${tier} ${type.toLowerCase()} in ${city.name}, ${city.state}. ${descSuffix}`;

  // Available days — 8 to 12 random days from 1-30
  const availCount = seededRandRange(s + 11, 8, 12);
  const allDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const available = seededPickN(s + 12, allDays, availCount).sort((a, b) => a - b);

  return {
    id: `v${id}`,
    name,
    location: city.name,
    state: city.state,
    venueType: type,
    tier,
    capacity,
    pricePerPlate,
    startingCost,
    rooms,
    rating,
    reviews,
    image: sImg(type, id),
    features,
    occasions,
    isDestination: city.isDestination || false,
    badge,
    description,
    packages: {
      basic:   startingCost,
      premium: Math.round(startingCost * 1.5),
      royal:   Math.round(startingCost * 2.5),
    },
    available,
  };
}

// ─── Generate venues ────────────────────────────────────────────────────────
const allVenues = [];
let venueId = 1;

// Track name templates usage per type to rotate through them
const nameCounters = {};

function getVenueName(type, city, localIdx) {
  const templates = nameTemplates[type];
  if (!templates) return `${type} ${city.name} ${localIdx + 1}`;
  if (!nameCounters[type]) nameCounters[type] = 0;
  const baseName = templates[nameCounters[type] % templates.length];
  nameCounters[type]++;
  // Append city name for uniqueness every other time
  if (localIdx % 3 === 1) return `${baseName} - ${city.name}`;
  if (localIdx % 3 === 2) return `${baseName} ${city.name}`;
  return baseName;
}

function getTypesForCity(city) {
  const name = city.name;
  if (beachCities.has(name) && rajasthanCities.has(name)) return [...new Set([...beachTypes, ...rajTypes])];
  if (beachCities.has(name))      return beachTypes;
  if (rajasthanCities.has(name))  return rajTypes;
  if (hillStations.has(name))     return hillTypes;
  // Metro / large cities
  if (['Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad'].includes(name)) return metroTypes;
  return commonTypes;
}

const tiers = ['luxury', 'premium', 'budget'];

cities.forEach((city, cityIdx) => {
  const isDestOnly = destinationOnlyCities.has(city.name);
  const count = isDestOnly ? seededRandRange(cityIdx * 31, 4, 5) : seededRandRange(cityIdx * 31, 8, 10);
  const typePool = getTypesForCity(city);

  for (let i = 0; i < count; i++) {
    const type = typePool[i % typePool.length];
    const tier = tiers[seededRandRange(venueId * 3 + cityIdx, 0, 2)];
    const name = getVenueName(type, city, i);
    allVenues.push(makeVenue(venueId, name, city, type, tier));
    venueId++;
  }
});

// ─── Exports ────────────────────────────────────────────────────────────────
export const venues = allVenues;

export const venueLocations = [
  'All',
  ...Array.from(new Set(allVenues.map(v => v.location))).sort()
];

export const destinationCities = cities.filter(c => c.isDestination);
