function sImg(keyword, i) {
  const ids = ['1519225421980-715cb0215aed','1478146059778-26028b07395a','1511795409834-ef04bbd61622','1519741497674-611481863552','1464366400600-7168b8af9bc3','1507504031003-b417219a0fde','1505236858219-8359eb29e329','1530023367847-a683933f4172','1469371670807-013ccf25f16a','1520854221256-17451cc331bf'];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=600&h=400&fit=crop&auto=format&q=80`;
}

function sr(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5;
  return x - Math.floor(x);
}

const decorData = [
  { name: 'Royal Mandap Decorators', cat: 'Mandap', loc: 'Mumbai', img: 'wedding-mandap', feat: ['Floral Mandap', 'LED Lighting', 'Royal Theme'] },
  { name: 'Blossom Floral Setup', cat: 'Floral', loc: 'Delhi', img: 'flower-arrangement', feat: ['Rose Petal Path', 'Floral Curtains', 'Centerpieces'] },
  { name: 'Sparkle Light Design', cat: 'Lighting', loc: 'Bangalore', img: 'fairy-lights', feat: ['Fairy Lights', 'Chandeliers', 'LED Walls'] },
  { name: 'Grand Entry Creators', cat: 'Entry', loc: 'Jaipur', img: 'wedding-entrance', feat: ['Fog Entry', 'Fireworks', 'LED Path'] },
  { name: 'Dream Stage Design', cat: 'Stage', loc: 'Hyderabad', img: 'wedding-stage', feat: ['LED Backdrop', 'Throne Setup', 'Flower Walls'] },
  { name: 'Bollywood Theme Decor', cat: 'Theme', loc: 'Mumbai', img: 'bollywood-wedding', feat: ['Movie Props', 'Red Carpet', 'Photo Booth'] },
  { name: 'Beach Wedding Setup', cat: 'Theme', loc: 'Goa', img: 'beach-decoration', feat: ['Beach Mandap', 'Shell Decor', 'Sunset Setup'] },
  { name: 'Royal Palace Decor', cat: 'Theme', loc: 'Udaipur', img: 'palace-decoration', feat: ['Palace Theme', 'Gold Accents', 'Heritage Look'] },
  { name: 'Garden Party Setup', cat: 'Theme', loc: 'Pune', img: 'garden-party', feat: ['Green Theme', 'Bamboo Arch', 'Fairy Garden'] },
  { name: 'Minimalist Modern Decor', cat: 'Stage', loc: 'Chennai', img: 'minimal-decor', feat: ['Clean Lines', 'White & Gold', 'Geometric'] },
  { name: 'Haldi Ceremony Decor', cat: 'Floral', loc: 'Kolkata', img: 'haldi-ceremony', feat: ['Marigold', 'Yellow Theme', 'Rustic Setup'] },
  { name: 'Sangeet Night Setup', cat: 'Stage', loc: 'Delhi', img: 'sangeet-stage', feat: ['Dance Floor', 'DJ Booth', 'Neon Lights'] },
  { name: 'Mehendi Garden Decor', cat: 'Floral', loc: 'Jaipur', img: 'mehendi-decoration', feat: ['Cushion Seating', 'Umbrella Decor', 'Colorful'] },
  { name: 'Reception Grand Setup', cat: 'Stage', loc: 'Mumbai', img: 'reception-stage', feat: ['Grand Stage', 'Pyrotechnics', 'LED Screen'] },
  { name: 'Car Decoration', cat: 'Entry', loc: 'All Cities', img: 'wedding-car', feat: ['Floral Car', 'Ribbon Decor', 'Just Married Sign'] },
  { name: 'Fairy Tale Theme', cat: 'Theme', loc: 'Bangalore', img: 'fairytale-wedding', feat: ['Castle Props', 'Carriage', 'Fog Machine'] },
  { name: 'Rustic Barn Decor', cat: 'Theme', loc: 'Coorg', img: 'rustic-wedding', feat: ['Wooden Props', 'Mason Jars', 'Burlap'] },
  { name: 'Crystal Chandelier Setup', cat: 'Lighting', loc: 'Hyderabad', img: 'crystal-chandelier', feat: ['Crystal Drops', 'Spot Lights', 'Ambience'] },
  { name: 'Traditional South Decor', cat: 'Mandap', loc: 'Chennai', img: 'south-indian-wedding', feat: ['Banana Leaves', 'Mango Decor', 'Kolam'] },
  { name: 'Moroccan Theme Setup', cat: 'Theme', loc: 'Delhi', img: 'moroccan-decor', feat: ['Lanterns', 'Carpets', 'Cushions'] },
  { name: 'Vintage Photo Booth', cat: 'Entry', loc: 'Mumbai', img: 'photo-booth', feat: ['Vintage Frame', 'Props', 'Instant Print'] },
  { name: 'LED Tunnel Entry', cat: 'Entry', loc: 'Bangalore', img: 'led-tunnel', feat: ['LED Archway', 'Music Sync', 'Fog Entry'] },
  { name: 'Tropical Paradise Decor', cat: 'Theme', loc: 'Kerala', img: 'tropical-decor', feat: ['Palm Leaves', 'Coconut Lamps', 'Beach Vibes'] },
  { name: 'Paper Flower Wall', cat: 'Floral', loc: 'Pune', img: 'paper-flowers', feat: ['Giant Flowers', 'Custom Colors', 'Photo Wall'] },
  { name: 'Galaxy Night Theme', cat: 'Theme', loc: 'Hyderabad', img: 'galaxy-theme', feat: ['Starry Ceiling', 'Blue Lighting', 'Moon Props'] },
  { name: 'Floral Swing Setup', cat: 'Floral', loc: 'Jaipur', img: 'floral-swing', feat: ['Rose Swing', 'Photo Op', 'Garden Feel'] },
  { name: 'Traditional North Mandap', cat: 'Mandap', loc: 'Delhi', img: 'north-indian-mandap', feat: ['Phool Ki Chadar', 'Fire Pit', 'Floral Dome'] },
  { name: 'Neon Sign Decoration', cat: 'Lighting', loc: 'Mumbai', img: 'neon-sign', feat: ['Custom Neon', 'Couple Names', 'LED Text'] },
  { name: 'Royal Elephant Entry', cat: 'Entry', loc: 'Jaipur', img: 'elephant-decoration', feat: ['Decorated Elephant', 'Royal Path', 'Drum Entry'] },
  { name: 'Floating Candle Setup', cat: 'Lighting', loc: 'Udaipur', img: 'floating-candles', feat: ['Pool Candles', 'Flower Petals', 'Ambient Light'] },
  { name: 'Mughal Garden Decor', cat: 'Theme', loc: 'Agra', img: 'mughal-garden-decor', feat: ['Fountains', 'Arches', 'Marble Look'] },
  { name: 'Tent & Shamiyana', cat: 'Mandap', loc: 'Chandigarh', img: 'wedding-tent', feat: ['Premium Fabric', 'Chandelier', 'Draped Ceiling'] },
  { name: 'Origami Art Decor', cat: 'Theme', loc: 'Bangalore', img: 'origami-decoration', feat: ['Paper Cranes', 'Hanging Stars', 'Artistic'] },
  { name: 'Mirror Work Setup', cat: 'Stage', loc: 'Ahmedabad', img: 'mirror-decor', feat: ['Mirror Panels', 'Reflection Effect', 'Glamorous'] },
  { name: 'Lavender Field Theme', cat: 'Floral', loc: 'Ooty', img: 'lavender-field', feat: ['Lavender Bunches', 'Purple Theme', 'Fragrant'] },
  { name: 'Balloon Arch Setup', cat: 'Entry', loc: 'Delhi', img: 'balloon-arch', feat: ['Custom Colors', 'Organic Arch', 'Confetti'] },
  { name: 'Cocktail Lounge Decor', cat: 'Stage', loc: 'Mumbai', img: 'cocktail-lounge', feat: ['Bar Setup', 'High Tables', 'Mood Lighting'] },
  { name: 'Rangoli Art Floor', cat: 'Mandap', loc: 'Pune', img: 'rangoli-art', feat: ['Traditional Rangoli', 'Custom Design', 'Floor Art'] },
  { name: 'Winter Wonderland', cat: 'Theme', loc: 'Shimla', img: 'winter-wedding', feat: ['Snow Machine', 'White Theme', 'Fur Throws'] },
  { name: 'Sunflower Field Decor', cat: 'Floral', loc: 'Coimbatore', img: 'sunflower-decoration', feat: ['Sunflower Walls', 'Yellow Theme', 'Cheerful'] },
  { name: 'Drone Light Show', cat: 'Lighting', loc: 'Bangalore', img: 'drone-light-show', feat: ['100 Drones', 'Custom Shapes', 'Night Show'] },
  { name: 'Rajasthani Folk Entry', cat: 'Entry', loc: 'Jodhpur', img: 'rajasthani-entry', feat: ['Folk Artists', 'Kalbeliya Dance', 'Royal Entry'] },
  { name: 'Underwater Theme', cat: 'Theme', loc: 'Chennai', img: 'underwater-theme', feat: ['Blue Lights', 'Coral Props', 'Fish Tanks'] },
  { name: 'Cloud Ceiling Setup', cat: 'Stage', loc: 'Hyderabad', img: 'cloud-ceiling', feat: ['Cotton Clouds', 'Hanging Lights', 'Dreamy'] },
  { name: 'Terracotta Art Decor', cat: 'Mandap', loc: 'Jaipur', img: 'terracotta-decor', feat: ['Clay Pots', 'Earthen Lamps', 'Eco Theme'] },
  { name: 'Rose Petal Pathway', cat: 'Floral', loc: 'Mumbai', img: 'rose-petals', feat: ['Rose Path', 'Petal Rain', 'Fragrant Walk'] },
  { name: 'Glitter & Sequin Wall', cat: 'Stage', loc: 'Delhi', img: 'sequin-wall', feat: ['Shimmer Wall', 'Photo Backdrop', 'Glamorous'] },
  { name: 'Lantern Night Decor', cat: 'Lighting', loc: 'Jaipur', img: 'paper-lanterns', feat: ['Hanging Lanterns', 'Candle Light', 'Warm Glow'] },
  { name: 'Heritage Haveli Decor', cat: 'Mandap', loc: 'Udaipur', img: 'haveli-decor', feat: ['Traditional', 'Brass Decor', 'Heritage Feel'] },
  { name: 'Confetti Blast Entry', cat: 'Entry', loc: 'Mumbai', img: 'confetti-celebration', feat: ['Confetti Cannon', 'Sparklers', 'Grand Entry'] },
];

const locToState = {
  'Mumbai': 'Maharashtra', 'Delhi': 'Delhi', 'Bangalore': 'Karnataka', 'Jaipur': 'Rajasthan',
  'Hyderabad': 'Telangana', 'Goa': 'Goa', 'Udaipur': 'Rajasthan', 'Pune': 'Maharashtra',
  'Chennai': 'Tamil Nadu', 'Kolkata': 'West Bengal', 'All Cities': 'Pan India', 'Coorg': 'Karnataka',
  'Kerala': 'Kerala', 'Agra': 'Uttar Pradesh', 'Chandigarh': 'Chandigarh', 'Ahmedabad': 'Gujarat',
  'Ooty': 'Tamil Nadu', 'Shimla': 'Himachal Pradesh', 'Coimbatore': 'Tamil Nadu',
  'Jodhpur': 'Rajasthan',
};

const catToDecorType = {
  'Mandap': 'Mandap', 'Floral': 'Floral', 'Lighting': 'Lighting',
  'Entry': 'Entry Decor', 'Stage': 'Stage Decor', 'Theme': 'Theme Decor',
};

const decorTypeExtended = [
  'Mandap', 'Floral', 'Lighting', 'Entry Decor', 'Stage Decor', 'Theme Decor',
  'Reception Decor', 'Haldi Decor', 'Mehendi Decor', 'Sangeet Decor',
  'Engagement Decor', 'Wedding Decor', 'Luxury Decor', 'Traditional Decor',
  'Destination Wedding Decor',
];

const styleList = [
  'Traditional', 'Royal', 'Floral', 'Modern', 'Minimalist', 'Vintage',
  'Luxury', 'Bollywood Theme', 'Palace Theme', 'Garden Theme', 'Beach Theme',
  'South Indian Theme', 'North Indian Theme',
];

const eventPool = ['Wedding', 'Reception', 'Engagement', 'Haldi', 'Mehendi', 'Sangeet', 'Cocktail', 'Corporate Event'];

const servicePool = [
  'Floral Setup', 'Mandap Design', 'Stage Decoration', 'Lighting Setup',
  'Entry Decor', 'Seating Arrangements', 'Table Decor', 'Backdrop Design', 'Photo Booth Setup',
];

const badgeCycle = [null, 'trending', null, 'new', null, null, 'top-rated', null, 'trending', null];

const tierList = ['luxury', 'premium', 'budget'];

const tierPriceRange = {
  luxury: [100000, 500000],
  premium: [40000, 150000],
  budget: [15000, 60000],
};

export const decorators = decorData.map((d, i) => {
  const s1 = sr(i + 1);
  const s2 = sr(i + 2);
  const s3 = sr(i + 3);
  const s4 = sr(i + 4);
  const s5 = sr(i + 5);
  const s6 = sr(i + 6);
  const s7 = sr(i + 7);
  const s8 = sr(i + 8);
  const s9 = sr(i + 9);
  const s10 = sr(i + 10);

  const tier = tierList[Math.floor(s1 * 3)];
  const [pMin, pMax] = tierPriceRange[tier];
  const price = pMin + Math.floor(s2 * (pMax - pMin));

  const baseType = catToDecorType[d.cat] || 'Theme Decor';
  const secondaryIdx = Math.floor(s3 * decorTypeExtended.length);
  const decorType = s3 > 0.5 ? decorTypeExtended[secondaryIdx] : baseType;

  const style = styleList[Math.floor(s4 * styleList.length)];

  // Pick 2-5 events
  const numEvents = 2 + Math.floor(s5 * 4);
  const shuffledEvents = [...eventPool].sort((a, b) => sr(i + eventPool.indexOf(a)) - sr(i + eventPool.indexOf(b)));
  const events = shuffledEvents.slice(0, numEvents);

  const experience = 3 + Math.floor(s6 * 13);
  const eventsCompleted = 100 + Math.floor(s7 * 901);
  const teamSize = 5 + Math.floor(s8 * 46);
  const portfolioCount = 50 + Math.floor(s9 * 451);
  const verified = s10 < 0.7;

  // Pick 3-6 services
  const numServices = 3 + Math.floor(sr(i + 11) * 4);
  const shuffledServices = [...servicePool].sort((a, b) => sr(i + servicePool.indexOf(a) + 20) - sr(i + servicePool.indexOf(b) + 20));
  const services = shuffledServices.slice(0, numServices);

  const badge = badgeCycle[i % badgeCycle.length];

  return {
    id: `d${i + 1}`,
    name: d.name,
    category: d.cat,
    price,
    rating: +(4.2 + s1 * 0.7).toFixed(1),
    reviews: 80 + Math.floor(s2 * 450),
    location: d.loc,
    image: sImg(d.img, i),
    features: d.feat,
    description: `${d.name} — professional ${d.cat.toLowerCase()} decoration services in ${d.loc} for your dream wedding.`,
    state: locToState[d.loc] || 'Maharashtra',
    decorType,
    style,
    events,
    tier,
    experience,
    eventsCompleted,
    teamSize,
    portfolioCount,
    verified,
    services,
    badge,
  };
});

export const decoratorCategories = ['All', 'Mandap', 'Floral', 'Lighting', 'Entry', 'Stage', 'Theme'];

export const decoratorTypes = ['All', 'Mandap', 'Floral', 'Lighting', 'Entry Decor', 'Stage Decor', 'Theme Decor', 'Reception Decor', 'Haldi Decor', 'Mehendi Decor', 'Sangeet Decor', 'Engagement Decor', 'Wedding Decor', 'Luxury Decor', 'Traditional Decor', 'Destination Wedding Decor'];

export const decoratorStyles = ['All', 'Traditional', 'Royal', 'Floral', 'Modern', 'Minimalist', 'Vintage', 'Luxury', 'Bollywood Theme', 'Palace Theme', 'Garden Theme', 'Beach Theme', 'South Indian Theme', 'North Indian Theme'];

export const decoratorEventTypes = ['All', 'Wedding', 'Reception', 'Engagement', 'Haldi', 'Mehendi', 'Sangeet', 'Cocktail', 'Corporate Event'];

export const decoratorBudgetRanges = [
  { label: 'All', min: 0, max: Infinity },
  { label: 'Under ₹25,000', min: 0, max: 25000 },
  { label: '₹25K–₹50K', min: 25000, max: 50000 },
  { label: '₹50K–₹1 Lakh', min: 50000, max: 100000 },
  { label: '₹1L–₹3 Lakhs', min: 100000, max: 300000 },
  { label: '₹3L–₹5 Lakhs', min: 300000, max: 500000 },
  { label: '₹5 Lakhs+', min: 500000, max: Infinity },
];

export const decoratorQuickTabs = ['All', 'Trending', 'Luxury', 'Budget', 'Most Booked', 'Top Rated', 'New Decorators'];