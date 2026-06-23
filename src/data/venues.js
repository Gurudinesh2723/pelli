function sImg(keyword, i) {
  const ids = ['1519167758481-83f550bb49b3','1464366400600-7168b8af9bc3','1507504031003-b417219a0fde','1520854221256-17451cc331bf','1465495976277-4387d4b0b4c6','1478146059778-26028b07395a','1505236858219-8359eb29e329','1530023367847-a683933f4172','1511795409834-ef04bbd61622','1469371670807-013ccf25f16a'];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=600&h=400&fit=crop&auto=format&q=80`;
}

// 10 venues per each of the 18 map pin locations = 180 venues
const venueData = [
  // ─── Delhi (10) ───
  { name: 'The Ashoka Banquet', location: 'Delhi', capacity: 1200, img: 'luxury-palace' },
  { name: 'Taj Palace Convention', location: 'Delhi', capacity: 1500, img: 'convention-center' },
  { name: 'ITC Maurya Ballroom', location: 'Delhi', capacity: 1000, img: 'ballroom' },
  { name: 'The Leela Palace Delhi', location: 'Delhi', capacity: 800, img: 'palace-resort' },
  { name: 'Jaypee Siddharth Hall', location: 'Delhi', capacity: 600, img: 'wedding-hall' },
  { name: 'The Oberoi Maidens Club', location: 'Delhi', capacity: 500, img: 'heritage-hotel' },
  { name: 'India Habitat Centre', location: 'Delhi', capacity: 900, img: 'convention-hall' },
  { name: 'Roseate House Lawn', location: 'Delhi', capacity: 700, img: 'garden-wedding' },
  { name: 'The Platinum Club Delhi', location: 'Delhi', capacity: 400, img: 'platinum-club' },
  { name: 'Hyatt Regency Ballroom', location: 'Delhi', capacity: 1100, img: 'luxury-ballroom' },

  // ─── Mumbai (10) ───
  { name: 'Taj Mahal Palace Hall', location: 'Mumbai', capacity: 1500, img: 'luxury-palace' },
  { name: 'The St. Regis Ballroom', location: 'Mumbai', capacity: 1000, img: 'ballroom' },
  { name: 'Four Seasons Mumbai', location: 'Mumbai', capacity: 800, img: 'luxury-ballroom' },
  { name: 'Crystal Ballroom', location: 'Mumbai', capacity: 1200, img: 'convention-center' },
  { name: 'Sahara Star Convention', location: 'Mumbai', capacity: 2000, img: 'convention-hall' },
  { name: 'The Velvet Lounge', location: 'Mumbai', capacity: 600, img: 'velvet-lounge' },
  { name: 'ITC Grand Central', location: 'Mumbai', capacity: 900, img: 'grand-hotel' },
  { name: 'JW Marriott Juhu Lawn', location: 'Mumbai', capacity: 700, img: 'garden-wedding' },
  { name: 'Trident Nariman Point', location: 'Mumbai', capacity: 500, img: 'hotel-wedding' },
  { name: 'The Orchid Vile Parle', location: 'Mumbai', capacity: 400, img: 'palm-resort' },

  // ─── Bangalore (10) ───
  { name: 'ITC Gardenia Terrace', location: 'Bangalore', capacity: 800, img: 'garden-wedding' },
  { name: 'Taj West End Lawn', location: 'Bangalore', capacity: 1000, img: 'heritage-hotel' },
  { name: 'JW Marriott Prestige', location: 'Bangalore', capacity: 1200, img: 'luxury-palace' },
  { name: 'The Leela Palace Bangalore', location: 'Bangalore', capacity: 900, img: 'palace-resort' },
  { name: 'Sheraton Grand Whitefield', location: 'Bangalore', capacity: 700, img: 'ballroom' },
  { name: 'Silver Oak Farmhouse', location: 'Bangalore', capacity: 500, img: 'farmhouse-wedding' },
  { name: 'Zenith Sky Lounge', location: 'Bangalore', capacity: 400, img: 'sky-lounge' },
  { name: 'Jayamahal Palace', location: 'Bangalore', capacity: 600, img: 'heritage-hotel' },
  { name: 'The Chancery Pavilion', location: 'Bangalore', capacity: 800, img: 'convention-center' },
  { name: 'Windsor Manor Ballroom', location: 'Bangalore', capacity: 500, img: 'luxury-ballroom' },

  // ─── Chennai (10) ───
  { name: 'ITC Grand Chola Hall', location: 'Chennai', capacity: 1500, img: 'convention-center' },
  { name: 'Taj Coromandel Ballroom', location: 'Chennai', capacity: 1000, img: 'ballroom' },
  { name: 'The Leela Palace Chennai', location: 'Chennai', capacity: 800, img: 'luxury-palace' },
  { name: 'Royal Palace Banquet', location: 'Chennai', capacity: 500, img: 'wedding-hall' },
  { name: 'Palm Grove Convention', location: 'Chennai', capacity: 900, img: 'palm-resort' },
  { name: 'Ambassador Pallava Hall', location: 'Chennai', capacity: 700, img: 'grand-hotel' },
  { name: 'Radisson Blu Temple Bay', location: 'Chennai', capacity: 600, img: 'beach-resort' },
  { name: 'Park Hyatt Chennai', location: 'Chennai', capacity: 800, img: 'luxury-ballroom' },
  { name: 'Crowne Plaza Adyar Park', location: 'Chennai', capacity: 500, img: 'garden-wedding' },
  { name: 'Hilton Chennai Ballroom', location: 'Chennai', capacity: 400, img: 'hotel-wedding' },

  // ─── Hyderabad (10) ───
  { name: 'Taj Falaknuma Palace', location: 'Hyderabad', capacity: 1000, img: 'luxury-palace' },
  { name: 'ITC Kohenur Ballroom', location: 'Hyderabad', capacity: 1200, img: 'ballroom' },
  { name: 'Park Hyatt Hyderabad', location: 'Hyderabad', capacity: 800, img: 'luxury-ballroom' },
  { name: 'Novotel Convention Centre', location: 'Hyderabad', capacity: 2000, img: 'convention-center' },
  { name: 'The Grand Mahal', location: 'Hyderabad', capacity: 1500, img: 'convention-hall' },
  { name: 'Marriott Hotel Ballroom', location: 'Hyderabad', capacity: 900, img: 'grand-hotel' },
  { name: 'Trident Madhapur', location: 'Hyderabad', capacity: 600, img: 'hotel-wedding' },
  { name: 'Regenta Central Point', location: 'Hyderabad', capacity: 500, img: 'wedding-hall' },
  { name: 'The Golconda Resort', location: 'Hyderabad', capacity: 400, img: 'heritage-hotel' },
  { name: 'Country Inn & Suites', location: 'Hyderabad', capacity: 700, img: 'garden-wedding' },

  // ─── Jaipur (10) ───
  { name: 'Rambagh Palace', location: 'Jaipur', capacity: 800, img: 'palace-resort' },
  { name: 'Jai Mahal Palace', location: 'Jaipur', capacity: 1000, img: 'heritage-hotel' },
  { name: 'City Palace Banquet', location: 'Jaipur', capacity: 1200, img: 'luxury-palace' },
  { name: 'Amber Palace Resort', location: 'Jaipur', capacity: 700, img: 'heritage-hotel' },
  { name: 'The Raj Palace Hall', location: 'Jaipur', capacity: 600, img: 'convention-center' },
  { name: 'Samode Haveli Lawn', location: 'Jaipur', capacity: 400, img: 'garden-wedding' },
  { name: 'Moonlight Terrace', location: 'Jaipur', capacity: 300, img: 'rooftop-wedding' },
  { name: 'ITC Rajputana Ballroom', location: 'Jaipur', capacity: 900, img: 'ballroom' },
  { name: 'Hotel Clarks Amer', location: 'Jaipur', capacity: 500, img: 'hotel-wedding' },
  { name: 'Le Méridien Jaipur', location: 'Jaipur', capacity: 800, img: 'luxury-ballroom' },

  // ─── Kolkata (10) ───
  { name: 'ITC Royal Bengal Hall', location: 'Kolkata', capacity: 1500, img: 'convention-center' },
  { name: 'Taj Bengal Ballroom', location: 'Kolkata', capacity: 1000, img: 'luxury-palace' },
  { name: 'The Oberoi Grand', location: 'Kolkata', capacity: 800, img: 'heritage-hotel' },
  { name: 'The Grand Windsor', location: 'Kolkata', capacity: 900, img: 'grand-hotel' },
  { name: 'JW Marriott Kolkata', location: 'Kolkata', capacity: 1200, img: 'ballroom' },
  { name: 'Vedic Village Spa Resort', location: 'Kolkata', capacity: 600, img: 'garden-wedding' },
  { name: 'The Park Hotel Kolkata', location: 'Kolkata', capacity: 500, img: 'hotel-wedding' },
  { name: 'Hyatt Regency Kolkata', location: 'Kolkata', capacity: 700, img: 'luxury-ballroom' },
  { name: 'Swissotel Kolkata', location: 'Kolkata', capacity: 400, img: 'convention-hall' },
  { name: 'Kenilworth Resort Lawn', location: 'Kolkata', capacity: 300, img: 'palm-resort' },

  // ─── Goa (10) ───
  { name: 'Taj Exotica Beach Resort', location: 'Goa', capacity: 500, img: 'beach-wedding' },
  { name: 'Grand Hyatt Goa', location: 'Goa', capacity: 800, img: 'luxury-palace' },
  { name: 'Marriott Resort Panjim', location: 'Goa', capacity: 600, img: 'beach-resort' },
  { name: 'Golden Sands Beach Club', location: 'Goa', capacity: 400, img: 'beach-club' },
  { name: 'Coral Reef Convention', location: 'Goa', capacity: 300, img: 'convention-center' },
  { name: 'The Leela Goa Lawn', location: 'Goa', capacity: 700, img: 'garden-wedding' },
  { name: 'W Goa Vagator Cliff', location: 'Goa', capacity: 250, img: 'sunset-resort' },
  { name: 'Radisson Blu Goa', location: 'Goa', capacity: 500, img: 'hotel-wedding' },
  { name: 'ITC Grand Goa Terrace', location: 'Goa', capacity: 600, img: 'palm-resort' },
  { name: 'Cidade de Goa Heritage', location: 'Goa', capacity: 400, img: 'heritage-hotel' },

  // ─── Kerala (10) ───
  { name: 'Taj Green Cove Kovalam', location: 'Kerala', capacity: 400, img: 'beach-resort' },
  { name: 'Kumarakom Lake Resort', location: 'Kerala', capacity: 300, img: 'lake-resort' },
  { name: 'The Leela Raviz Kovalam', location: 'Kerala', capacity: 500, img: 'luxury-palace' },
  { name: 'Brunton Boatyard Kochi', location: 'Kerala', capacity: 350, img: 'heritage-hotel' },
  { name: 'Marari Beach Resort', location: 'Kerala', capacity: 250, img: 'beach-wedding' },
  { name: 'CGH Earth Spice Village', location: 'Kerala', capacity: 200, img: 'garden-wedding' },
  { name: 'Vivanta by Taj Malabar', location: 'Kerala', capacity: 600, img: 'hotel-wedding' },
  { name: 'Zuri Resort Kumarakom', location: 'Kerala', capacity: 300, img: 'lake-palace' },
  { name: 'Le Méridien Kochi', location: 'Kerala', capacity: 500, img: 'luxury-ballroom' },
  { name: 'Fragrant Nature Munnar', location: 'Kerala', capacity: 200, img: 'cloud-resort' },

  // ─── Udaipur (10) ───
  { name: 'Taj Lake Palace', location: 'Udaipur', capacity: 300, img: 'lake-palace' },
  { name: 'The Leela Palace Udaipur', location: 'Udaipur', capacity: 500, img: 'luxury-palace' },
  { name: 'Oberoi Udaivilas', location: 'Udaipur', capacity: 600, img: 'palace-resort' },
  { name: 'Fateh Prakash Palace', location: 'Udaipur', capacity: 400, img: 'heritage-hotel' },
  { name: 'Jagmandir Island Palace', location: 'Udaipur', capacity: 350, img: 'lake-resort' },
  { name: 'Lakeshore Resort', location: 'Udaipur', capacity: 450, img: 'lake-palace' },
  { name: 'Chunda Palace', location: 'Udaipur', capacity: 500, img: 'convention-center' },
  { name: 'Shiv Niwas Palace', location: 'Udaipur', capacity: 300, img: 'heritage-hotel' },
  { name: 'Radisson Blu Udaipur', location: 'Udaipur', capacity: 700, img: 'hotel-wedding' },
  { name: 'Trident Udaipur', location: 'Udaipur', capacity: 400, img: 'luxury-ballroom' },

  // ─── Pune (10) ───
  { name: 'JW Marriott Pune', location: 'Pune', capacity: 1000, img: 'luxury-palace' },
  { name: 'Conrad Pune Ballroom', location: 'Pune', capacity: 800, img: 'ballroom' },
  { name: 'The Westin Pune', location: 'Pune', capacity: 700, img: 'luxury-ballroom' },
  { name: 'Hyatt Regency Pune', location: 'Pune', capacity: 600, img: 'hotel-wedding' },
  { name: 'Sapphire Convention Hall', location: 'Pune', capacity: 900, img: 'convention-center' },
  { name: 'Rose Garden Lawns', location: 'Pune', capacity: 500, img: 'garden-wedding' },
  { name: 'Oxford Golf Resort', location: 'Pune', capacity: 400, img: 'green-resort' },
  { name: 'Corinthians Resort', location: 'Pune', capacity: 800, img: 'palm-resort' },
  { name: 'Le Méridien Pune', location: 'Pune', capacity: 600, img: 'grand-hotel' },
  { name: 'Pride Hotel Pune', location: 'Pune', capacity: 500, img: 'convention-hall' },

  // ─── Chandigarh (10) ───
  { name: 'JW Marriott Chandigarh', location: 'Chandigarh', capacity: 1000, img: 'luxury-palace' },
  { name: 'Taj Chandigarh Ballroom', location: 'Chandigarh', capacity: 800, img: 'ballroom' },
  { name: 'Hyatt Regency Chandigarh', location: 'Chandigarh', capacity: 700, img: 'luxury-ballroom' },
  { name: 'Royal Meadows Lawn', location: 'Chandigarh', capacity: 600, img: 'garden-wedding' },
  { name: 'The Lalit Chandigarh', location: 'Chandigarh', capacity: 500, img: 'hotel-wedding' },
  { name: 'Mountview Hotel Hall', location: 'Chandigarh', capacity: 400, img: 'convention-center' },
  { name: 'Bella Vista Resort', location: 'Chandigarh', capacity: 300, img: 'heritage-hotel' },
  { name: 'Savoy Greens Banquet', location: 'Chandigarh', capacity: 900, img: 'convention-hall' },
  { name: 'Fortune Park Katra', location: 'Chandigarh', capacity: 500, img: 'palm-resort' },
  { name: 'The Panchsheel Resort', location: 'Chandigarh', capacity: 400, img: 'farmhouse-wedding' },

  // ─── Lucknow (10) ───
  { name: 'Taj Mahal Lucknow', location: 'Lucknow', capacity: 900, img: 'luxury-palace' },
  { name: 'Hyatt Regency Lucknow', location: 'Lucknow', capacity: 800, img: 'ballroom' },
  { name: 'Renaissance Lucknow', location: 'Lucknow', capacity: 700, img: 'luxury-ballroom' },
  { name: 'Twilight Gardens', location: 'Lucknow', capacity: 600, img: 'garden-wedding' },
  { name: 'The Piccadily Lucknow', location: 'Lucknow', capacity: 500, img: 'hotel-wedding' },
  { name: 'Hotel Clarks Awadh', location: 'Lucknow', capacity: 800, img: 'heritage-hotel' },
  { name: 'Lebua Resort Lucknow', location: 'Lucknow', capacity: 400, img: 'palm-resort' },
  { name: 'Golden Blossom Lawn', location: 'Lucknow', capacity: 600, img: 'convention-center' },
  { name: 'Novotel Lucknow', location: 'Lucknow', capacity: 500, img: 'grand-hotel' },
  { name: 'Dayal Paradise Hall', location: 'Lucknow', capacity: 1000, img: 'convention-hall' },

  // ─── Agra (10) ───
  { name: 'The Oberoi Amarvilas', location: 'Agra', capacity: 400, img: 'luxury-palace' },
  { name: 'ITC Mughal Resort', location: 'Agra', capacity: 600, img: 'heritage-hotel' },
  { name: 'Taj Hotel & Convention', location: 'Agra', capacity: 500, img: 'ballroom' },
  { name: 'The Imperial Gardens', location: 'Agra', capacity: 700, img: 'garden-wedding' },
  { name: 'Jaypee Palace Agra', location: 'Agra', capacity: 1000, img: 'palace-resort' },
  { name: 'Courtyard by Marriott', location: 'Agra', capacity: 400, img: 'hotel-wedding' },
  { name: 'Crystal Sarovar Premiere', location: 'Agra', capacity: 500, img: 'convention-center' },
  { name: 'Radisson Blu Agra', location: 'Agra', capacity: 300, img: 'luxury-ballroom' },
  { name: 'Mughal Sheraton Lawn', location: 'Agra', capacity: 600, img: 'palm-resort' },
  { name: 'Howard Plaza Agra', location: 'Agra', capacity: 350, img: 'convention-hall' },

  // ─── Shimla (10) ───
  { name: 'Wildflower Hall Oberoi', location: 'Shimla', capacity: 250, img: 'mountain-resort' },
  { name: 'The Oberoi Cecil', location: 'Shimla', capacity: 300, img: 'heritage-hotel' },
  { name: 'Clarkes Hotel Shimla', location: 'Shimla', capacity: 200, img: 'heritage-hotel' },
  { name: 'Radisson Hotel Shimla', location: 'Shimla', capacity: 400, img: 'hotel-wedding' },
  { name: 'The Orchid Resort', location: 'Shimla', capacity: 250, img: 'mountain-view' },
  { name: 'Snow Valley Resort', location: 'Shimla', capacity: 200, img: 'cloud-resort' },
  { name: 'Marigold Sarovar Portico', location: 'Shimla', capacity: 300, img: 'garden-wedding' },
  { name: 'Kufri Pacific Resort', location: 'Shimla', capacity: 150, img: 'hilltop-resort' },
  { name: 'Shimla Havens Resort', location: 'Shimla', capacity: 200, img: 'woodland-estate' },
  { name: 'Spring Fields Resort', location: 'Shimla', capacity: 250, img: 'green-resort' },

  // ─── Ooty (10) ───
  { name: 'Savoy Hotel Ooty', location: 'Ooty', capacity: 300, img: 'heritage-hotel' },
  { name: 'Sterling Ooty Elk Hill', location: 'Ooty', capacity: 200, img: 'hilltop-resort' },
  { name: 'Fortune Resort Sullivan', location: 'Ooty', capacity: 250, img: 'garden-wedding' },
  { name: 'Hilltop Retreat', location: 'Ooty', capacity: 200, img: 'mountain-resort' },
  { name: 'Club Mahindra Ooty', location: 'Ooty', capacity: 300, img: 'woodland-estate' },
  { name: 'Sinclairs Retreat Ooty', location: 'Ooty', capacity: 150, img: 'cloud-resort' },
  { name: 'Lakeview Resort Ooty', location: 'Ooty', capacity: 250, img: 'lake-resort' },
  { name: 'Gem Park Hotel', location: 'Ooty', capacity: 400, img: 'hotel-wedding' },
  { name: 'Fernhills Royal Palace', location: 'Ooty', capacity: 200, img: 'palace-resort' },
  { name: 'Meadows Resort Ooty', location: 'Ooty', capacity: 250, img: 'green-resort' },

  // ─── Coimbatore (10) ───
  { name: 'Le Méridien Coimbatore', location: 'Coimbatore', capacity: 600, img: 'luxury-palace' },
  { name: 'Radisson Blu Coimbatore', location: 'Coimbatore', capacity: 500, img: 'ballroom' },
  { name: 'Gokulam Grand Convention', location: 'Coimbatore', capacity: 800, img: 'convention-center' },
  { name: 'Lake View Resort', location: 'Coimbatore', capacity: 300, img: 'lake-resort' },
  { name: 'Vivanta Coimbatore', location: 'Coimbatore', capacity: 400, img: 'luxury-ballroom' },
  { name: 'Hotel Sri Lakshmi', location: 'Coimbatore', capacity: 600, img: 'wedding-hall' },
  { name: 'GRT Regency Hotel', location: 'Coimbatore', capacity: 500, img: 'hotel-wedding' },
  { name: 'Sullivan Court Ooty Rd', location: 'Coimbatore', capacity: 400, img: 'garden-wedding' },
  { name: 'Hotel CAG Pride', location: 'Coimbatore', capacity: 700, img: 'convention-hall' },
  { name: 'KPM Tripenta Hotel', location: 'Coimbatore', capacity: 500, img: 'grand-hotel' },

  // ─── Jodhpur (10) ───
  { name: 'Umaid Bhawan Palace', location: 'Jodhpur', capacity: 600, img: 'palace-resort' },
  { name: 'Taj Hari Mahal', location: 'Jodhpur', capacity: 500, img: 'luxury-palace' },
  { name: 'Fort Wedding Grounds', location: 'Jodhpur', capacity: 400, img: 'fort-wedding' },
  { name: 'Welcomhotel Jodhpur', location: 'Jodhpur', capacity: 700, img: 'heritage-hotel' },
  { name: 'Raas Jodhpur', location: 'Jodhpur', capacity: 300, img: 'hotel-wedding' },
  { name: 'Ajit Bhawan Palace', location: 'Jodhpur', capacity: 400, img: 'heritage-hotel' },
  { name: 'Vivanta Hari Mahal', location: 'Jodhpur', capacity: 500, img: 'luxury-ballroom' },
  { name: 'Indana Palace Jodhpur', location: 'Jodhpur', capacity: 600, img: 'garden-wedding' },
  { name: 'The Kothi Heritage', location: 'Jodhpur', capacity: 250, img: 'rooftop-wedding' },
  { name: 'Bal Samand Lake Palace', location: 'Jodhpur', capacity: 350, img: 'lake-palace' },
];

const amenitiesList = [
  ['AC','Parking','Catering','DJ','Bridal Room'],
  ['AC','Pool','Parking','Catering','Spa','Bridal Room'],
  ['Parking','Catering','Stage','Open Air'],
  ['AC','Parking','Catering','DJ','Spa','Helipad','Bridal Suite'],
  ['Beach Access','AC','Parking','Catering','Pool'],
  ['AC','Parking','Catering','DJ','Heritage Walk','Bridal Room'],
  ['AC','Parking','Catering','DJ','LED Wall','Bridal Suite'],
  ['Backwater View','Parking','Catering','Houseboat','Spa'],
];

export const venues = venueData.map((v, i) => ({
  id: `v${i + 1}`,
  name: v.name,
  location: v.location,
  capacity: v.capacity,
  pricePerDay: 80000 + Math.floor(Math.random() * 300000),
  price: 80000 + Math.floor(Math.random() * 300000),
  rating: +(4.3 + Math.random() * 0.6).toFixed(1),
  reviews: 80 + Math.floor(Math.random() * 550),
  image: sImg(v.img, i),
  amenities: amenitiesList[i % amenitiesList.length],
  packages: {
    basic: 100000 + Math.floor(Math.random() * 200000),
    premium: 200000 + Math.floor(Math.random() * 300000),
    royal: 400000 + Math.floor(Math.random() * 500000),
  },
  description: `Beautiful ${v.name.toLowerCase()} — a stunning wedding venue in ${v.location} with capacity for up to ${v.capacity} guests.`,
  available: Array.from({ length: 8 }, (_, j) => 1 + Math.floor(Math.random() * 30)),
}));

const allLocations = [...new Set(venueData.map(v => v.location))];
export const venueLocations = ['All', ...allLocations];
