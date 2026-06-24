// ---------------------------------------------------------------------------
// Jewellery Data – Vivaha Wedding Marketplace
// ---------------------------------------------------------------------------

/* ---------- image helper ---------- */
function jImg(keyword, i) {
  const ids = [
    '1515562141589-67f0d8d49b4b', '1573408301185-9146fe634ad0',
    '1611085583191-a3b181a88401', '1602173574767-37ac01994b2a',
    '1605100804763-247f67b3557e', '1535632066927-ab7c9ab60908',
    '1601121141461-9d6647bca1ed', '1603561591411-07134e71a2a9',
    '1610694955371-d4a3e0ce4b52', '1588444837495-c6cfeb53f32d',
    '1599643478518-a784e5dc4c8f', '1596944924616-7b38e7cfac36',
    '1611652167579-fc7e1e59f0b0', '1617038220319-276d3cfab638',
    '1590736969955-71cc94901144',
  ];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=400&h=400&fit=crop&auto=format&q=80`;
}

/* ---------- brands ---------- */
const brands = {
  premium: [
    'Tanishq', 'Kalyan Jewellers', 'Malabar Gold', 'Joyalukkas',
    'PNG Jewellers', 'TBZ', 'Senco Gold', 'CaratLane', 'Bluestone',
    'Reliance Jewels', 'Khazana Jewellery', 'Bhima Jewellers',
    'Lalitha Jewellery', 'Jos Alukkas', 'ORRA',
  ],
  designer: [
    'Amrapali', 'Tribe Amrapali', 'Outhouse', 'Zariin', 'Minerali',
    'Azotiique', 'Curio Cottage', 'Anmol Jewellers', 'Hazoorilal',
    'Birdhichand',
  ],
  fashion: [
    'Voylla', "Kushal's", 'Giva', 'Rubans', 'Pipa Bella',
    'Accessorize', 'Yellow Chimes', 'Peora', 'Shaya', 'Sukkhi',
  ],
  rental: [
    'Rent N Flaunt', 'Flyrobe', 'Stage3', 'Wrapd', 'Date The Ramp',
  ],
};

/* ---------- helpers ---------- */
const badgeCycle = [null, null, 'trending', 'new', 'sale', null, null, 'trending', null, 'new'];
const occasions = ['Wedding', 'Engagement', 'Reception', 'Mehendi', 'Sangeet', 'Haldi', 'Daily Wear', 'Party'];

function pickBrand(type) {
  if (type === 'rental') return brands.rental[Math.floor(Math.random() * brands.rental.length)];
  if (type === 'imitation') return brands.fashion[Math.floor(Math.random() * brands.fashion.length)];
  if (type === 'kundan' || type === 'polki' || type === 'temple') return brands.designer[Math.floor(Math.random() * brands.designer.length)];
  return brands.premium[Math.floor(Math.random() * brands.premium.length)];
}

function priceRange(type) {
  const ranges = {
    gold:      [30000, 200000],
    diamond:   [50000, 500000],
    kundan:    [20000, 150000],
    polki:     [20000, 150000],
    temple:    [15000, 80000],
    pearl:     [10000, 60000],
    imitation: [1000, 10000],
    rental:    [5000, 30000],
  };
  const [min, max] = ranges[type] || [5000, 50000];
  return Math.round((min + Math.random() * (max - min)) / 100) * 100;
}

function metalForType(type) {
  const map = {
    gold: 'Gold', diamond: 'Diamond', kundan: 'Kundan', polki: 'Polki',
    temple: 'Gold', pearl: 'Pearl', imitation: 'Imitation', rental: 'Gold Plated',
  };
  return map[type] || 'Gold';
}

function purityForType(type) {
  if (type === 'gold' || type === 'temple') return ['22K', '18K', '24K'][Math.floor(Math.random() * 3)];
  if (type === 'imitation' || type === 'rental') return 'Gold Plated';
  return 'N/A';
}

function karatForType(type) {
  if (type === 'gold' || type === 'temple') return ['22K', '18K', '24K'][Math.floor(Math.random() * 3)];
  return 'N/A';
}

function weightForType(type) {
  if (type === 'gold' || type === 'temple') return `${(8 + Math.random() * 60).toFixed(1)}g`;
  return 'N/A';
}

function makeJewellery(names, category, group, type, gender, startId) {
  return names.map((name, i) => {
    const id = `j${startId + i}`;
    const price = priceRange(type);
    const markupPct = 1.20 + Math.random() * 0.15;
    const originalPrice = Math.round((price * markupPct) / 100) * 100;
    const rating = +(4.2 + Math.random() * 0.7).toFixed(1);
    const reviews = Math.floor(80 + Math.random() * 520);
    const forRental = type === 'rental';

    return {
      id,
      name,
      category,
      group,
      type,
      brand: pickBrand(type),
      gender,
      metal: metalForType(type),
      purity: purityForType(type),
      occasion: occasions[(startId + i) % occasions.length],
      forRental,
      price,
      originalPrice,
      weight: weightForType(type),
      karat: karatForType(type),
      rating,
      reviews,
      image: jImg('jewellery', startId + i),
      badge: badgeCycle[(startId + i) % badgeCycle.length],
      description: `Beautiful ${name.toLowerCase()} perfect for ${gender === 'Groom' ? 'groom' : 'bridal'} occasions. Crafted with premium ${metalForType(type).toLowerCase()} and exquisite craftsmanship. Ideal for ${occasions[(startId + i) % occasions.length].toLowerCase()} celebrations.`,
    };
  });
}

// ---------------------------------------------------------------------------
// Product generation — grouped by parent category
// ---------------------------------------------------------------------------

let sid = 1; // running start-id counter

/* ===== Bride Jewellery ===== */
const bridalNecklaceSets = makeJewellery(
  ['Royal Bridal Necklace Set', 'Kundan Bridal Necklace', 'Diamond Bridal Set', 'Polki Bridal Necklace', 'Temple Bridal Set'],
  'Bridal Necklace Sets', 'Bride Jewellery', 'kundan', 'Bride', sid,
); sid += 5;

const chokerSets = makeJewellery(
  ['Diamond Choker Set', 'Kundan Choker Necklace', 'Pearl Choker Set', 'Gold Choker Set', 'Polki Choker'],
  'Choker Sets', 'Bride Jewellery', 'diamond', 'Bride', sid,
); sid += 5;

const raniHaar = makeJewellery(
  ['Gold Rani Haar', 'Kundan Rani Haar Set', 'Pearl Rani Haar', 'Diamond Rani Haar', 'Polki Rani Haar'],
  'Rani Haar', 'Bride Jewellery', 'gold', 'Bride', sid,
); sid += 5;

const satlada = makeJewellery(
  ['Classic Satlada Set', 'Hyderabadi Satlada', 'Gold Satlada Haar', 'Pearl Satlada Set'],
  'Satlada', 'Bride Jewellery', 'pearl', 'Bride', sid,
); sid += 4;

const templeJewellery = makeJewellery(
  ['Lakshmi Temple Set', 'Gold Temple Haram', 'Coin Temple Necklace', 'Temple Jewellery Set', 'Mango Motif Temple Set'],
  'Temple Jewellery', 'Bride Jewellery', 'temple', 'Bride', sid,
); sid += 5;

const kundanJewellery = makeJewellery(
  ['Kundan Bridal Set', 'Kundan Maang Tikka Set', 'Heavy Kundan Set', 'Kundan Choker Set', 'Rajasthani Kundan Set'],
  'Kundan Jewellery', 'Bride Jewellery', 'kundan', 'Bride', sid,
); sid += 5;

const polkiJewellery = makeJewellery(
  ['Polki Diamond Set', 'Uncut Polki Necklace', 'Polki Earring Set', 'Heavy Polki Bridal Set'],
  'Polki Jewellery', 'Bride Jewellery', 'polki', 'Bride', sid,
); sid += 4;

const diamondJewellery = makeJewellery(
  ['Solitaire Diamond Set', 'Diamond Pendant Set', 'Diamond Tennis Bracelet Set', 'Diamond Cocktail Set'],
  'Diamond Jewellery', 'Bride Jewellery', 'diamond', 'Bride', sid,
); sid += 4;

const antiqueJewellery = makeJewellery(
  ['Antique Gold Set', 'Victorian Antique Set', 'Heritage Antique Necklace', 'Antique Kundan Set'],
  'Antique Jewellery', 'Bride Jewellery', 'gold', 'Bride', sid,
); sid += 4;

const pearlJewellery = makeJewellery(
  ['South Sea Pearl Set', 'Baroque Pearl Necklace', 'Pearl Strand Set', 'Pearl Choker Set'],
  'Pearl Jewellery', 'Bride Jewellery', 'pearl', 'Bride', sid,
); sid += 4;

const meenakariJewellery = makeJewellery(
  ['Meenakari Bridal Set', 'Rajasthani Meenakari Set', 'Meenakari Necklace Set', 'Pink Meenakari Set'],
  'Meenakari Jewellery', 'Bride Jewellery', 'kundan', 'Bride', sid,
); sid += 4;

const jadauJewellery = makeJewellery(
  ['Jadau Bridal Set', 'Heavy Jadau Necklace', 'Jadau Choker Set', 'Rajasthani Jadau Set'],
  'Jadau Jewellery', 'Bride Jewellery', 'kundan', 'Bride', sid,
); sid += 4;

const bridalJewellerySets = makeJewellery(
  ['Complete Bridal Set', 'Royal Bridal Package', '21pc Bridal Set', 'Premium Bridal Collection'],
  'Bridal Jewellery Sets', 'Bride Jewellery', 'gold', 'Bride', sid,
); sid += 4;

const layeredNecklaces = makeJewellery(
  ['Layered Gold Necklace', 'Triple Layer Pearl Set', 'Layered Diamond Chain', 'Multi-Layer Kundan Set'],
  'Layered Necklaces', 'Bride Jewellery', 'gold', 'Bride', sid,
); sid += 4;

const pendantSets = makeJewellery(
  ['Diamond Pendant Set', 'Gold Pendant Chain', 'Ruby Pendant Set', 'Emerald Pendant Necklace'],
  'Pendant Sets', 'Bride Jewellery', 'diamond', 'Bride', sid,
); sid += 4;

/* ===== Earrings ===== */
const jhumkas = makeJewellery(
  ['Gold Jhumka Earrings', 'Kundan Jhumkas', 'Pearl Drop Jhumkas', 'Temple Jhumka Set', 'Meenakari Jhumkas'],
  'Jhumkas', 'Earrings', 'gold', 'Bride', sid,
); sid += 5;

const chandbalis = makeJewellery(
  ['Gold Chandbali', 'Kundan Chandbali Set', 'Pearl Chandbali', 'Polki Chandbali', 'Diamond Chandbali'],
  'Chandbalis', 'Earrings', 'kundan', 'Bride', sid,
); sid += 5;

const studEarrings = makeJewellery(
  ['Diamond Stud Set', 'Gold Stud Earrings', 'Pearl Stud Set', 'Ruby Stud Earrings'],
  'Stud Earrings', 'Earrings', 'diamond', 'Bride', sid,
); sid += 4;

const dropEarrings = makeJewellery(
  ['Diamond Drop Earrings', 'Gold Drop Set', 'Pearl Drop Earrings', 'Emerald Drop Set'],
  'Drop Earrings', 'Earrings', 'diamond', 'Bride', sid,
); sid += 4;

const hoopEarrings = makeJewellery(
  ['Gold Hoop Earrings', 'Diamond Hoop Set', 'Pearl Hoop Earrings', 'Silver Hoop Set'],
  'Hoop Earrings', 'Earrings', 'gold', 'Bride', sid,
); sid += 4;

const earCuffs = makeJewellery(
  ['Diamond Ear Cuff', 'Gold Ear Cuff Set', 'Pearl Ear Cuff', 'Kundan Ear Cuff'],
  'Ear Cuffs', 'Earrings', 'diamond', 'Bride', sid,
); sid += 4;

const bridalEarrings = makeJewellery(
  ['Heavy Bridal Jhumkas', 'Bridal Chandbali Set', 'Diamond Bridal Earrings', 'Polki Bridal Jhumkas'],
  'Bridal Earrings', 'Earrings', 'gold', 'Bride', sid,
); sid += 4;

/* ===== Bangles & Bracelets ===== */
const goldBangles = makeJewellery(
  ['Gold Bangles Set of 4', 'Antique Gold Bangles', '22K Gold Bangles', 'Gold Kangan Set'],
  'Gold Bangles', 'Bangles & Bracelets', 'gold', 'Bride', sid,
); sid += 4;

const diamondBangles = makeJewellery(
  ['Diamond Bangle Pair', 'Solitaire Diamond Bangle', 'Diamond Tennis Bangle', 'AD Diamond Bangles'],
  'Diamond Bangles', 'Bangles & Bracelets', 'diamond', 'Bride', sid,
); sid += 4;

const kada = makeJewellery(
  ['Gold Kada Set', 'Kundan Kada Pair', 'Diamond Kada', 'Meenakari Kada Set'],
  'Kada', 'Bangles & Bracelets', 'gold', 'Bride', sid,
); sid += 4;

const bracelets = makeJewellery(
  ['Gold Chain Bracelet', 'Diamond Bracelet', 'Pearl Bracelet Set', 'Tennis Bracelet'],
  'Bracelets', 'Bangles & Bracelets', 'gold', 'Bride', sid,
); sid += 4;

const bridalChooda = makeJewellery(
  ['Red Bridal Chooda Set', 'Designer Bridal Chooda', 'Ivory Chooda Set', 'Pearl Chooda Set'],
  'Bridal Chooda', 'Bangles & Bracelets', 'imitation', 'Bride', sid,
); sid += 4;

const charmBracelets = makeJewellery(
  ['Gold Charm Bracelet', 'Silver Charm Bracelet', 'Diamond Charm Set', 'Pearl Charm Bracelet'],
  'Charm Bracelets', 'Bangles & Bracelets', 'gold', 'Bride', sid,
); sid += 4;

/* ===== Rings ===== */
const engagementRings = makeJewellery(
  ['Solitaire Engagement Ring', 'Halo Diamond Ring', 'Three Stone Ring', 'Oval Cut Ring'],
  'Engagement Rings', 'Rings', 'diamond', 'Unisex', sid,
); sid += 4;

const weddingRings = makeJewellery(
  ['Gold Wedding Band', 'Platinum Wedding Ring', 'Diamond Band Ring', 'Couple Wedding Set'],
  'Wedding Rings', 'Rings', 'gold', 'Unisex', sid,
); sid += 4;

const diamondRings = makeJewellery(
  ['Diamond Cocktail Ring', 'Diamond Cluster Ring', 'Princess Cut Ring', 'Emerald Cut Ring'],
  'Diamond Rings', 'Rings', 'diamond', 'Unisex', sid,
); sid += 4;

const solitaireRings = makeJewellery(
  ['1 Carat Solitaire', '0.5 Carat Solitaire', 'Cushion Cut Solitaire', 'Round Brilliant'],
  'Solitaire Rings', 'Rings', 'diamond', 'Unisex', sid,
); sid += 4;

const coupleRings = makeJewellery(
  ['Gold Couple Rings', 'Platinum Couple Set', 'Diamond Couple Rings', 'Silver Couple Set'],
  'Couple Rings', 'Rings', 'gold', 'Unisex', sid,
); sid += 4;

/* ===== Head Jewellery ===== */
const maangTikka = makeJewellery(
  ['Kundan Maang Tikka', 'Pearl Maang Tikka', 'Diamond Maang Tikka', 'Gold Maang Tikka'],
  'Maang Tikka', 'Head Jewellery', 'kundan', 'Bride', sid,
); sid += 4;

const mathaPatti = makeJewellery(
  ['Gold Matha Patti', 'Kundan Matha Patti Set', 'Pearl Matha Patti', 'Diamond Matha Patti'],
  'Matha Patti', 'Head Jewellery', 'kundan', 'Bride', sid,
); sid += 4;

const passa = makeJewellery(
  ['Gold Passa Set', 'Kundan Passa', 'Pearl Passa', 'Polki Passa Set'],
  'Passa', 'Head Jewellery', 'kundan', 'Bride', sid,
); sid += 4;

const sheeshphool = makeJewellery(
  ['Gold Sheeshphool', 'Kundan Sheeshphool Set', 'Pearl Sheeshphool', 'Diamond Sheeshphool'],
  'Sheeshphool', 'Head Jewellery', 'kundan', 'Bride', sid,
); sid += 4;

const hairAccessories = makeJewellery(
  ['Crystal Hair Pins Set', 'Pearl Hair Vine', 'Gold Hair Clips', 'Bridal Hair Tiara'],
  'Hair Accessories', 'Head Jewellery', 'pearl', 'Bride', sid,
); sid += 4;

/* ===== Nose Jewellery ===== */
const nosePins = makeJewellery(
  ['Diamond Nose Pin', 'Gold Nose Pin', 'Ruby Nose Pin', 'Pearl Nose Pin'],
  'Nose Pins', 'Nose Jewellery', 'diamond', 'Bride', sid,
); sid += 4;

const noseRings = makeJewellery(
  ['Gold Nose Ring', 'Diamond Nose Ring Loop', 'Pearl Nose Ring', 'Silver Nose Ring'],
  'Nose Rings', 'Nose Jewellery', 'gold', 'Bride', sid,
); sid += 4;

const bridalNath = makeJewellery(
  ['Bridal Nath with Chain', 'Kundan Bridal Nath', 'Pearl Drop Nath', 'Gold Bridal Nath'],
  'Bridal Nath', 'Nose Jewellery', 'kundan', 'Bride', sid,
); sid += 4;

/* ===== Hand Jewellery ===== */
const hathphool = makeJewellery(
  ['Gold Hathphool Set', 'Kundan Hathphool', 'Pearl Hathphool', 'Diamond Hathphool'],
  'Hathphool', 'Hand Jewellery', 'kundan', 'Bride', sid,
); sid += 4;

const handChains = makeJewellery(
  ['Gold Hand Chain', 'Diamond Hand Chain', 'Pearl Hand Chain'],
  'Hand Chains', 'Hand Jewellery', 'gold', 'Bride', sid,
); sid += 3;

const fingerBracelets = makeJewellery(
  ['Gold Ring Bracelet', 'Diamond Finger Bracelet', 'Kundan Finger Bracelet'],
  'Finger Bracelets', 'Hand Jewellery', 'gold', 'Bride', sid,
); sid += 3;

/* ===== Waist Jewellery ===== */
const kamarbandh = makeJewellery(
  ['Gold Kamarbandh', 'Kundan Waist Belt', 'Pearl Kamarbandh', 'Diamond Kamarbandh'],
  'Kamarbandh', 'Waist Jewellery', 'gold', 'Bride', sid,
); sid += 4;

const waistChains = makeJewellery(
  ['Gold Waist Chain', 'Silver Waist Chain', 'Pearl Waist Chain'],
  'Waist Chains', 'Waist Jewellery', 'gold', 'Bride', sid,
); sid += 3;

/* ===== Foot Jewellery ===== */
const anklets = makeJewellery(
  ['Silver Payal Pair', 'Gold Plated Anklet Set', 'Pearl Anklet', 'Diamond Anklet'],
  'Anklets', 'Foot Jewellery', 'gold', 'Bride', sid,
); sid += 4;

const toeRings = makeJewellery(
  ['Silver Toe Ring Set', 'Gold Toe Rings Pair', 'Diamond Toe Ring', 'Antique Toe Ring Set'],
  'Toe Rings', 'Foot Jewellery', 'gold', 'Bride', sid,
); sid += 4;

const bridalPayal = makeJewellery(
  ['Heavy Bridal Payal', 'Ghungroo Bridal Payal', 'Gold Bridal Payal Set', 'Pearl Bridal Payal'],
  'Bridal Payal', 'Foot Jewellery', 'gold', 'Bride', sid,
); sid += 4;

/* ===== Mangalsutra ===== */
const goldMangalsutra = makeJewellery(
  ['Traditional Gold Mangalsutra', 'South Indian Mangalsutra', '22K Gold Mangalsutra', 'Antique Gold Mangalsutra'],
  'Gold Mangalsutra', 'Mangalsutra', 'gold', 'Bride', sid,
); sid += 4;

const diamondMangalsutra = makeJewellery(
  ['Diamond Pendant Mangalsutra', 'Solitaire Mangalsutra', 'Diamond Tanmaniya', 'Modern Diamond Mangalsutra'],
  'Diamond Mangalsutra', 'Mangalsutra', 'diamond', 'Bride', sid,
); sid += 4;

const modernMangalsutra = makeJewellery(
  ['Sleek Modern Mangalsutra', 'Chain Style Mangalsutra', 'Minimalist Mangalsutra', 'Contemporary Mangalsutra'],
  'Modern Mangalsutra', 'Mangalsutra', 'gold', 'Bride', sid,
); sid += 4;

const traditionalMangalsutra = makeJewellery(
  ['Black Bead Mangalsutra', 'Maharashtrian Mangalsutra', 'Bengali Mangalsutra', 'South Indian Thali Set'],
  'Traditional Mangalsutra', 'Mangalsutra', 'gold', 'Bride', sid,
); sid += 4;

/* ===== Groom Jewellery ===== */
const groomChains = makeJewellery(
  ['Gold Chain Mens', 'Bismark Chain', 'Rope Gold Chain', 'Cuban Link Chain'],
  'Chains', 'Groom Jewellery', 'gold', 'Groom', sid,
); sid += 4;

const groomPendants = makeJewellery(
  ['Gold Pendant Mens', 'Diamond Pendant', 'Om Pendant', 'Lion Pendant'],
  'Pendants', 'Groom Jewellery', 'gold', 'Groom', sid,
); sid += 4;

const groomBracelets = makeJewellery(
  ['Gold Bracelet Mens', 'Leather Gold Bracelet', 'Diamond Bracelet Mens', 'Platinum Bracelet'],
  'Bracelets', 'Groom Jewellery', 'gold', 'Groom', sid,
); sid += 4;

const groomKada = makeJewellery(
  ['Gold Kada Mens', 'Silver Kada Mens', 'Platinum Kada', 'Diamond Kada Mens'],
  'Kada', 'Groom Jewellery', 'gold', 'Groom', sid,
); sid += 4;

const groomBrooches = makeJewellery(
  ['Diamond Brooch', 'Gold Brooch Set', 'Pearl Brooch', 'Ruby Brooch'],
  'Brooches', 'Groom Jewellery', 'diamond', 'Groom', sid,
); sid += 4;

const groomLapelPins = makeJewellery(
  ['Gold Lapel Pin', 'Diamond Lapel Pin', 'Crystal Lapel Pin'],
  'Lapel Pins', 'Groom Jewellery', 'gold', 'Groom', sid,
); sid += 3;

const groomCufflinks = makeJewellery(
  ['Gold Cufflinks Set', 'Diamond Cufflinks', 'Silver Cufflinks'],
  'Cufflinks', 'Groom Jewellery', 'gold', 'Groom', sid,
); sid += 3;

const groomTiePins = makeJewellery(
  ['Gold Tie Pin', 'Diamond Tie Bar', 'Silver Tie Pin'],
  'Tie Pins', 'Groom Jewellery', 'gold', 'Groom', sid,
); sid += 3;

const groomTurbanAccessories = makeJewellery(
  ['Gold Turban Safa Pin', 'Kundan Turban Brooch', 'Pearl Turban Pin'],
  'Turban Accessories', 'Groom Jewellery', 'kundan', 'Groom', sid,
); sid += 3;

const groomKalgi = makeJewellery(
  ['Gold Kalgi Set', 'Kundan Kalgi', 'Pearl Kalgi', 'Diamond Kalgi'],
  'Kalgi', 'Groom Jewellery', 'kundan', 'Groom', sid,
); sid += 4;

const groomMala = makeJewellery(
  ['Gold Groom Mala', 'Pearl Groom Mala', 'Flower Gold Mala', 'Designer Groom Mala'],
  'Groom Mala', 'Groom Jewellery', 'gold', 'Groom', sid,
); sid += 4;

/* ===== Rental Jewellery ===== */
const rentalNecklaceSets = makeJewellery(
  ['Rental Gold Necklace Set', 'Rental Kundan Set', 'Rental Diamond Set', 'Rental Pearl Set'],
  'Rental Necklace Sets', 'Rental Jewellery', 'rental', 'Bride', sid,
); sid += 4;

const rentalBridalSets = makeJewellery(
  ['Premium Rental Bridal Set', 'Royal Rental Package', 'Economy Rental Bridal Set', 'Designer Rental Set'],
  'Rental Bridal Sets', 'Rental Jewellery', 'rental', 'Bride', sid,
); sid += 4;

const rentalDiamondSets = makeJewellery(
  ['Rental Diamond Necklace', 'Rental Diamond Choker', 'Rental Diamond Set', 'Rental Solitaire Set'],
  'Rental Diamond Sets', 'Rental Jewellery', 'rental', 'Bride', sid,
); sid += 4;

const rentalTempleJewellery = makeJewellery(
  ['Rental Temple Set', 'Rental Lakshmi Set', 'Rental Temple Haram', 'Rental Coin Set'],
  'Rental Temple Jewellery', 'Rental Jewellery', 'rental', 'Bride', sid,
); sid += 4;

/* ===== Fashion Jewellery ===== */
const imitationJewellery = makeJewellery(
  ['Imitation Kundan Set', 'Imitation Gold Set', 'Imitation Diamond Set', 'Imitation Pearl Set'],
  'Imitation Jewellery', 'Fashion Jewellery', 'imitation', 'Unisex', sid,
); sid += 4;

const artificialJewellery = makeJewellery(
  ['Artificial Bridal Set', 'Artificial Necklace Set', 'Artificial Jhumka Set', 'Artificial Choker'],
  'Artificial Jewellery', 'Fashion Jewellery', 'imitation', 'Unisex', sid,
); sid += 4;

const oxidisedJewellery = makeJewellery(
  ['Oxidised Silver Set', 'Oxidised Jhumka Set', 'Oxidised Choker', 'Oxidised Bangle Set'],
  'Oxidised Jewellery', 'Fashion Jewellery', 'imitation', 'Unisex', sid,
); sid += 4;

const contemporaryJewellery = makeJewellery(
  ['Contemporary Gold Set', 'Modern Fusion Set', 'Contemporary Pendant Set', 'Geometric Jewellery Set'],
  'Contemporary Jewellery', 'Fashion Jewellery', 'imitation', 'Unisex', sid,
); sid += 4;

const fusionJewellery = makeJewellery(
  ['Fusion Necklace Set', 'Indo-Western Set', 'Bohemian Jewellery Set', 'Statement Fusion Set'],
  'Fusion Jewellery', 'Fashion Jewellery', 'imitation', 'Unisex', sid,
); sid += 4;

// ---------------------------------------------------------------------------
// Combine all products
// ---------------------------------------------------------------------------
export const jewelleryProducts = [
  // Bride Jewellery
  ...bridalNecklaceSets, ...chokerSets, ...raniHaar, ...satlada,
  ...templeJewellery, ...kundanJewellery, ...polkiJewellery,
  ...diamondJewellery, ...antiqueJewellery, ...pearlJewellery,
  ...meenakariJewellery, ...jadauJewellery, ...bridalJewellerySets,
  ...layeredNecklaces, ...pendantSets,
  // Earrings
  ...jhumkas, ...chandbalis, ...studEarrings, ...dropEarrings,
  ...hoopEarrings, ...earCuffs, ...bridalEarrings,
  // Bangles & Bracelets
  ...goldBangles, ...diamondBangles, ...kada, ...bracelets,
  ...bridalChooda, ...charmBracelets,
  // Rings
  ...engagementRings, ...weddingRings, ...diamondRings,
  ...solitaireRings, ...coupleRings,
  // Head Jewellery
  ...maangTikka, ...mathaPatti, ...passa, ...sheeshphool, ...hairAccessories,
  // Nose Jewellery
  ...nosePins, ...noseRings, ...bridalNath,
  // Hand Jewellery
  ...hathphool, ...handChains, ...fingerBracelets,
  // Waist Jewellery
  ...kamarbandh, ...waistChains,
  // Foot Jewellery
  ...anklets, ...toeRings, ...bridalPayal,
  // Mangalsutra
  ...goldMangalsutra, ...diamondMangalsutra, ...modernMangalsutra,
  ...traditionalMangalsutra,
  // Groom Jewellery
  ...groomChains, ...groomPendants, ...groomBracelets, ...groomKada,
  ...groomBrooches, ...groomLapelPins, ...groomCufflinks, ...groomTiePins,
  ...groomTurbanAccessories, ...groomKalgi, ...groomMala,
  // Rental Jewellery
  ...rentalNecklaceSets, ...rentalBridalSets, ...rentalDiamondSets,
  ...rentalTempleJewellery,
  // Fashion Jewellery
  ...imitationJewellery, ...artificialJewellery, ...oxidisedJewellery,
  ...contemporaryJewellery, ...fusionJewellery,
];

// ---------------------------------------------------------------------------
// Derived filter arrays
// ---------------------------------------------------------------------------
export const jewelleryCategories = [
  'All',
  ...Array.from(new Set(jewelleryProducts.map((p) => p.category))),
];

export const jewelleryGroups = [
  'All',
  'Bride Jewellery',
  'Earrings',
  'Bangles & Bracelets',
  'Rings',
  'Head Jewellery',
  'Nose Jewellery',
  'Hand Jewellery',
  'Waist Jewellery',
  'Foot Jewellery',
  'Mangalsutra',
  'Groom Jewellery',
  'Rental Jewellery',
  'Fashion Jewellery',
];

export const jewelleryTypes = [
  'All', 'gold', 'diamond', 'kundan', 'polki', 'temple', 'pearl', 'imitation', 'rental',
];

export const jewelleryBrands = [
  'All',
  ...brands.premium,
  ...brands.designer,
  ...brands.fashion,
  ...brands.rental,
];

export const jewelleryMetals = [
  'All', 'Gold', 'Silver', 'Platinum', 'Diamond', 'Kundan', 'Polki', 'Pearl', 'Imitation', 'Gold Plated',
];

export const jewelleryGenders = ['All', 'Bride', 'Groom', 'Unisex'];

export const goldPrices = {
  today: {
    price24k: 9850,
    price22k: 9030,
    price18k: 7388,
  },
};
