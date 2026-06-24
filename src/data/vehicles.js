function sImg(keyword, i) {
  const ids = ['1549317661-bd32c8ce0db2','1552519507-da3b142c6e3d','1503376780353-7e6692767b70','1494976388531-d1058494cdd8','1553440569-bcc63803a83d','1542362567-b07e54358753','1580273916550-e323be2ae537','1511919884226-fd3cad34687c','1502877338535-766e1452684a','1489824904134-891ab64532f1'];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=600&h=400&fit=crop&auto=format&q=80`;
}

const badges = ['trending', 'new', 'popular', null, null, null];
const tiers = ['luxury', 'budget', 'premium', null, null];
const brandsList = ['Rolls Royce', 'BMW', 'Mercedes', 'Audi', 'Jaguar', 'Bentley', 'Porsche', 'Tesla', 'Lexus', 'Range Rover', 'Toyota', 'Suzuki', 'Ford', 'Volkswagen', 'Force', 'Volvo'];
const vehicleTypes = ['Vintage Car', 'Horse Carriage', 'Luxury Sedan', 'Bus', 'Traveller', 'SUV', 'Limousine', 'Elephant', 'Cart', 'Electric', 'Helicopter', 'Boat', 'Van', 'Chariot', 'Doli', 'Auto', 'Bicycle', 'Tractor'];
const eventTypesList = ['Wedding', 'Baraat', 'Reception', 'Engagement', 'Pre-Wedding', 'Haldi', 'Mehendi', 'Sangeet'];
const durations = ['Per Day', 'Half Day', 'Full Event', '2 Days', '3 Days'];

const vehData = [
  { name: 'Vintage Rolls Royce', cat: 'Vintage', loc: 'Mumbai', img: 'vintage-rolls-royce', feat: ['Chauffeur', 'Decorated', 'AC'], brand: 'Rolls Royce', vType: 'Vintage Car', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Reception'], badge: 'trending', tier: 'luxury', verified: true },
  { name: 'Royal Horse Carriage', cat: 'Traditional', loc: 'Delhi', img: 'horse-carriage', feat: ['White Horse', 'Decorated', 'Baraat'], brand: null, vType: 'Horse Carriage', seats: 2, chauffeur: false, deco: true, fuel: false, events: ['Baraat', 'Wedding'], badge: 'popular', tier: 'premium', verified: true },
  { name: 'Convertible BMW', cat: 'Luxury', loc: 'Bangalore', img: 'bmw-convertible', feat: ['Open Top', 'Decorated', 'Chauffeur'], brand: 'BMW', vType: 'Luxury Sedan', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Reception', 'Pre-Wedding'], badge: 'trending', tier: 'luxury', verified: true },
  { name: 'Guest Bus (45 Seater)', cat: 'Guest', loc: 'All Cities', img: 'luxury-bus', feat: ['AC Bus', '45 Seats', 'Round Trip'], brand: 'Volvo', vType: 'Bus', seats: 45, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'budget', verified: true },
  { name: 'Tempo Traveller (15)', cat: 'Guest', loc: 'All Cities', img: 'tempo-traveller', feat: ['15 Seats', 'AC', 'Push Back'], brand: 'Force', vType: 'Traveller', seats: 15, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Sangeet'], badge: null, tier: 'budget', verified: false },
  { name: 'Mercedes S-Class', cat: 'Luxury', loc: 'Hyderabad', img: 'mercedes-sclass', feat: ['Premium', 'Chauffeur', 'Floral Decor'], brand: 'Mercedes', vType: 'Luxury Sedan', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Reception', 'Engagement'], badge: 'trending', tier: 'luxury', verified: true },
  { name: 'Decorated Elephant', cat: 'Traditional', loc: 'Jaipur', img: 'decorated-elephant', feat: ['Royal Entry', 'Decorated', 'Handler'], brand: null, vType: 'Elephant', seats: 2, chauffeur: false, deco: true, fuel: false, events: ['Baraat', 'Wedding'], badge: 'popular', tier: 'premium', verified: true },
  { name: 'Limousine Stretch', cat: 'Luxury', loc: 'Mumbai', img: 'stretch-limousine', feat: ['Stretch Limo', 'LED Inside', 'Champagne'], brand: 'Lincoln', vType: 'Limousine', seats: 8, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Reception', 'Engagement', 'Pre-Wedding'], badge: 'trending', tier: 'luxury', verified: true },
  { name: 'Sedan Fleet (5 Cars)', cat: 'Guest', loc: 'All Cities', img: 'sedan-fleet', feat: ['5 Sedans', 'Airport Pickup', 'VIP Guests'], brand: 'Toyota', vType: 'Luxury Sedan', seats: 25, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'budget', verified: true },
  { name: 'Buggy Cart Entry', cat: 'Traditional', loc: 'Pune', img: 'horse-buggy', feat: ['Vintage Buggy', 'Decorated', 'Unique'], brand: null, vType: 'Cart', seats: 2, chauffeur: false, deco: true, fuel: false, events: ['Wedding', 'Baraat'], badge: null, tier: null, verified: false },
  { name: 'Vintage Beetle', cat: 'Vintage', loc: 'Goa', img: 'vintage-beetle', feat: ['Classic Look', 'Photo Prop', 'Decorated'], brand: 'Volkswagen', vType: 'Vintage Car', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Pre-Wedding', 'Wedding'], badge: 'new', tier: 'budget', verified: true },
  { name: 'Audi A6 Premium', cat: 'Luxury', loc: 'Delhi', img: 'audi-car', feat: ['Luxury Sedan', 'Chauffeur', 'Decorated'], brand: 'Audi', vType: 'Luxury Sedan', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Engagement', 'Reception'], badge: null, tier: 'luxury', verified: true },
  { name: 'Camel Cart Entry', cat: 'Traditional', loc: 'Jodhpur', img: 'camel-cart', feat: ['Desert Theme', 'Traditional', 'Royal'], brand: null, vType: 'Cart', seats: 4, chauffeur: false, deco: true, fuel: false, events: ['Baraat', 'Wedding'], badge: null, tier: null, verified: false },
  { name: 'Mini Bus (25 Seater)', cat: 'Guest', loc: 'All Cities', img: 'mini-bus', feat: ['AC', '25 Seats', 'City Tour'], brand: 'Force', vType: 'Bus', seats: 25, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'budget', verified: true },
  { name: 'Vintage Ambassador', cat: 'Vintage', loc: 'Kolkata', img: 'ambassador-car', feat: ['Classic White', 'Retro', 'Photo Prop'], brand: 'Hindustan Motors', vType: 'Vintage Car', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Pre-Wedding'], badge: null, tier: 'budget', verified: false },
  { name: 'Range Rover Sport', cat: 'Luxury', loc: 'Mumbai', img: 'range-rover', feat: ['SUV', 'Premium', 'Chauffeur'], brand: 'Range Rover', vType: 'SUV', seats: 5, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Reception', 'Engagement'], badge: 'trending', tier: 'luxury', verified: true },
  { name: 'Decorated Mare', cat: 'Traditional', loc: 'Delhi', img: 'wedding-horse', feat: ['White Mare', 'Baraat', 'Decorated'], brand: null, vType: 'Horse Carriage', seats: 1, chauffeur: false, deco: true, fuel: false, events: ['Baraat'], badge: 'popular', tier: null, verified: true },
  { name: 'Toyota Innova Fleet', cat: 'Guest', loc: 'All Cities', img: 'toyota-innova', feat: ['7 Seater', '3 Cars', 'Family'], brand: 'Toyota', vType: 'Van', seats: 21, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'budget', verified: true },
  { name: 'Classic Ford Mustang', cat: 'Vintage', loc: 'Bangalore', img: 'ford-mustang', feat: ['Classic Muscle', 'Red Color', 'Photo Ready'], brand: 'Ford', vType: 'Vintage Car', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Pre-Wedding'], badge: 'new', tier: 'premium', verified: true },
  { name: 'BMW 7 Series', cat: 'Luxury', loc: 'Chennai', img: 'bmw-7series', feat: ['Flagship', 'Chauffeur', 'Premium'], brand: 'BMW', vType: 'Luxury Sedan', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Reception', 'Engagement'], badge: null, tier: 'luxury', verified: true },
  { name: 'Bullock Cart Decor', cat: 'Traditional', loc: 'Pune', img: 'bullock-cart', feat: ['Rustic Theme', 'Village Style', 'Photo Prop'], brand: null, vType: 'Cart', seats: 4, chauffeur: false, deco: true, fuel: false, events: ['Wedding', 'Haldi', 'Mehendi'], badge: null, tier: 'budget', verified: false },
  { name: 'Volvo Bus (50 Seater)', cat: 'Guest', loc: 'All Cities', img: 'volvo-bus', feat: ['AC Volvo', '50 Seats', 'Long Distance'], brand: 'Volvo', vType: 'Bus', seats: 50, chauffeur: true, deco: false, fuel: true, events: ['Wedding'], badge: null, tier: 'budget', verified: true },
  { name: 'Vintage Chevrolet', cat: 'Vintage', loc: 'Mumbai', img: 'vintage-chevrolet', feat: ['1957 Classic', 'Cream Color', 'Grand'], brand: 'Chevrolet', vType: 'Vintage Car', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Pre-Wedding'], badge: 'trending', tier: 'premium', verified: true },
  { name: 'Jaguar XF', cat: 'Luxury', loc: 'Hyderabad', img: 'jaguar-car', feat: ['British Luxury', 'Chauffeur', 'Elegant'], brand: 'Jaguar', vType: 'Luxury Sedan', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'luxury', verified: true },
  { name: 'Palanquin Doli', cat: 'Traditional', loc: 'Jaipur', img: 'wedding-doli', feat: ['Bridal Doli', 'Carriers', 'Traditional'], brand: null, vType: 'Doli', seats: 1, chauffeur: false, deco: true, fuel: false, events: ['Wedding'], badge: null, tier: null, verified: true },
  { name: 'Ertiga Fleet (4 Cars)', cat: 'Guest', loc: 'All Cities', img: 'suzuki-ertiga', feat: ['7 Seater', '4 Cars', 'Budget'], brand: 'Suzuki', vType: 'Van', seats: 28, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'budget', verified: false },
  { name: 'Vintage Fiat', cat: 'Vintage', loc: 'Goa', img: 'vintage-fiat', feat: ['Italian Classic', 'Compact', 'Charming'], brand: 'Fiat', vType: 'Vintage Car', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Pre-Wedding', 'Wedding'], badge: null, tier: 'budget', verified: false },
  { name: 'Bentley Continental', cat: 'Luxury', loc: 'Delhi', img: 'bentley-car', feat: ['Ultra Luxury', 'Chauffeur', 'VIP'], brand: 'Bentley', vType: 'Luxury Sedan', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Engagement', 'Reception'], badge: 'trending', tier: 'luxury', verified: true },
  { name: 'Tractor Trolley Entry', cat: 'Traditional', loc: 'Chandigarh', img: 'decorated-tractor', feat: ['Punjabi Style', 'Music System', 'Fun Entry'], brand: null, vType: 'Tractor', seats: 10, chauffeur: false, deco: true, fuel: false, events: ['Baraat', 'Wedding', 'Sangeet'], badge: null, tier: 'budget', verified: false },
  { name: 'Luxury Van (12 Seater)', cat: 'Guest', loc: 'All Cities', img: 'luxury-van', feat: ['12 Seats', 'AC', 'Entertainment'], brand: 'Toyota', vType: 'Van', seats: 12, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'budget', verified: true },
  { name: 'Vintage Jeep', cat: 'Vintage', loc: 'Jaipur', img: 'vintage-jeep', feat: ['Military Style', 'Open Top', 'Adventure'], brand: 'Jeep', vType: 'Vintage Car', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Pre-Wedding', 'Wedding'], badge: 'new', tier: null, verified: false },
  { name: 'Porsche Cayenne', cat: 'Luxury', loc: 'Mumbai', img: 'porsche-cayenne', feat: ['Sports SUV', 'Premium', 'Decorated'], brand: 'Porsche', vType: 'SUV', seats: 5, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Engagement'], badge: null, tier: 'luxury', verified: true },
  { name: 'Boat Entry on Lake', cat: 'Traditional', loc: 'Udaipur', img: 'wedding-boat', feat: ['Lake Boat', 'Flower Decor', 'Romantic'], brand: null, vType: 'Boat', seats: 6, chauffeur: false, deco: true, fuel: false, events: ['Wedding', 'Pre-Wedding'], badge: 'new', tier: 'premium', verified: true },
  { name: 'Winger (12 Seater)', cat: 'Guest', loc: 'All Cities', img: 'force-traveller', feat: ['12 Seats', 'AC', 'Pushback'], brand: 'Force', vType: 'Traveller', seats: 12, chauffeur: true, deco: false, fuel: true, events: ['Wedding'], badge: null, tier: 'budget', verified: false },
  { name: 'Vintage Morris Minor', cat: 'Vintage', loc: 'Pune', img: 'morris-minor', feat: ['British Classic', 'Green', 'Cute'], brand: 'Morris', vType: 'Vintage Car', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Pre-Wedding', 'Wedding'], badge: null, tier: 'budget', verified: false },
  { name: 'Audi Q7 SUV', cat: 'Luxury', loc: 'Bangalore', img: 'audi-q7', feat: ['7 Seater SUV', 'Premium', 'Chauffeur'], brand: 'Audi', vType: 'SUV', seats: 7, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'luxury', verified: true },
  { name: 'Chariot Entry', cat: 'Traditional', loc: 'Hyderabad', img: 'horse-chariot', feat: ['Golden Chariot', '2 Horses', 'Grand'], brand: null, vType: 'Chariot', seats: 2, chauffeur: false, deco: true, fuel: false, events: ['Baraat', 'Wedding'], badge: 'popular', tier: 'premium', verified: true },
  { name: 'AC Coach (40 Seater)', cat: 'Guest', loc: 'All Cities', img: 'ac-coach', feat: ['40 Seats', 'AC', 'Comfortable'], brand: 'Volvo', vType: 'Bus', seats: 40, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'budget', verified: true },
  { name: 'Vintage Land Rover', cat: 'Vintage', loc: 'Delhi', img: 'vintage-land-rover', feat: ['Safari Style', 'Green', 'Classic'], brand: 'Land Rover', vType: 'Vintage Car', seats: 5, chauffeur: true, deco: true, fuel: true, events: ['Pre-Wedding', 'Wedding'], badge: null, tier: 'premium', verified: true },
  { name: 'Tesla Model S', cat: 'Luxury', loc: 'Mumbai', img: 'tesla-car', feat: ['Electric', 'Futuristic', 'Silent'], brand: 'Tesla', vType: 'Luxury Sedan', seats: 5, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Engagement', 'Reception'], badge: 'new', tier: 'luxury', verified: true },
  { name: 'Decorated Bicycle', cat: 'Traditional', loc: 'Bangalore', img: 'decorated-bicycle', feat: ['Eco Entry', 'Flower Decor', 'Unique'], brand: null, vType: 'Bicycle', seats: 1, chauffeur: false, deco: true, fuel: false, events: ['Mehendi', 'Haldi'], badge: null, tier: 'budget', verified: false },
  { name: 'Luxury Tempo (20)', cat: 'Guest', loc: 'All Cities', img: 'luxury-tempo', feat: ['20 Seats', 'AC', 'Music System'], brand: 'Force', vType: 'Traveller', seats: 20, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Sangeet'], badge: null, tier: 'budget', verified: false },
  { name: 'Vintage MG Roadster', cat: 'Vintage', loc: 'Chennai', img: 'mg-roadster', feat: ['Convertible', 'Red Classic', 'Sports'], brand: 'MG', vType: 'Vintage Car', seats: 2, chauffeur: true, deco: true, fuel: true, events: ['Pre-Wedding', 'Wedding'], badge: null, tier: 'premium', verified: true },
  { name: 'Mercedes GLE SUV', cat: 'Luxury', loc: 'Hyderabad', img: 'mercedes-gle', feat: ['SUV', 'Family', 'Premium'], brand: 'Mercedes', vType: 'SUV', seats: 7, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'luxury', verified: true },
  { name: 'Rickshaw Decorated', cat: 'Traditional', loc: 'Lucknow', img: 'decorated-rickshaw', feat: ['Auto Rickshaw', 'Fun', 'Quirky'], brand: null, vType: 'Auto', seats: 3, chauffeur: false, deco: true, fuel: false, events: ['Mehendi', 'Haldi', 'Wedding'], badge: null, tier: 'budget', verified: false },
  { name: 'Sedan Premium (3 Cars)', cat: 'Guest', loc: 'All Cities', img: 'premium-sedan', feat: ['3 Sedans', 'Premium', 'Chauffeur'], brand: 'Toyota', vType: 'Luxury Sedan', seats: 15, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Reception'], badge: null, tier: 'budget', verified: true },
  { name: 'Vintage Bus', cat: 'Vintage', loc: 'Mumbai', img: 'vintage-bus', feat: ['Double Decker', 'Photo Prop', 'Fun'], brand: null, vType: 'Bus', seats: 30, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Pre-Wedding'], badge: null, tier: null, verified: false },
  { name: 'Lexus ES 300h', cat: 'Luxury', loc: 'Delhi', img: 'lexus-car', feat: ['Hybrid', 'Silent', 'Premium'], brand: 'Lexus', vType: 'Luxury Sedan', seats: 4, chauffeur: true, deco: true, fuel: true, events: ['Wedding', 'Engagement', 'Reception'], badge: null, tier: 'luxury', verified: true },
  { name: 'Helicopter Entry', cat: 'Luxury', loc: 'Mumbai', img: 'helicopter', feat: ['Grand Entry', 'VIP', 'Sky Landing'], brand: null, vType: 'Helicopter', seats: 4, chauffeur: true, deco: false, fuel: true, events: ['Wedding', 'Baraat'], badge: 'trending', tier: 'luxury', verified: true },
  { name: 'Electric Cart Fleet', cat: 'Guest', loc: 'Goa', img: 'golf-cart', feat: ['Eco Friendly', 'Resort Transfer', 'Silent'], brand: null, vType: 'Electric', seats: 6, chauffeur: true, deco: false, fuel: false, events: ['Wedding', 'Reception'], badge: 'new', tier: 'budget', verified: false },
  // Baraat / Marriage-specific vehicles
  { name: 'Baraat Ghodi (White Mare)', cat: 'Baraat', loc: 'Delhi', img: 'wedding-horse', feat: ['Decorated Ghodi', 'Sehra', 'Band Baja', 'Baraat'], brand: null, vType: 'Horse Carriage', seats: 1, chauffeur: false, deco: true, fuel: false, events: ['Baraat'], badge: 'popular', tier: null, verified: true },
  { name: 'Bridal Doli Palki', cat: 'Baraat', loc: 'Jaipur', img: 'wedding-doli', feat: ['Bridal Doli', '4 Carriers', 'Flower Decor', 'Traditional'], brand: null, vType: 'Doli', seats: 1, chauffeur: false, deco: true, fuel: false, events: ['Wedding'], badge: null, tier: null, verified: true },
  { name: 'Band Baja Truck', cat: 'Baraat', loc: 'Delhi', img: 'decorated-tractor', feat: ['DJ System', 'LED Lights', 'Baraat Music', 'Smoke Machine'], brand: null, vType: 'Tractor', seats: 10, chauffeur: false, deco: true, fuel: true, events: ['Baraat', 'Wedding'], badge: 'trending', tier: 'budget', verified: true },
  { name: 'Baraat DJ Tractor', cat: 'Baraat', loc: 'Chandigarh', img: 'decorated-tractor', feat: ['Punjabi Style', 'DJ Speakers', 'LED Trolley', 'Dance Floor'], brand: null, vType: 'Tractor', seats: 8, chauffeur: false, deco: true, fuel: true, events: ['Baraat', 'Sangeet'], badge: null, tier: 'budget', verified: false },
  { name: 'Decorated Auto Rikshaw', cat: 'Baraat', loc: 'Mumbai', img: 'decorated-rickshaw', feat: ['Flower Auto', 'Couple Entry', 'Fun', 'Photo Prop'], brand: null, vType: 'Auto', seats: 3, chauffeur: false, deco: true, fuel: false, events: ['Wedding', 'Mehendi'], badge: null, tier: 'budget', verified: false },
  { name: 'Royal Baggi (Horse Carriage)', cat: 'Baraat', loc: 'Udaipur', img: 'horse-carriage', feat: ['Rajputana Carriage', '2 Horses', 'Royal Entry', 'Decorated'], brand: null, vType: 'Horse Carriage', seats: 4, chauffeur: false, deco: true, fuel: false, events: ['Baraat', 'Wedding'], badge: 'popular', tier: 'premium', verified: true },
  { name: 'Wedding Chariot (Rath)', cat: 'Baraat', loc: 'Varanasi', img: 'horse-chariot', feat: ['Golden Rath', 'Traditional', 'Grand Entry', '4 Horses'], brand: null, vType: 'Chariot', seats: 2, chauffeur: false, deco: true, fuel: false, events: ['Baraat', 'Wedding'], badge: null, tier: 'premium', verified: true },
  { name: 'Camel Cart Baraat', cat: 'Baraat', loc: 'Jodhpur', img: 'camel-cart', feat: ['Desert Theme', 'Rajasthani', 'Decorated Camel', 'Traditional'], brand: null, vType: 'Cart', seats: 4, chauffeur: false, deco: true, fuel: false, events: ['Baraat', 'Wedding'], badge: null, tier: null, verified: false },
  { name: 'Kerala Boat Bride Entry', cat: 'Baraat', loc: 'Kochi', img: 'wedding-boat', feat: ['Backwater Boat', 'Flower Canopy', 'Kerala Style', 'Romantic'], brand: null, vType: 'Boat', seats: 6, chauffeur: false, deco: true, fuel: false, events: ['Wedding'], badge: 'new', tier: 'premium', verified: true },
  { name: 'Elephant Grand Entry', cat: 'Baraat', loc: 'Jaipur', img: 'decorated-elephant', feat: ['Royal Elephant', 'Howdah', 'Grand Baraat', 'Rajputana'], brand: null, vType: 'Elephant', seats: 2, chauffeur: false, deco: true, fuel: false, events: ['Baraat', 'Wedding'], badge: 'trending', tier: 'premium', verified: true },
];

export const vehicles = vehData.map((v, i) => ({
  id: `v${i + 1}`,
  name: v.name,
  category: v.cat,
  price: 2000 + Math.floor(Math.random() * 35000),
  rating: +(4.1 + Math.random() * 0.8).toFixed(1),
  reviews: 60 + Math.floor(Math.random() * 400),
  location: v.loc,
  image: sImg(v.img, i),
  features: v.feat,
  description: `${v.name} — ${v.cat.toLowerCase()} wedding vehicle available in ${v.loc} for your special day.`,
  brand: v.brand,
  vehicleType: v.vType,
  seatingCapacity: v.seats,
  chauffeurIncluded: v.chauffeur,
  decorationIncluded: v.deco,
  fuelIncluded: v.fuel,
  eventTypes: v.events,
  badge: v.badge || null,
  tier: v.tier || null,
  verified: v.verified || false,
  rentalDuration: durations[i % durations.length],
}));

export const vehicleCategories = ['All', 'Vintage', 'Luxury', 'Traditional', 'Guest', 'Baraat'];

export const vehicleBrands = ['All', 'Rolls Royce', 'BMW', 'Mercedes', 'Audi', 'Jaguar', 'Bentley', 'Porsche', 'Tesla', 'Lexus', 'Range Rover', 'Toyota', 'Suzuki', 'Ford', 'Volkswagen', 'Force', 'Volvo', 'Jeep', 'Land Rover', 'MG', 'Fiat', 'Chevrolet', 'Morris', 'Hindustan Motors'];

export const vehicleBudgetRanges = [
  { label: 'All', min: 0, max: Infinity },
  { label: 'Under ₹5,000', min: 0, max: 5000 },
  { label: '₹5,000 - ₹10,000', min: 5000, max: 10000 },
  { label: '₹10,000 - ₹20,000', min: 10000, max: 20000 },
  { label: '₹20,000 - ₹35,000', min: 20000, max: 35000 },
  { label: 'Above ₹35,000', min: 35000, max: Infinity },
];

export const vehicleSeatingOptions = ['All', '1-2', '3-5', '6-10', '11-20', '21-50', '50+'];

export const vehicleEventTypes = ['All', 'Wedding', 'Baraat', 'Reception', 'Engagement', 'Pre-Wedding', 'Haldi', 'Mehendi', 'Sangeet'];

export const vehicleQuickTabs = ['All', 'Trending', 'Luxury', 'Budget', 'Most Booked', 'Wedding Specials', 'Premium Cars'];