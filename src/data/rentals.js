function sImg(keyword, i) {
  const ids = ['1519225421980-715cb0215aed','1464366400600-7168b8af9bc3','1511795409834-ef04bbd61622','1505236858219-8359eb29e329','1530023367847-a683933f4172','1519167758481-83f550bb49b3','1520854221256-17451cc331bf','1507504031003-b417219a0fde','1465495976277-4387d4b0b4c6','1469371670807-013ccf25f16a'];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=600&h=400&fit=crop&auto=format&q=80`;
}

// Outfit types mapped to categories
const outfitTypes = {
  Sherwani: 'Men', 'Indo-Western': 'Men', Suits: 'Men', Kurta: 'Men', Dhoti: 'Men',
  Lehenga: 'Women', Saree: 'Women', Gown: 'Women', Anarkali: 'Women', Sharara: 'Women',
  Accessories: 'All',
};

const occasions = ['Wedding', 'Reception', 'Engagement', 'Haldi', 'Mehendi', 'Sangeet', 'Cocktail', 'Pre-Wedding Shoot'];
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const durations = [1, 2, 3, 5, 7];

const menBrands = ['Manyavar', 'Tasva', 'Raymond', 'Louis Philippe', 'Van Heusen', 'Blackberrys', 'Sabyasachi', 'Manish Malhotra', 'Fabindia', 'House of Pataudi'];
const womenBrands = ['Sabyasachi', 'Manish Malhotra', 'Anita Dongre', 'Kalki Fashion', 'Ritu Kumar', 'Biba', 'W', 'Libas', 'Mohey', 'Koskii'];

const rentalData = [
  { name: 'Royal Sherwani Rental', cat: 'Men', outfitType: 'Sherwani', loc: 'Mumbai', img: 'sherwani-rental', feat: ['Free Alteration', 'Home Delivery', 'Dry Cleaned'], occ: ['Wedding', 'Reception'], tier: 'luxury' },
  { name: 'Bridal Lehenga Rental', cat: 'Women', outfitType: 'Lehenga', loc: 'Delhi', img: 'lehenga-rental', feat: ['Designer Collection', 'Custom Fitting', 'Insurance Cover'], occ: ['Wedding'], tier: 'luxury' },
  { name: 'Reception Gown Rental', cat: 'Women', outfitType: 'Gown', loc: 'Bangalore', img: 'gown-rental', feat: ['Trail Gowns', 'Free Dupatta', 'Express Delivery'], occ: ['Reception', 'Cocktail'], tier: 'designer' },
  { name: 'Indo-Western Rental', cat: 'Men', outfitType: 'Indo-Western', loc: 'Chennai', img: 'indo-western-rental', feat: ['Modern Fits', 'Accessories Included', 'Same Day Available'], occ: ['Reception', 'Sangeet'], tier: 'designer' },
  { name: 'Saree Rental Collection', cat: 'Women', outfitType: 'Saree', loc: 'Hyderabad', img: 'saree-rental', feat: ['Silk Sarees', 'Blouse Included', 'Pan India Delivery'], occ: ['Wedding', 'Engagement'], tier: 'trending' },
  { name: 'Three-Piece Suit Rental', cat: 'Men', outfitType: 'Suits', loc: 'Pune', img: 'suit-rental', feat: ['Italian Fabric', 'Tie & Pocket Square', 'Express Alteration'], occ: ['Reception', 'Cocktail'], tier: 'designer' },
  { name: 'Anarkali Rental Set', cat: 'Women', outfitType: 'Anarkali', loc: 'Jaipur', img: 'anarkali-rental', feat: ['Dupatta Included', 'Multiple Colors', 'Easy Returns'], occ: ['Mehendi', 'Sangeet'], tier: 'budget' },
  { name: 'Tuxedo Rental', cat: 'Men', outfitType: 'Suits', loc: 'Kolkata', img: 'tuxedo-rental', feat: ['Bow Tie Included', 'Satin Lapel', 'Dry Cleaned'], occ: ['Reception', 'Cocktail'], tier: 'luxury' },
  { name: 'Sharara Rental Set', cat: 'Women', outfitType: 'Sharara', loc: 'Lucknow', img: 'sharara-rental', feat: ['Chikankari Work', 'Free Alterations', 'Home Trial'], occ: ['Mehendi', 'Haldi'], tier: 'trending' },
  { name: 'Kurta Pajama Rental', cat: 'Men', outfitType: 'Kurta', loc: 'Ahmedabad', img: 'kurta-rental', feat: ['Silk & Cotton', 'Nehru Jacket', 'Pan India'], occ: ['Haldi', 'Mehendi'], tier: 'budget' },
  { name: 'Designer Dupatta Rental', cat: 'Women', outfitType: 'Accessories', loc: 'Surat', img: 'dupatta-rental', feat: ['Banarasi', 'Organza', 'Velvet Options'], occ: ['Wedding', 'Engagement'], tier: 'designer' },
  { name: 'Dhoti Set Rental', cat: 'Men', outfitType: 'Dhoti', loc: 'Madurai', img: 'dhoti-rental', feat: ['Silk Dhoti', 'Angavastram', 'South Indian Style'], occ: ['Wedding'], tier: 'budget' },
  { name: 'Cocktail Dress Rental', cat: 'Women', outfitType: 'Gown', loc: 'Goa', img: 'cocktail-dress', feat: ['Western Styles', 'Designer Labels', 'Next Day Delivery'], occ: ['Cocktail', 'Pre-Wedding Shoot'], tier: 'trending' },
  { name: 'Jodhpuri Jacket Rental', cat: 'Men', outfitType: 'Indo-Western', loc: 'Jodhpur', img: 'jodhpuri-jacket', feat: ['Royal Look', 'Pocket Square', 'Free Brooch'], occ: ['Wedding', 'Reception'], tier: 'luxury' },
  { name: 'Bridal Jewellery Rental', cat: 'Women', outfitType: 'Accessories', loc: 'Delhi', img: 'bridal-jewelry-rental', feat: ['Kundan Sets', 'Polki Diamond', 'Insurance Cover'], occ: ['Wedding'], tier: 'luxury' },
  { name: 'Bandhgala Rental', cat: 'Men', outfitType: 'Indo-Western', loc: 'Jaipur', img: 'bandhgala-suit', feat: ['Premium Fabric', 'Custom Fit', 'Next Day'], occ: ['Reception', 'Engagement'], tier: 'designer' },
  { name: 'Silk Saree Premium', cat: 'Women', outfitType: 'Saree', loc: 'Chennai', img: 'silk-saree-premium', feat: ['Kanchipuram', 'Blouse Piece', 'Insured'], occ: ['Wedding', 'Reception'], tier: 'luxury' },
  { name: 'Pathani Suit Rental', cat: 'Men', outfitType: 'Kurta', loc: 'Lucknow', img: 'pathani-suit', feat: ['Cotton & Silk', 'Comfort Fit', 'Delivery'], occ: ['Mehendi', 'Sangeet'], tier: 'budget' },
  { name: 'Lehnga Choli Budget', cat: 'Women', outfitType: 'Lehenga', loc: 'Ahmedabad', img: 'budget-lehenga', feat: ['Affordable', 'Multiple Options', 'Quick'], occ: ['Engagement', 'Sangeet'], tier: 'budget' },
  { name: 'Safari Suit Rental', cat: 'Men', outfitType: 'Suits', loc: 'Chandigarh', img: 'safari-suit', feat: ['Khaki & Blue', 'Party Wear', 'Alterations'], occ: ['Pre-Wedding Shoot'], tier: 'budget' },
  { name: 'Net Dupatta Collection', cat: 'Women', outfitType: 'Accessories', loc: 'Delhi', img: 'net-dupatta', feat: ['Embroidered', 'Light Weight', 'Festive'], occ: ['Haldi', 'Mehendi'], tier: 'budget' },
  { name: 'Designer Blazer Rental', cat: 'Men', outfitType: 'Suits', loc: 'Mumbai', img: 'designer-blazer', feat: ['Italian Cut', 'Premium', 'Same Day'], occ: ['Cocktail', 'Pre-Wedding Shoot'], tier: 'designer' },
  { name: 'Palazzo Set Rental', cat: 'Women', outfitType: 'Sharara', loc: 'Bangalore', img: 'palazzo-set', feat: ['Flowy', 'Indo-Western', 'Comfortable'], occ: ['Sangeet', 'Mehendi'], tier: 'trending' },
  { name: 'Achkan Rental Premium', cat: 'Men', outfitType: 'Sherwani', loc: 'Hyderabad', img: 'achkan-rental', feat: ['Royal Style', 'Brooch Included', 'Premium'], occ: ['Wedding', 'Reception'], tier: 'luxury' },
  { name: 'Cape Gown Rental', cat: 'Women', outfitType: 'Gown', loc: 'Mumbai', img: 'cape-gown', feat: ['Designer', 'Flowing Cape', 'Red Carpet'], occ: ['Reception', 'Cocktail'], tier: 'luxury' },
  { name: 'Ethnic Jacket Rental', cat: 'Men', outfitType: 'Indo-Western', loc: 'Delhi', img: 'ethnic-jacket', feat: ['Embroidered', 'Festive', 'Comfort'], occ: ['Haldi', 'Sangeet'], tier: 'trending' },
  { name: 'Mirror Work Lehenga', cat: 'Women', outfitType: 'Lehenga', loc: 'Jaipur', img: 'mirror-lehenga', feat: ['Rajasthani', 'Mirror Work', 'Colorful'], occ: ['Sangeet', 'Mehendi'], tier: 'trending' },
  { name: 'Velvet Sherwani Rental', cat: 'Men', outfitType: 'Sherwani', loc: 'Kolkata', img: 'velvet-sherwani', feat: ['Velvet Fabric', 'Royal', 'Dry Cleaned'], occ: ['Wedding'], tier: 'luxury' },
  { name: 'Organza Saree Rental', cat: 'Women', outfitType: 'Saree', loc: 'Pune', img: 'organza-saree', feat: ['Light Weight', 'Trendy', 'Delivery'], occ: ['Reception', 'Engagement'], tier: 'trending' },
  { name: 'Printed Kurta Rental', cat: 'Men', outfitType: 'Kurta', loc: 'Goa', img: 'printed-kurta', feat: ['Beach Party', 'Casual', 'Colorful'], occ: ['Pre-Wedding Shoot', 'Haldi'], tier: 'budget' },
  { name: 'Banarasi Lehenga Rent', cat: 'Women', outfitType: 'Lehenga', loc: 'Varanasi', img: 'banarasi-lehenga', feat: ['Authentic', 'Zari Work', 'Heavy'], occ: ['Wedding'], tier: 'luxury' },
  { name: 'Silk Kurta Premium', cat: 'Men', outfitType: 'Kurta', loc: 'Chennai', img: 'silk-kurta-rent', feat: ['Pure Silk', 'South Style', 'Premium'], occ: ['Wedding', 'Engagement'], tier: 'designer' },
  { name: 'Crop Top Lehenga', cat: 'Women', outfitType: 'Lehenga', loc: 'Mumbai', img: 'crop-top-lehenga', feat: ['Modern', 'Trendy', 'Party Wear'], occ: ['Sangeet', 'Cocktail'], tier: 'trending' },
  { name: 'Nehru Jacket Set', cat: 'Men', outfitType: 'Indo-Western', loc: 'Bangalore', img: 'nehru-jacket-rent', feat: ['Formal', 'Cotton Blend', 'Comfort'], occ: ['Engagement', 'Pre-Wedding Shoot'], tier: 'budget' },
  { name: 'Heavy Bridal Lehenga', cat: 'Women', outfitType: 'Lehenga', loc: 'Delhi', img: 'heavy-bridal', feat: ['20kg Weight', 'Zardozi', 'Royal'], occ: ['Wedding'], tier: 'luxury' },
  { name: 'Linen Suit Rental', cat: 'Men', outfitType: 'Suits', loc: 'Goa', img: 'linen-suit-rent', feat: ['Beach Wedding', 'Breathable', 'Light'], occ: ['Pre-Wedding Shoot'], tier: 'trending' },
  { name: 'Gharara Set Rental', cat: 'Women', outfitType: 'Sharara', loc: 'Lucknow', img: 'gharara-set', feat: ['Lucknowi', 'Chikan Work', 'Elegant'], occ: ['Mehendi', 'Haldi'], tier: 'designer' },
  { name: 'Double Breasted Suit', cat: 'Men', outfitType: 'Suits', loc: 'Mumbai', img: 'double-breasted', feat: ['Classic', 'Premium Wool', 'Tailored'], occ: ['Reception'], tier: 'luxury' },
  { name: 'Patola Saree Rental', cat: 'Women', outfitType: 'Saree', loc: 'Ahmedabad', img: 'patola-saree-rent', feat: ['Double Ikat', 'Authentic', 'Rare'], occ: ['Wedding', 'Engagement'], tier: 'luxury' },
  { name: 'Black Sherwani Rental', cat: 'Men', outfitType: 'Sherwani', loc: 'Hyderabad', img: 'black-sherwani', feat: ['Night Reception', 'Studded', 'Premium'], occ: ['Reception'], tier: 'designer' },
  { name: 'Designer Blouse Rental', cat: 'Women', outfitType: 'Accessories', loc: 'Chennai', img: 'designer-blouse', feat: ['Back Design', 'Custom Fit', 'Trendy'], occ: ['Wedding', 'Reception'], tier: 'designer' },
  { name: 'Waistcoat Set Rental', cat: 'Men', outfitType: 'Indo-Western', loc: 'Pune', img: 'waistcoat-set', feat: ['3 Piece Look', 'Formal', 'Classic'], occ: ['Reception', 'Engagement'], tier: 'designer' },
  { name: 'Kalamkari Saree Rent', cat: 'Women', outfitType: 'Saree', loc: 'Vijayawada', img: 'kalamkari-saree', feat: ['Hand Painted', 'Traditional', 'Art'], occ: ['Mehendi'], tier: 'trending' },
  { name: 'Wedding Turban Rental', cat: 'Men', outfitType: 'Accessories', loc: 'Jaipur', img: 'wedding-turban', feat: ['Safa', 'Multiple Colors', 'Ready Tied'], occ: ['Wedding'], tier: 'budget' },
  { name: 'Indo-Western Gown Rent', cat: 'Women', outfitType: 'Gown', loc: 'Bangalore', img: 'indo-western-gown', feat: ['Fusion', 'Reception', 'Modern'], occ: ['Reception', 'Cocktail'], tier: 'trending' },
  { name: 'Cream Sherwani Rental', cat: 'Men', outfitType: 'Sherwani', loc: 'Delhi', img: 'cream-sherwani', feat: ['Day Wedding', 'Light', 'Elegant'], occ: ['Wedding'], tier: 'designer' },
  { name: 'Net Saree Rental', cat: 'Women', outfitType: 'Saree', loc: 'Mumbai', img: 'net-saree', feat: ['Party Wear', 'Embroidered', 'Light'], occ: ['Sangeet', 'Cocktail'], tier: 'budget' },
  { name: 'Mojari Rental Set', cat: 'Men', outfitType: 'Accessories', loc: 'Jaipur', img: 'mojari-rental', feat: ['Traditional', 'Matching', 'Comfortable'], occ: ['Wedding'], tier: 'budget' },
  { name: 'Bridal Lehenga Royal', cat: 'Women', outfitType: 'Lehenga', loc: 'Delhi', img: 'royal-bridal', feat: ['Sabyasachi Style', 'Premium', 'Insurance'], occ: ['Wedding'], tier: 'luxury' },
  { name: 'Complete Groom Package', cat: 'Men', outfitType: 'Sherwani', loc: 'All Cities', img: 'groom-package', feat: ['Full Set', 'Shoes + Turban', 'One Stop'], occ: ['Wedding'], tier: 'luxury' },
  { name: 'Anarkali Reception Set', cat: 'Women', outfitType: 'Anarkali', loc: 'Hyderabad', img: 'anarkali-rental', feat: ['Floor Length', 'Net Dupatta', 'Free Alteration'], occ: ['Reception'], tier: 'designer' },
];

export const rentals = rentalData.map((r, i) => {
  const basePrice = r.tier === 'luxury' ? 8000 + Math.floor(Math.random() * 17000) :
    r.tier === 'designer' ? 4000 + Math.floor(Math.random() * 8000) :
    r.tier === 'trending' ? 2500 + Math.floor(Math.random() * 5000) :
    999 + Math.floor(Math.random() * 3000);
  return {
    id: `r${i + 1}`,
    name: r.name,
    category: r.cat,
    outfitType: r.outfitType,
    brand: r.cat === 'Men' ? menBrands[i % menBrands.length] : womenBrands[i % womenBrands.length],
    price: basePrice,
    securityDeposit: Math.round(basePrice * 0.5),
    rentalDuration: durations[i % durations.length],
    availableSizes: r.outfitType === 'Accessories' ? ['Free Size'] : sizes.slice(Math.floor(Math.random() * 2), 4 + Math.floor(Math.random() * 2)),
    deliveryAvailable: Math.random() > 0.2,
    pickupAvailable: true,
    dryCleaningIncluded: Math.random() > 0.4,
    occasions: r.occ || [occasions[i % occasions.length]],
    tier: r.tier || 'budget',
    rating: +(4.1 + Math.random() * 0.8).toFixed(1),
    reviews: 60 + Math.floor(Math.random() * 450),
    location: r.loc,
    image: sImg(r.img, i),
    features: r.feat,
    description: `${r.name} — quality ${r.cat.toLowerCase()}'s clothing rental in ${r.loc} for your wedding events.`,
    badge: ['trending', null, null, 'new', null, 'sale', null, 'trending', null, 'new'][i % 10],
  };
});

export const rentalCategories = ['All', 'Men', 'Women'];
export const rentalOutfitTypes = ['All', 'Sherwani', 'Indo-Western', 'Suits', 'Kurta', 'Dhoti', 'Lehenga', 'Saree', 'Gown', 'Anarkali', 'Sharara', 'Accessories'];
export const rentalOccasions = ['All', ...occasions];
export const rentalDurations = [{ label: 'All', value: 'All' }, { label: '1 Day', value: 1 }, { label: '2 Days', value: 2 }, { label: '3 Days', value: 3 }, { label: '5 Days', value: 5 }, { label: '7 Days', value: 7 }];
export const rentalSizes = ['All', ...sizes, 'Free Size'];
export const rentalPriceRanges = [
  { label: 'All', min: 0, max: Infinity },
  { label: 'Under ₹2,000', min: 0, max: 2000 },
  { label: '₹2,000 – ₹5,000', min: 2000, max: 5000 },
  { label: '₹5,000 – ₹10,000', min: 5000, max: 10000 },
  { label: '₹10,000 – ₹25,000', min: 10000, max: 25000 },
  { label: '₹25,000+', min: 25000, max: Infinity },
];
export const rentalQuickTabs = ['All', 'Trending', 'Designer', 'Luxury', 'Budget', 'New Arrivals', 'Most Rented'];