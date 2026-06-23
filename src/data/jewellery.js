function jImg(keyword, i) {
  const ids = ['1515562141589-67f0d8d49b4b','1573408301185-9146fe634ad0','1611085583191-a3b181a88401','1602173574767-37ac01994b2a','1605100804763-247f67b3557e','1535632066927-ab7c9ab60908','1601121141461-9d6647bca1ed','1603561591411-07134e71a2a9','1610694955371-d4a3e0ce4b52','1588444837495-c6cfeb53f32d'];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=400&h=400&fit=crop&auto=format&q=80`;
}

const necklaceNames = [
  'Bridal Gold Necklace Set', 'Polki Choker Set', 'Antique Temple Jewellery', 'Kundan Bridal Set', 'Ruby Necklace Set',
  'Emerald Haram Necklace', 'Pearl Choker Set', 'Diamond Solitaire Set', 'Meenakari Necklace Set', 'Jadau Bridal Set',
  'CZ Stone Necklace', 'Rose Gold Pendant Set', 'Peacock Motif Necklace', 'Rajwadi Bridal Set', 'Layered Pearl Necklace',
];
const bangleNames = [
  'Gold Bangles (Set of 4)', 'AD Stone Bangles Set', 'Kundan Bangles Set', 'Meenakari Bangles (Set of 6)', 'Pearl Bangles Set',
  'Silk Thread Bangles', 'Diamond Bangle Pair', 'Lac Bangles Collection', 'Ruby Stone Bangles', 'Emerald Bangles Set',
];
const ringNames = [
  'Diamond Engagement Ring', 'Gold Toe Rings (Pair)', 'Platinum Couple Rings', 'Ruby Cocktail Ring', 'Solitaire Diamond Ring',
  'Rose Gold Band Set', 'Emerald Statement Ring', 'Pearl Cluster Ring', 'Sapphire Halo Ring', 'Gold Stacking Ring Set',
];
const chainNames = [
  'Gold Chain - Mens', 'Bismark Gold Chain', 'Rope Gold Chain', 'Cuban Link Chain', 'Box Chain Gold',
];
const headNames = [
  'Pearl Matha Patti', 'Bridal Maang Tikka', 'Crystal Hair Vine', 'Gold Passa Set', 'Pearl Jhoomar',
];
const rentalSetNames = [
  'Bridal Rental Set - Premium', 'Rental Set - Royal', 'Gold Plated Bridal Package', 'Economy Rental Set', 'Designer Rental Collection',
];

function makeJewellery(names, category, type, startId, imgKey) {
  return names.map((name, i) => ({
    id: `j${startId + i}`,
    name,
    category,
    type,
    price: type === 'rental' ? 10000 + Math.floor(Math.random() * 30000) : type === 'imitation' ? 1000 + Math.floor(Math.random() * 10000) : 30000 + Math.floor(Math.random() * 200000),
    originalPrice: type === 'rental' ? 15000 + Math.floor(Math.random() * 35000) : type === 'imitation' ? 2000 + Math.floor(Math.random() * 14000) : 40000 + Math.floor(Math.random() * 250000),
    weight: type === 'gold' ? `${5 + Math.floor(Math.random() * 50)}g` : 'N/A',
    karat: type === 'gold' ? ['18K', '22K', '24K'][i % 3] : type === 'rental' ? 'Gold Plated' : 'N/A',
    rating: +(4.2 + Math.random() * 0.7).toFixed(1),
    reviews: 80 + Math.floor(Math.random() * 550),
    image: jImg(imgKey, startId + i),
    badge: [null, null, 'trending', 'new', 'sale', null, null, 'trending', null, 'new'][i % 10],
    description: `Exquisite ${name.toLowerCase()} crafted with precision for the modern bride and groom.`,
  }));
}

const mangalsutraNames = [
  'Gold Mangalsutra Chain', 'Diamond Mangalsutra Pendant', 'Modern Mangalsutra Set', 'Traditional Black Bead Mangalsutra', 'Tanmaniya Mangalsutra',
];
const ankletNames = [
  'Silver Payal (Pair)', 'Gold Plated Anklet Set', 'Ghungroo Anklet', 'Bridal Payal Heavy', 'Pearl Anklet Chain',
];
const noseRingNames = [
  'Bridal Nath with Chain', 'Diamond Nose Pin', 'Gold Nose Ring Loop', 'Kundan Bridal Nath', 'Pearl Drop Nath',
];
const tikkaNames = [
  'Gold Maang Tikka', 'Kundan Maang Tikka Set', 'Pearl Passa with Tikka', 'Rajputana Borla Tikka', 'Crystal Bridal Tikka',
];
const kamarbandNames = [
  'Bridal Gold Kamarband', 'Kundan Waist Belt', 'Pearl Kamarbandh Chain', 'AD Stone Waist Chain', 'Rajwadi Kamarband',
];

export const jewelleryProducts = [
  ...makeJewellery(necklaceNames, 'Necklace Sets', 'gold', 1, 'gold-necklace'),
  ...makeJewellery(bangleNames, 'Bangles', 'gold', 20, 'gold-bangles'),
  ...makeJewellery(ringNames, 'Rings', 'gold', 30, 'diamond-ring'),
  ...makeJewellery(chainNames, 'Chains', 'gold', 40, 'gold-chain'),
  ...makeJewellery(headNames, 'Head Jewellery', 'imitation', 50, 'bridal-jewelry'),
  ...makeJewellery(rentalSetNames, 'Rental Sets', 'rental', 60, 'jewelry-set'),
  ...makeJewellery(mangalsutraNames, 'Mangalsutra', 'gold', 70, 'gold-necklace'),
  ...makeJewellery(ankletNames, 'Anklets', 'imitation', 80, 'bridal-jewelry'),
  ...makeJewellery(noseRingNames, 'Nose Rings', 'gold', 90, 'bridal-jewelry'),
  ...makeJewellery(tikkaNames, 'Maang Tikka', 'imitation', 100, 'bridal-jewelry'),
  ...makeJewellery(kamarbandNames, 'Kamarbandh', 'imitation', 110, 'bridal-jewelry'),
];

export const jewelleryCategories = ['All', 'Necklace Sets', 'Bangles', 'Rings', 'Chains', 'Head Jewellery', 'Rental Sets', 'Mangalsutra', 'Anklets', 'Nose Rings', 'Maang Tikka', 'Kamarbandh'];
export const jewelleryTypes = ['All', 'gold', 'imitation', 'rental'];

// Gold rate per gram — LIVE from goodreturns.in (May 9, 2026)
// These are fallback values; the frontend fetches live rates from the backend API
export const goldPrices = {
  today: { price24k: 15235, price22k: 13965, price18k: 11426, change: -33, changePercent: -0.22 },
  history: [
    // Actual 10-day history from goodreturns.in
    { date: 'Apr 30', price: 15273 },
    { date: 'May 1', price: 15060 },
    { date: 'May 2', price: 14405 },
    { date: 'May 3', price: 14405 },
    { date: 'May 4', price: 14624 },
    { date: 'May 5', price: 14846 },
    { date: 'May 6', price: 15072 },
    { date: 'May 7', price: 15301 },
    { date: 'May 8', price: 15268 },
    { date: 'May 9', price: 15235 },
  ]
};
