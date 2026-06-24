function sImg(keyword, i) {
  const ids = ['1513885535751-8b9238bd345a','1549465220-1a8b9238f7e1','1512909006721-3d6018887383','1607469256872-48074e807b0d','1543002588-bfa74002ed7e','1511895426328-dc8714191300','1549465220-1a8b9238f7e1','1513885535751-8b9238bd345a','1607469256872-48074e807b0d','1512909006721-3d6018887383'];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=600&h=400&fit=crop&auto=format&q=80`;
}

const badges = [null,'trending',null,'new',null,null,'most-ordered',null,'trending',null];

const giftData = [
  { name: 'Dry Fruit Gift Box', cat: 'Traditional', img: 'dry-fruits-gift', feat: ['Premium', '6 Varieties', 'Custom Box'], giftType: 'Traditional', minOrder: 50, customizable: true, customOptions: ['Custom Packaging','Personalized Message'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Custom Photo Frame', cat: 'Personalized', img: 'photo-frame', feat: ['Engraved', 'Couple Photo', 'Wooden'], giftType: 'Handmade', minOrder: 25, customizable: true, customOptions: ['Couple Photo','Name Printing','Personalized Message'], bulkDiscount: false, deliveryAvailable: true, tier: 'standard' },
  { name: 'Sweet Box Collection', cat: 'Traditional', img: 'indian-sweets-box', feat: ['Mithai', 'Custom Pack', '8 Pieces'], giftType: 'Traditional', minOrder: 100, customizable: true, customOptions: ['Custom Packaging','Wedding Date'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Eco Seed Kit', cat: 'Eco-Friendly', img: 'seed-kit', feat: ['Plant Seeds', 'Coir Pot', 'Green Gift'], giftType: 'Eco Friendly', minOrder: 100, customizable: true, customOptions: ['Name Printing','Custom Packaging','Personalized Message'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Silver Coin Set', cat: 'Premium', img: 'silver-coins', feat: ['999 Silver', 'Lakshmi-Ganesh', 'Box'], giftType: 'Luxury', minOrder: 25, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Custom Candle Set', cat: 'Personalized', img: 'scented-candles', feat: ['Scented', 'Custom Label', 'Set of 3'], giftType: 'Modern', minOrder: 50, customizable: true, customOptions: ['Name Printing','Wedding Date','Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Bamboo Gift Hamper', cat: 'Eco-Friendly', img: 'bamboo-products', feat: ['Bamboo Items', 'Reusable', 'Zero Waste'], giftType: 'Eco Friendly', minOrder: 50, customizable: true, customOptions: ['Custom Packaging','Personalized Message'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Chocolate Gift Box', cat: 'Premium', img: 'chocolate-gift', feat: ['Belgian', '12 Pieces', 'Custom Print'], giftType: 'Luxury', minOrder: 25, customizable: true, customOptions: ['Name Printing','Couple Photo','Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'premium' },
  { name: 'Pooja Thali Set', cat: 'Traditional', img: 'pooja-thali', feat: ['Brass', 'Complete Set', '7 Pieces'], giftType: 'Religious', minOrder: 50, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Custom Tote Bag', cat: 'Eco-Friendly', img: 'tote-bag', feat: ['Jute Bag', 'Printed', 'Reusable'], giftType: 'Eco Friendly', minOrder: 200, customizable: true, customOptions: ['Name Printing','Couple Photo','Wedding Date','Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Rose Gold Perfume Set', cat: 'Premium', img: 'perfume-gift', feat: ['3 Fragrances', 'Gift Box', 'Premium'], giftType: 'Luxury', minOrder: 25, customizable: false, customOptions: ['Custom Packaging','Personalized Message'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Engraved Couple Mug', cat: 'Personalized', img: 'custom-mug', feat: ['Ceramic', 'Custom Text', 'Couple Set'], giftType: 'Modern', minOrder: 50, customizable: true, customOptions: ['Name Printing','Couple Photo','Wedding Date','Personalized Message'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Organic Honey Hamper', cat: 'Eco-Friendly', img: 'honey-gift', feat: ['3 Flavors', 'Organic', 'Glass Jars'], giftType: 'Eco Friendly', minOrder: 50, customizable: true, customOptions: ['Custom Packaging','Personalized Message'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Gold Plated Laxmi', cat: 'Traditional', img: 'gold-idol', feat: ['Gold Plated', 'Gift Box', 'Auspicious'], giftType: 'Religious', minOrder: 25, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Crystal Wine Glasses', cat: 'Premium', img: 'wine-glasses', feat: ['Crystal', 'Pair', 'Gift Box'], giftType: 'Luxury', minOrder: 25, customizable: true, customOptions: ['Name Printing','Custom Packaging'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Custom Couple Portrait', cat: 'Personalized', img: 'couple-portrait', feat: ['Hand Drawn', 'Framed', 'A3 Size'], giftType: 'Handmade', minOrder: 25, customizable: true, customOptions: ['Couple Photo','Personalized Message','QR Code Gift'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Plantable Paper Cards', cat: 'Eco-Friendly', img: 'plantable-paper', feat: ['Seed Paper', 'Custom Print', '100 Pack'], giftType: 'Eco Friendly', minOrder: 100, customizable: true, customOptions: ['Name Printing','Wedding Date','Custom Packaging','Personalized Message'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Saffron Gift Box', cat: 'Traditional', img: 'saffron-gift', feat: ['Kashmiri Saffron', '5g', 'Premium Box'], giftType: 'Traditional', minOrder: 25, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Luxury Watch Box', cat: 'Premium', img: 'watch-gift', feat: ['Leather Box', 'Couple Watches', 'Premium'], giftType: 'Luxury', minOrder: 25, customizable: true, customOptions: ['Name Printing','Custom Packaging','Personalized Message'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Custom Wedding Song', cat: 'Personalized', img: 'music-gift', feat: ['Original Song', 'QR Code', 'Recorded'], giftType: 'Modern', minOrder: 50, customizable: true, customOptions: ['Personalized Message','QR Code Gift'], bulkDiscount: true, deliveryAvailable: false, tier: 'standard' },
  { name: 'Beeswax Candle Set', cat: 'Eco-Friendly', img: 'beeswax-candles', feat: ['Natural', 'Hand Rolled', 'Set of 5'], giftType: 'Eco Friendly', minOrder: 100, customizable: true, customOptions: ['Custom Packaging','Name Printing'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Temple Bell Set', cat: 'Traditional', img: 'temple-bell', feat: ['Brass Bell', 'Decorative', 'Sound'], giftType: 'Religious', minOrder: 50, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Silk Scarf Gift Set', cat: 'Premium', img: 'silk-scarf', feat: ['Pure Silk', 'Gift Wrapped', 'Designer'], giftType: 'Luxury', minOrder: 25, customizable: false, customOptions: ['Custom Packaging','Personalized Message'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Custom Jigsaw Puzzle', cat: 'Personalized', img: 'jigsaw-puzzle', feat: ['Couple Photo', '500 Pieces', 'Box'], giftType: 'Modern', minOrder: 50, customizable: true, customOptions: ['Couple Photo','Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Coconut Shell Bowl Set', cat: 'Eco-Friendly', img: 'coconut-bowl', feat: ['Handmade', 'Set of 4', 'Eco'], giftType: 'Handmade', minOrder: 100, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Brass Diya Set', cat: 'Traditional', img: 'brass-diya', feat: ['Decorative', 'Set of 5', 'Diwali Style'], giftType: 'Traditional', minOrder: 100, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Designer Tea Set', cat: 'Premium', img: 'tea-set', feat: ['Bone China', '6 Cups', 'Gift Box'], giftType: 'Luxury', minOrder: 25, customizable: true, customOptions: ['Name Printing','Custom Packaging'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Custom Calendar', cat: 'Personalized', img: 'custom-calendar', feat: ['12 Photos', 'Desk Type', 'Custom Dates'], giftType: 'Modern', minOrder: 100, customizable: true, customOptions: ['Couple Photo','Wedding Date','Name Printing','Personalized Message'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Bamboo Cutlery Set', cat: 'Eco-Friendly', img: 'bamboo-cutlery', feat: ['Travel Set', 'Pouch', 'Reusable'], giftType: 'Eco Friendly', minOrder: 200, customizable: true, customOptions: ['Name Printing','Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Kumkum Box Set', cat: 'Traditional', img: 'kumkum-box', feat: ['Silver Box', 'Haldi', 'Traditional'], giftType: 'Religious', minOrder: 100, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Premium Pen Set', cat: 'Premium', img: 'pen-gift', feat: ['Parker Pen', 'Engraved', 'Gift Box'], giftType: 'Modern', minOrder: 50, customizable: true, customOptions: ['Name Printing','Custom Packaging','Personalized Message'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Custom Night Lamp', cat: 'Personalized', img: 'night-lamp', feat: ['3D Printed', 'Couple Name', 'LED'], giftType: 'Modern', minOrder: 25, customizable: true, customOptions: ['Name Printing','Couple Photo','Personalized Message','QR Code Gift'], bulkDiscount: false, deliveryAvailable: true, tier: 'standard' },
  { name: 'Cork Coaster Set', cat: 'Eco-Friendly', img: 'cork-coasters', feat: ['Set of 6', 'Custom Print', 'Natural'], giftType: 'Eco Friendly', minOrder: 200, customizable: true, customOptions: ['Name Printing','Wedding Date','Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Agarbatti Gift Pack', cat: 'Traditional', img: 'incense-sticks', feat: ['12 Fragrances', 'Holder', 'Box'], giftType: 'Religious', minOrder: 100, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Crystal Photo Cube', cat: 'Premium', img: 'crystal-cube', feat: ['3D Laser', 'Couple Photo', 'LED Base'], giftType: 'Luxury', minOrder: 25, customizable: true, customOptions: ['Couple Photo','Name Printing','Custom Packaging'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Custom Bobblehead', cat: 'Personalized', img: 'bobblehead', feat: ['Couple Figure', 'Handmade', 'Funny'], giftType: 'Handmade', minOrder: 25, customizable: true, customOptions: ['Couple Photo','Personalized Message'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Organic Tea Hamper', cat: 'Eco-Friendly', img: 'tea-hamper', feat: ['5 Teas', 'Organic', 'Gift Basket'], giftType: 'Eco Friendly', minOrder: 50, customizable: true, customOptions: ['Custom Packaging','Personalized Message','Name Printing'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Copper Water Bottle', cat: 'Traditional', img: 'copper-bottle', feat: ['Pure Copper', 'Engraved', 'Healthy'], giftType: 'Traditional', minOrder: 50, customizable: true, customOptions: ['Name Printing','Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Cashmere Shawl Gift', cat: 'Premium', img: 'cashmere-shawl', feat: ['Pure Cashmere', 'Gift Wrapped', 'Premium'], giftType: 'Luxury', minOrder: 25, customizable: false, customOptions: ['Custom Packaging','Personalized Message'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Custom Star Map', cat: 'Personalized', img: 'star-map', feat: ['Wedding Night Sky', 'Framed', 'Custom Date'], giftType: 'Modern', minOrder: 25, customizable: true, customOptions: ['Wedding Date','Couple Photo','Personalized Message','QR Code Gift'], bulkDiscount: false, deliveryAvailable: true, tier: 'standard' },
  { name: 'Cloth Napkin Set', cat: 'Eco-Friendly', img: 'cloth-napkins', feat: ['Embroidered', 'Set of 12', 'Reusable'], giftType: 'Handmade', minOrder: 200, customizable: true, customOptions: ['Name Printing','Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Silver Pooja Set', cat: 'Traditional', img: 'silver-pooja', feat: ['Pure Silver', '5 Pieces', 'Gift Box'], giftType: 'Religious', minOrder: 25, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Exotic Fruit Basket', cat: 'Premium', img: 'fruit-basket', feat: ['Imported Fruits', 'Basket', 'Fresh'], giftType: 'Luxury', minOrder: 25, customizable: false, customOptions: ['Custom Packaging','Personalized Message'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Custom Keychain Set', cat: 'Personalized', img: 'custom-keychain', feat: ['Metal', 'Engraved', 'Couple Set'], giftType: 'Budget Friendly', minOrder: 200, customizable: true, customOptions: ['Name Printing','Wedding Date','Personalized Message'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Jute Gift Bag (100)', cat: 'Eco-Friendly', img: 'jute-bags', feat: ['Bulk Pack', 'Custom Print', 'Sturdy'], giftType: 'Budget Friendly', minOrder: 500, customizable: true, customOptions: ['Name Printing','Couple Photo','Wedding Date','Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Ganesha Idol Set', cat: 'Traditional', img: 'ganesha-idol', feat: ['Marble', 'Handcrafted', 'Gift Box'], giftType: 'Religious', minOrder: 50, customizable: false, customOptions: ['Custom Packaging'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
  { name: 'Bluetooth Speaker', cat: 'Premium', img: 'bluetooth-speaker', feat: ['Portable', 'Premium Sound', 'Gift Box'], giftType: 'Modern', minOrder: 25, customizable: true, customOptions: ['Name Printing','Custom Packaging'], bulkDiscount: false, deliveryAvailable: true, tier: 'premium' },
  { name: 'Custom Wine Label', cat: 'Personalized', img: 'wine-bottle', feat: ['Custom Label', 'Premium Wine', 'Gift Box'], giftType: 'Luxury', minOrder: 25, customizable: true, customOptions: ['Name Printing','Couple Photo','Wedding Date','Personalized Message','QR Code Gift'], bulkDiscount: false, deliveryAvailable: false, tier: 'premium' },
  { name: 'Recycled Paper Box', cat: 'Eco-Friendly', img: 'recycled-box', feat: ['Handmade', 'Custom Size', 'Eco'], giftType: 'Budget Friendly', minOrder: 500, customizable: true, customOptions: ['Name Printing','Custom Packaging','Wedding Date'], bulkDiscount: true, deliveryAvailable: true, tier: 'budget' },
  { name: 'Sandalwood Gift Box', cat: 'Traditional', img: 'sandalwood-gift', feat: ['Pure Sandalwood', 'Fragrant', 'Box'], giftType: 'Traditional', minOrder: 50, customizable: false, customOptions: ['Custom Packaging','Personalized Message'], bulkDiscount: true, deliveryAvailable: true, tier: 'standard' },
];

function tierPrice(tier) {
  if (tier === 'premium') return 500 + Math.floor(Math.random() * 2001);
  if (tier === 'standard') return 200 + Math.floor(Math.random() * 601);
  return 50 + Math.floor(Math.random() * 201);
}

export const gifts = giftData.map((g, i) => ({
  id: `g${i + 1}`,
  name: g.name,
  category: g.cat,
  price: tierPrice(g.tier),
  rating: +(4.0 + Math.random() * 0.9).toFixed(1),
  reviews: 50 + Math.floor(Math.random() * 500),
  location: 'All Cities',
  image: sImg(g.img, i),
  features: g.feat,
  description: `${g.name} — perfect ${g.cat.toLowerCase()} wedding return gift for your guests.`,
  giftType: g.giftType,
  minOrder: g.minOrder,
  customizable: g.customizable,
  customOptions: g.customOptions,
  bulkDiscount: g.bulkDiscount,
  deliveryAvailable: g.deliveryAvailable,
  tier: g.tier,
  badge: badges[i % badges.length],
}));

export const giftCategories = ['All','Traditional','Personalized','Eco-Friendly','Premium','Dry Fruit Hampers','Sweet Boxes','Chocolate Hampers','Customized Gifts','Religious Gifts','Home Decor Gifts','Utility Gifts','Luxury Gifts','Handmade Gifts','Corporate Style Gifts','Kids Return Gifts','Couple Gifts','Wedding Hampers'];
export const giftPriceRanges = [{label:'All',min:0,max:Infinity},{label:'Under ₹100',min:0,max:100},{label:'₹100–₹250',min:100,max:250},{label:'₹250–₹500',min:250,max:500},{label:'₹500–₹1000',min:500,max:1000},{label:'₹1000+',min:1000,max:Infinity}];
export const giftQuantityRanges = [{label:'All',min:0,max:Infinity},{label:'Under 50',min:0,max:50},{label:'50–100',min:50,max:100},{label:'100–250',min:100,max:250},{label:'250–500',min:250,max:500},{label:'500+',min:500,max:Infinity}];
export const giftCustomOptions = ['All','Name Printing','Couple Photo','Wedding Date','Custom Packaging','Personalized Message','QR Code Gift'];
export const giftTypeOptions = ['All','Traditional','Modern','Luxury','Budget Friendly','Eco Friendly','Religious','Handmade'];
export const giftQuickTabs = ['All','Trending','Premium','Budget','Most Ordered','Personalized','Eco Friendly'];