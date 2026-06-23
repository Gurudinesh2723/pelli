function sImg(keyword, i) {
  // Curated makeup, bridal, grooming & beauty Unsplash photo IDs
  const ids = [
    '1457972851104-2c8ab643803a', // bridal makeup close-up
    '1519699047748-de8e457a634e', // woman beauty portrait
    '1522337360788-8b13dee7a37e', // glamour makeup look
    '1516975080664-ed2fc6a32937', // beauty salon styling
    '1560066984-138dadb4c035',    // bride getting ready
    '1596704017254-9b121068fb31', // traditional bridal look
    '1595959183082-7b570b7e1e19', // makeup brushes/artistry
    '1588516903720-8ceb67f9ef84', // elegant bridal portrait
    '1534528741775-53994a69daeb', // beauty portrait
    '1487412947147-5cebf100ffc2', // woman with jewelry/makeup
    '1512496015851-a90fb38ba796', // beauty/cosmetics application
    '1522335789203-aabd1fc54bc9', // beautiful bridal styling
    '1526045478516-99145907023c', // makeup mirror session
    '1599842057874-37393e9342df', // groom getting ready
    '1507003211169-0a1dd7228f2d', // well-groomed man portrait
    '1506794778202-cad84cf45f1d', // stylish groom portrait
    '1531746020798-e6953c6e8e04', // beauty and cosmetics
    '1614252369475-531eba835eb1', // bride close-up
    '1570172619644-dfd03ed5d881', // professional beauty work
    '1589710751893-f9a6770ad71b', // salon setting
  ];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=400&h=400&fit=crop&auto=format&q=80`;
}

const maData = [
  { name: 'Priya Sharma', spec: 'Bridal', loc: 'Chennai', img: 'bridal-makeup', exp: '12 years', services: ['Bridal Makeup','Hair Styling','Draping','Pre-bridal Facial'], badge: 'top-rated' },
  { name: 'Ravi Kumar', spec: 'Groom', loc: 'Bangalore', img: 'groom-styling', exp: '8 years', services: ['Groom Styling','Beard Setup','Hair Styling','Skin Care'], badge: null },
  { name: 'Meera Krishnan', spec: 'Bridal', loc: 'Coimbatore', img: 'indian-bridal-makeup', exp: '10 years', services: ['Bridal Makeup','Mehendi Design','Hair Styling','Saree Draping'], badge: 'top-rated' },
  { name: 'Anjali Reddy', spec: 'Party', loc: 'Hyderabad', img: 'party-makeup', exp: '5 years', services: ['Party Makeup','Hair Styling','Engagement Look'], badge: null },
  { name: 'Lakshmi Nair', spec: 'Bridal', loc: 'Kerala', img: 'kerala-bridal', exp: '15 years', services: ['Kerala Bridal','Reception Look','Pre-wedding Shoot Makeup','Hair Design'], badge: 'top-rated' },
  { name: 'Deepak Verma', spec: 'Groom', loc: 'Mumbai', img: 'mens-makeup', exp: '7 years', services: ['Groom Makeup','Hair Styling','Skin Treatment','Beard Design'], badge: null },
  { name: 'Sneha Pillai', spec: 'Bridal', loc: 'Chennai', img: 'hd-makeup', exp: '9 years', services: ['HD Bridal Makeup','Airbrush Makeup','Hair Styling','Nail Art'], badge: 'new' },
  { name: 'Kavitha Sundaram', spec: 'Party', loc: 'Bangalore', img: 'evening-makeup', exp: '4 years', services: ['Guest Makeup','Party Look','Sangeet Styling','Quick Touch-up'], badge: null },
  { name: 'Aisha Khan', spec: 'Bridal', loc: 'Delhi', img: 'north-indian-bridal', exp: '11 years', services: ['North Indian Bridal','Muslim Bridal','Reception','Engagement'], badge: 'top-rated' },
  { name: 'Vikram Patel', spec: 'Groom', loc: 'Ahmedabad', img: 'groom-preparation', exp: '6 years', services: ['Groom Grooming','Hair Styling','Skin Care','Beard Trim'], badge: null },
  { name: 'Divya Menon', spec: 'Bridal', loc: 'Kerala', img: 'south-indian-bride', exp: '13 years', services: ['Kerala Set Mundu','Kasavu Bridal','Traditional','Modern Fusion'], badge: 'top-rated' },
  { name: 'Rohit Saxena', spec: 'Groom', loc: 'Delhi', img: 'mens-grooming-studio', exp: '9 years', services: ['Celebrity Grooming','Photoshoot Ready','Skin','Hair'], badge: 'new' },
  { name: 'Nisha Agarwal', spec: 'Party', loc: 'Mumbai', img: 'glamour-makeup', exp: '7 years', services: ['Cocktail Look','Glamour','Celebrity Style','Photo Ready'], badge: null },
  { name: 'Swathi Rao', spec: 'Bridal', loc: 'Hyderabad', img: 'telugu-bridal', exp: '10 years', services: ['Telugu Bridal','Pellikuthuru','Reception','Engagement'], badge: 'top-rated' },
  { name: 'Arjun Nair', spec: 'Groom', loc: 'Kerala', img: 'kerala-groom', exp: '5 years', services: ['Kerala Groom','Kasavu Look','Hair Set','Skin Prep'], badge: null },
  { name: 'Pooja Mehta', spec: 'Bridal', loc: 'Mumbai', img: 'celebrity-makeup', exp: '14 years', services: ['Celebrity Bridal','Destination Wedding','Airbrush','Contouring'], badge: 'top-rated' },
  { name: 'Karthik Raj', spec: 'Groom', loc: 'Chennai', img: 'tamil-groom', exp: '6 years', services: ['Tamil Groom','Traditional Look','Modern','Photography Ready'], badge: null },
  { name: 'Sunita Sharma', spec: 'Party', loc: 'Jaipur', img: 'festive-makeup', exp: '8 years', services: ['Sangeet Look','Mehendi Style','Guest Makeup','Haldi Look'], badge: null },
  { name: 'Fatima Begum', spec: 'Bridal', loc: 'Lucknow', img: 'muslim-bridal', exp: '12 years', services: ['Nikah Makeup','Walima Look','Hijab Styling','Mehndi'], badge: 'top-rated' },
  { name: 'Amit Singh', spec: 'Groom', loc: 'Chandigarh', img: 'punjabi-groom', exp: '7 years', services: ['Sikh Groom','Turban Styling','Beard Design','Party Look'], badge: null },
  { name: 'Radha Iyer', spec: 'Bridal', loc: 'Bangalore', img: 'bridal-makeover', exp: '9 years', services: ['Multi-Cultural Bridal','Reception','Sangeet','Pre-wedding'], badge: 'new' },
  { name: 'Suresh Menon', spec: 'Groom', loc: 'Pune', img: 'groom-look', exp: '5 years', services: ['Groom Makeover','Formal Look','Casual Groom','Photo Ready'], badge: null },
  { name: 'Tanya Kapoor', spec: 'Party', loc: 'Delhi', img: 'cocktail-makeup', feat: ['Cocktail Look','Smokey Eye','Contouring','Hair Styling'] },
  { name: 'Revathi Pillai', spec: 'Bridal', loc: 'Trivandrum', img: 'traditional-makeup', exp: '11 years', services: ['Traditional Kerala','Hindu Bridal','Christian Bridal','Reception'], badge: 'top-rated' },
  { name: 'Gaurav Sharma', spec: 'Groom', loc: 'Jaipur', img: 'rajasthani-groom', exp: '6 years', services: ['Rajput Groom','Safa Styling','Royal Look','Photography'], badge: null },
  { name: 'Neha Gupta', spec: 'Party', loc: 'Hyderabad', img: 'party-look', exp: '4 years', services: ['Guest Styling','Quick Makeup','Hair Updo','Touch Up'], badge: null },
  { name: 'Lata Devi', spec: 'Bridal', loc: 'Varanasi', img: 'benares-bridal', exp: '20 years', services: ['Traditional UP Bridal','Heavy Bridal','Gold Jewelry Look','Red Bridal'], badge: 'top-rated' },
  { name: 'Prakash Kumar', spec: 'Groom', loc: 'Hyderabad', img: 'modern-groom', exp: '8 years', services: ['Modern Groom','Western Style','Indian Fusion','Photoshoot'], badge: 'new' },
  { name: 'Shruti Joshi', spec: 'Bridal', loc: 'Pune', img: 'maharashtrian-bridal', exp: '10 years', services: ['Marathi Bridal','Nauvari Look','Mundavalya','Reception'], badge: 'top-rated' },
  { name: 'Monica Das', spec: 'Party', loc: 'Kolkata', img: 'bengali-makeup', exp: '6 years', services: ['Bengali Look','Durga Puja','Party Styling','Quick Makeup'], badge: null },
  { name: 'Rajesh Khanna', spec: 'Groom', loc: 'Mumbai', img: 'bollywood-groom', exp: '10 years', services: ['Bollywood Style','Red Carpet','Celebrity Groom','Film Look'], badge: 'top-rated' },
  { name: 'Anita Verma', spec: 'Bridal', loc: 'Ahmedabad', img: 'gujarati-bridal', exp: '8 years', services: ['Gujarati Bridal','Bandhani Look','Navratri Style','Reception'], badge: null },
  { name: 'Deepa Nair', spec: 'Bridal', loc: 'Coimbatore', img: 'silk-saree-bridal', exp: '7 years', services: ['Tamil Bridal','Kanchipuram Look','Muhurtam','Reception'], badge: 'new' },
  { name: 'Sanjay Rathore', spec: 'Groom', loc: 'Jodhpur', img: 'royal-groom', exp: '9 years', services: ['Royal Rajasthani','Sherwani Styling','Turban Art','Photography'], badge: null },
  { name: 'Preethi Reddy', spec: 'Party', loc: 'Bangalore', img: 'casual-makeup', exp: '3 years', services: ['Casual Glam','Office Party','Date Night','Quick Style'], badge: null },
  { name: 'Kamala Devi', spec: 'Bridal', loc: 'Madurai', img: 'temple-bridal', exp: '18 years', services: ['Temple Wedding','Traditional Tamil','Jasmine Hair','Gold Look'], badge: 'top-rated' },
  { name: 'Nikhil Jain', spec: 'Groom', loc: 'Bangalore', img: 'tech-groom', exp: '4 years', services: ['Modern Minimal','Clean Look','Tech CEO Style','Contemporary'], badge: null },
  { name: 'Sapna Choudhary', spec: 'Party', loc: 'Chandigarh', img: 'punjabi-party', exp: '5 years', services: ['Sangeet Dance Look','Bhangra Night','Bold Style','Glitter'], badge: null },
  { name: 'Rekha Menon', spec: 'Bridal', loc: 'Kochi', img: 'christian-bridal', exp: '12 years', services: ['Christian Bridal','White Gown Look','Veil Styling','Western'], badge: 'top-rated' },
  { name: 'Vivek Sharma', spec: 'Groom', loc: 'Delhi', img: 'suit-groom', exp: '7 years', services: ['Suit Styling','Western Groom','Tie & Pocket Square','Hair'], badge: null },
  { name: 'Janani Raman', spec: 'Bridal', loc: 'Chennai', img: 'tamil-bridal-gold', exp: '15 years', services: ['Heavy Gold Look','Kanchipuram','Maang Tikka','Traditional'], badge: 'top-rated' },
  { name: 'Rahul Verma', spec: 'Groom', loc: 'Lucknow', img: 'nawab-groom', exp: '8 years', services: ['Nawabi Look','Lucknowi Style','Chikan Kurta','Perfume'], badge: null },
  { name: 'Geeta Krishnan', spec: 'Party', loc: 'Chennai', img: 'reception-makeup', exp: '6 years', services: ['Reception Look','Gold Smokey','Hair Bun','Saree Draping'], badge: null },
  { name: 'Manisha Shah', spec: 'Bridal', loc: 'Ahmedabad', img: 'rajasthani-bridal', exp: '11 years', services: ['Rajasthani Bridal','Mirror Work Look','Ghaghra Style','Borla'], badge: 'new' },
  { name: 'Harish Nair', spec: 'Groom', loc: 'Trivandrum', img: 'mundu-groom', exp: '5 years', services: ['Mundu Styling','Kerala Groom','Simple Elegant','Traditional'], badge: null },
  { name: 'Ritika Malhotra', spec: 'Bridal', loc: 'Delhi', img: 'designer-bridal', exp: '13 years', services: ['Designer Bridal','Sabyasachi Look','Manish Malhotra Style','Luxury'], badge: 'top-rated' },
  { name: 'Ashwin Pillai', spec: 'Groom', loc: 'Mumbai', img: 'dapper-groom', exp: '6 years', services: ['Dapper Look','International Style','Tuxedo Ready','Minimal'], badge: null },
  { name: 'Bhavana Rao', spec: 'Party', loc: 'Hyderabad', img: 'haldi-makeup', exp: '4 years', services: ['Haldi Look','Yellow Theme','Floral Hair','Natural Glow'], badge: null },
  { name: 'Sridevi Iyer', spec: 'Bridal', loc: 'Bangalore', img: 'glamorous-bridal', exp: '16 years', services: ['Glamorous Bridal','Red Carpet','International','Luxury Package'], badge: 'top-rated' },
  { name: 'Kunal Desai', spec: 'Groom', loc: 'Pune', img: 'marathi-groom', exp: '7 years', services: ['Marathi Groom','Pheta Styling','Simple Elegant','Photography'], badge: null },
];

export const makeupArtists = maData.map((ma, i) => ({
  id: `ma${i + 1}`,
  name: ma.name,
  specialty: ma.spec,
  location: ma.loc,
  price: ma.spec === 'Bridal' ? 15000 + Math.floor(Math.random() * 25000) : ma.spec === 'Groom' ? 5000 + Math.floor(Math.random() * 10000) : 3000 + Math.floor(Math.random() * 8000),
  rating: +(4.2 + Math.random() * 0.7).toFixed(1),
  reviews: 80 + Math.floor(Math.random() * 500),
  experience: ma.exp || `${3 + Math.floor(Math.random() * 12)} years`,
  image: sImg(ma.img, i),
  services: ma.services || ['Makeup', 'Hair Styling', 'Draping'],
  badge: ma.badge || null,
  bio: `${ma.name} — professional ${ma.spec.toLowerCase()} makeup artist with ${ma.exp || '5+ years'} experience in ${ma.loc}.`,
  available: Array.from({ length: 9 }, (_, j) => 1 + Math.floor(Math.random() * 30)),
}));

export const makeupSpecialties = ['All', 'Bridal', 'Groom', 'Party'];
const allLocs = [...new Set(maData.map(m => m.loc))];
export const makeupLocations = ['All', ...allLocs];