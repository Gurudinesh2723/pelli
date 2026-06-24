// Women's product images — curated Unsplash CDN photos per category
function wImg(category, index) {
  const ids = {
    Lehenga: ['1583391733956-6c78276477e2','1594463750939-ebb28c3f7f75','1617019114583-affb34d1b3cd','1595777457583-95e059d581b8','1610173826608-e2eade33df2b','1602025882379-2d2c1f0c7a5f','1585036156261-1e2ac94dfe69','1594938298603-c8148c4dae35','1609959142180-58f8e3a075c4','1585779034823-7e9ac8faec70'],
    Saree: ['1594463750939-ebb28c3f7f75','1583391733956-6c78276477e2','1617019114583-affb34d1b3cd','1595777457583-95e059d581b8','1610173826608-e2eade33df2b','1602025882379-2d2c1f0c7a5f','1585036156261-1e2ac94dfe69','1594938298603-c8148c4dae35','1609959142180-58f8e3a075c4','1585779034823-7e9ac8faec70'],
    Gown: ['1595777457583-95e059d581b8','1617019114583-affb34d1b3cd','1594463750939-ebb28c3f7f75','1583391733956-6c78276477e2','1610173826608-e2eade33df2b','1602025882379-2d2c1f0c7a5f','1585036156261-1e2ac94dfe69','1594938298603-c8148c4dae35','1609959142180-58f8e3a075c4','1585779034823-7e9ac8faec70'],
    Anarkali: ['1617019114583-affb34d1b3cd','1594463750939-ebb28c3f7f75','1583391733956-6c78276477e2','1595777457583-95e059d581b8','1610173826608-e2eade33df2b','1602025882379-2d2c1f0c7a5f','1585036156261-1e2ac94dfe69','1594938298603-c8148c4dae35','1609959142180-58f8e3a075c4','1585779034823-7e9ac8faec70'],
    Sharara: ['1610173826608-e2eade33df2b','1594463750939-ebb28c3f7f75','1583391733956-6c78276477e2','1617019114583-affb34d1b3cd','1595777457583-95e059d581b8','1602025882379-2d2c1f0c7a5f','1585036156261-1e2ac94dfe69','1594938298603-c8148c4dae35','1609959142180-58f8e3a075c4','1585779034823-7e9ac8faec70'],
    Accessories: ['1515562141589-67f0d8d49b4b','1573408301185-9146fe634ad0','1611085583191-a3b181a88401','1602173574767-37ac01994b2a','1605100804763-247f67b3557e','1535632066927-ab7c9ab60908','1601121141461-9d6647bca1ed','1603561591411-07134e71a2a9','1610694955371-d4a3e0ce4b52','1588444837495-c6cfeb53f32d'],
  };
  const pool = ids[category] || ids.Lehenga;
  const photoId = pool[index % pool.length];
  return `https://images.unsplash.com/photo-${photoId}?w=400&h=600&fit=crop&auto=format&q=80`;
}

const brands = {
  Lehenga: [
    'Sabyasachi', 'Manish Malhotra', 'Tarun Tahiliani', 'Anita Dongre', 'Falguni Shane Peacock',
    'Abu Jani Sandeep Khosla', 'Ritu Kumar', 'Varun Bahl', 'Rahul Mishra', 'Jayanti Reddy',
    'Ridhi Mehra', 'Seema Gujral', 'Aisha Rao', 'Mahima Mahajan', 'Torani', 'Papa Don\'t Preach',
    'Dolly J', 'Kalighata', 'Chamee & Palak', 'Nupur Kanoi', 'Vvani by Vani Vats',
    'Rimple & Harpreet', 'Shyamal & Bhumika', 'Gopi Vaid', 'Devnaagri', 'House of Masaba',
    'Kalki Fashion', 'Samyakk', 'Frontier Raas', 'Aza Fashions', "Pernia's Pop-Up Shop", 'Mohey',
    'Koskii', 'Indya', 'Libas', 'Biba', 'W', 'Aurelia', 'Jaipur Kurti', 'Rangriti', 'Fabindia',
    'Soch', 'Meena Bazaar', 'Chhabra 555', 'Rajwadi', 'Lashkaraa', 'Aachho',
    'Label Shaurya Sanadhya', 'Pooja Peshoria', 'Paulmi & Harsh',
  ],
  Saree: [
    'Sabyasachi', 'Ritu Kumar', 'Raw Mango', 'Torani', 'Anita Dongre', 'Manish Malhotra',
    'Tarun Tahiliani', 'House of Masaba', 'Gaurang Shah', 'Ekaya Banaras', 'Tilfi', 'Nalli',
    'Pothys', 'RMKV', 'Kalamandir', 'Kankatala', 'Tulsi Silks', 'Chennai Silks', 'Koskii',
    'Kalki', 'Samyakk', 'Soch', 'Biba', 'W', 'Libas', 'Aurelia', 'Fabindia', 'Indya',
    'Meena Bazaar', 'Chhabra 555', 'Frontier Raas', 'Aza', "Pernia's", 'Mohi', 'Rajwadi',
    'Taneira', 'Suta', 'WeaverStory', 'Shobitam', 'Sacred Weaves', 'Mimamsaa', 'Vaayu',
    'Devnaagri', 'Vvani', 'Mahima Mahajan', 'Ridhi Mehra', 'Seema Gujral', 'Jayanti Reddy',
    'Rahul Mishra', 'Dolly J',
  ],
  Gown: [
    'Manish Malhotra', 'Falguni Shane Peacock', 'Tarun Tahiliani', 'Gaurav Gupta', 'Amit Aggarwal',
    'Dolly J', 'Seema Gujral', 'Ridhi Mehra', 'Mahima Mahajan', 'Aisha Rao', 'Chamee & Palak',
    'Papa Don\'t Preach', 'Rahul Mishra', 'Varun Bahl', 'Shyamal & Bhumika', 'Vvani', 'Nupur Kanoi',
    'Tamaraa', 'Label Nitika', 'Aroka', 'Suruchi Parakh', 'Nirmooha', 'Esha Koul', 'Priyal Prakash',
    'Paulmi & Harsh', 'Kalki', 'Samyakk', 'Koskii', 'Frontier Raas', 'Aza', "Pernia's", 'Mohey',
    'Indya', 'Libas', 'Biba', 'W', 'Aurelia', 'Soch', 'Fabindia', 'Meena Bazaar', 'Chhabra 555',
    'Rajwadi', 'House of Masaba', 'Devnaagri', 'Torani', 'Anita Dongre', 'Ritu Kumar', 'Sabyasachi',
    'Raw Mango', 'Jayanti Reddy',
  ],
  Anarkali: [
    'Biba', 'W', 'Aurelia', 'Libas', 'Indya', 'Soch', 'Fabindia', 'Jaipur Kurti', 'Rangriti',
    'Meena Bazaar', 'Chhabra 555', 'Mohey', 'Koskii', 'Kalki', 'Samyakk', 'Frontier Raas', 'Aza',
    "Pernia's", 'Ritu Kumar', 'Anita Dongre', 'House of Masaba', 'Torani', 'Devnaagri',
    'Mahima Mahajan', 'Ridhi Mehra', 'Seema Gujral', 'Aisha Rao', 'Vvani', 'Gopi Vaid',
    'Chamee & Palak', 'Papa Don\'t Preach', 'Nupur Kanoi', 'Rahul Mishra', 'Shyamal & Bhumika',
    'Dolly J', 'Varun Bahl', 'Tarun Tahiliani', 'Manish Malhotra', 'Sabyasachi', 'Raw Mango',
    'Esha Koul', 'Nirmooha', 'Suruchi Parakh', 'Aroka', 'Label Nitika', 'Paulmi & Harsh',
    'Priyal Prakash', 'Tamaraa', 'Jayanti Reddy', 'Kalighata',
  ],
  Sharara: [
    'Biba', 'Libas', 'Indya', 'Aurelia', 'W', 'Soch', 'Fabindia', 'Mohey', 'Koskii', 'Kalki',
    'Samyakk', 'Frontier Raas', 'Chhabra 555', 'Meena Bazaar', 'Rajwadi', 'Anita Dongre', 'Torani',
    'Devnaagri', 'House of Masaba', 'Ritu Kumar', 'Ridhi Mehra', 'Seema Gujral', 'Mahima Mahajan',
    'Aisha Rao', 'Vvani', 'Gopi Vaid', 'Chamee & Palak', 'Papa Don\'t Preach', 'Nupur Kanoi',
    'Rahul Mishra', 'Dolly J', 'Shyamal & Bhumika', 'Varun Bahl', 'Tarun Tahiliani',
    'Manish Malhotra', 'Sabyasachi', 'Raw Mango', 'Jayanti Reddy', 'Kalighata', 'Esha Koul',
    'Nirmooha', 'Aroka', 'Label Nitika', 'Suruchi Parakh', 'Paulmi & Harsh', 'Priyal Prakash',
    'Tamaraa', 'Pooja Peshoria', 'Label Shaurya Sanadhya', 'Lashkaraa',
  ],
  Accessories: [
    'Tanishq', 'Kalyan Jewellers', 'Malabar Gold', 'Joyalukkas', 'PNG Jewellers', 'TBZ',
    'Senco Gold', 'CaratLane', 'Bluestone', 'Hazoorilal', 'Amrapali', 'Tribe Amrapali', 'Zariin',
    'Voylla', "Kushal's", 'Giva', 'Outhouse', 'The Jewel Gallery', 'Azotiique', 'Minerali',
    'Curio Cottage', 'Pipa Bella', 'Rubans', 'Accessorize', 'Zara Accessories', 'H&M Accessories',
    'Aldo Accessories', 'Charles & Keith', 'Titan', 'Fossil', 'Michael Kors', 'Daniel Wellington',
    'Casio', 'Seiko', 'Citizen', 'Tissot', 'Da Milano', 'Hidesign', 'Lavie', 'Caprese', 'Baggit',
    'Coach', 'Kate Spade', 'Guess', 'Aldo', 'Fizzy Goblet', 'Needledust', 'Steve Madden', 'Metro',
    'Mochi', 'Bata',
  ],
};


const colors = ['Red', 'Pink', 'Green', 'Maroon', 'Gold', 'Wine', 'Ivory', 'Coral', 'Turquoise', 'Midnight Blue', 'Blush', 'Silver', 'Emerald', 'Dusty Rose', 'Navy', 'Lavender', 'Peach', 'Rust', 'Teal', 'Plum', 'Sage', 'Cream', 'Copper', 'Rose Gold', 'Champagne', 'Burnt Orange', 'Forest', 'Honey', 'Amber', 'Pearl', 'Pewter', 'Nude', 'Moss', 'Sand', 'Ash', 'Crimson', 'Slate', 'Indigo', 'Taupe', 'Cognac', 'Mustard', 'Chocolate', 'Bronze', 'Titanium', 'Onyx', 'Lilac', 'Orchid', 'Magenta', 'Aqua', 'Lemon'];

const badges = [null, null, null, 'trending', 'new', 'sale', null, null, 'trending', 'new', null, 'sale', null, null, null, 'new', 'trending', null, null, 'sale'];

const lehengas = [
  'Royal Red Bridal Lehenga', 'Blush Pink Lehenga Set', 'Emerald Green Velvet Lehenga', 'Maroon Silk Bridal Lehenga', 'Gold Tissue Lehenga',
  'Wine Velvet Lehenga', 'Ivory Reception Lehenga', 'Coral Hand-Embroidered Lehenga', 'Turquoise Silk Lehenga', 'Midnight Blue Lehenga',
  'Pastel Mint Lehenga Set', 'Silver Sequin Lehenga', 'Deep Emerald Lehenga', 'Dusty Rose Bridal Lehenga', 'Navy Silk Lehenga Set',
  'Lavender Organza Lehenga', 'Peach Net Lehenga', 'Rust Banarasi Lehenga', 'Teal Velvet Lehenga', 'Plum Silk Lehenga',
  'Sage Green Lehenga Set', 'Cream Tissue Lehenga', 'Copper Zari Lehenga', 'Rose Gold Sequin Lehenga', 'Champagne Bridal Lehenga',
  'Burnt Orange Lehenga', 'Forest Green Lehenga Set', 'Honey Gold Lehenga', 'Amber Silk Lehenga', 'Pearl White Lehenga',
  'Pewter Grey Lehenga Set', 'Nude Beige Lehenga', 'Moss Green Lehenga', 'Sand Tissue Lehenga', 'Ash Grey Silk Lehenga',
  'Crimson Red Lehenga Set', 'Slate Blue Lehenga', 'Indigo Banarasi Lehenga', 'Taupe Silk Lehenga', 'Cognac Brown Lehenga',
  'Mustard Brocade Lehenga', 'Chocolate Velvet Lehenga', 'Bronze Thread Lehenga', 'Titanium Grey Lehenga Set', 'Onyx Black Lehenga',
  'Lilac Organza Lehenga', 'Orchid Purple Lehenga', 'Magenta Silk Lehenga', 'Aqua Blue Lehenga Set', 'Lemon Yellow Lehenga',
];

const sarees = [
  'Banarasi Silk Saree', 'Kanchipuram Pattu Saree', 'Chiffon Designer Saree', 'Organza Embroidered Saree', 'Tussar Silk Saree',
  'Paithani Silk Saree', 'Chanderi Cotton Saree', 'Bandhani Georgette Saree', 'Mysore Crepe Silk Saree', 'Sambalpuri Silk Saree',
  'Pochampally Ikat Saree', 'Patola Silk Saree', 'Gadwal Silk Saree', 'Tant Cotton Saree', 'Bomkai Silk Saree',
  'Maheshwari Silk Saree', 'Jamdani Cotton Saree', 'Kasavu Kerala Saree', 'Baluchari Silk Saree', 'Kota Doria Saree',
  'Muga Silk Saree', 'Bhagalpuri Silk Saree', 'Ilkal Silk Saree', 'Nauvari Silk Saree', 'Tanchoi Banarasi Saree',
  'Uppada Silk Saree', 'Venkatagiri Cotton Saree', 'Mangalagiri Saree', 'Coimbatore Silk Saree', 'Dharmavaram Silk Saree',
  'Murshidabad Silk Saree', 'Rajkot Patola Saree', 'Manipuri Silk Saree', 'Moirang Phee Saree', 'Salem Silk Saree',
  'Arni Silk Saree', 'Kumbakonam Silk Saree', 'Surat Georgette Saree', 'Lucknow Chikankari Saree', 'Kolkata Taant Saree',
  'Mysore Pure Silk Saree', 'Dhaka Muslin Saree', 'Assam Muga Saree', 'Bandhej Silk Saree', 'Temple Border Saree',
  'Zari Woven Silk Saree', 'Mirror Work Saree', 'Stone Work Saree', 'Sequin Designer Saree', 'Hand Painted Saree',
];

const gowns = [
  'Champagne Reception Gown', 'Midnight Blue Ball Gown', 'Ivory Mermaid Gown', 'Rose Gold Cocktail Gown', 'Wine Red Floor-Length Gown',
  'Emerald Velvet Gown', 'Blush Tulle Ball Gown', 'Silver Sequin Gown', 'Dusty Rose Cape Gown', 'Black Velvet Evening Gown',
  'Lavender A-Line Gown', 'Coral Chiffon Gown', 'Gold Sequin Column Gown', 'Teal Satin Gown', 'Plum Velvet Gown',
  'Sage Green Tulle Gown', 'Cream Lace Gown', 'Copper Metallic Gown', 'Turquoise Organza Gown', 'Crimson Ball Gown',
  'Pearl White Gown', 'Rust Silk Gown', 'Navy Structured Gown', 'Peach Floral Gown', 'Burgundy Train Gown',
  'Honey Gold Gown', 'Amber Satin Column Gown', 'Forest Green Gown', 'Slate Blue A-Line Gown', 'Sand Beige Gown',
  'Ash Grey Tulle Gown', 'Indigo Silk Gown', 'Taupe Lace Gown', 'Cognac Brown Gown', 'Mustard Chiffon Gown',
  'Chocolate Velvet Gown', 'Bronze Metallic Gown', 'Titanium Grey Gown', 'Onyx Black Column Gown', 'Lilac Organza Gown',
  'Orchid Purple Ball Gown', 'Magenta Silk Gown', 'Aqua Blue Tulle Gown', 'Lemon Yellow Gown', 'Pewter Grey Gown',
  'Nude Beige Gown', 'Moss Green Gown', 'Blush Pink Train Gown', 'Coral Red Gown', 'Ivory Silk Ball Gown',
];

const anarkalis = [
  'Blush Pink Anarkali Suit', 'Teal Silk Anarkali', 'Yellow Georgette Anarkali', 'Coral Net Anarkali Set', 'Magenta Silk Anarkali',
  'Powder Blue Anarkali', 'Rust Orange Anarkali', 'Olive Green Anarkali Set', 'Lilac Georgette Anarkali', 'Plum Velvet Anarkali',
  'Red Silk Anarkali Suit', 'Navy Floor-Length Anarkali', 'Ivory Chiffon Anarkali', 'Emerald Velvet Anarkali', 'Gold Thread Anarkali',
  'Wine Silk Anarkali Set', 'Lavender Net Anarkali', 'Peach Organza Anarkali', 'Maroon Georgette Anarkali', 'Sage Green Anarkali',
  'Cream Silk Anarkali Set', 'Copper Zari Anarkali', 'Turquoise Chiffon Anarkali', 'Crimson Velvet Anarkali', 'Pearl White Anarkali',
  'Honey Gold Anarkali Set', 'Amber Silk Anarkali', 'Forest Green Anarkali', 'Slate Blue Anarkali Set', 'Sand Beige Anarkali',
  'Ash Grey Anarkali', 'Indigo Silk Anarkali Set', 'Taupe Georgette Anarkali', 'Cognac Brown Anarkali', 'Mustard Silk Anarkali',
  'Chocolate Net Anarkali', 'Bronze Thread Anarkali Set', 'Titanium Grey Anarkali', 'Onyx Black Anarkali', 'Rose Gold Anarkali',
  'Champagne Silk Anarkali Set', 'Burnt Orange Anarkali', 'Moss Green Anarkali', 'Pewter Blue Anarkali Set', 'Nude Beige Anarkali',
  'Coral Pink Anarkali Set', 'Dusty Rose Anarkali', 'Aqua Blue Anarkali', 'Lemon Georgette Anarkali', 'Orchid Purple Anarkali',
];

const shararas = [
  'Mint Green Sharara Set', 'Peach Silk Sharara', 'Lavender Sharara Set', 'Maroon Velvet Sharara', 'Ivory Silk Sharara Set',
  'Coral Georgette Sharara', 'Navy Blue Sharara Set', 'Rose Pink Sharara Set', 'Teal Banarasi Sharara', 'Lemon Yellow Sharara',
  'Red Silk Sharara Set', 'Emerald Green Sharara', 'Gold Thread Sharara Set', 'Wine Velvet Sharara', 'Blush Pink Sharara',
  'Turquoise Silk Sharara Set', 'Plum Georgette Sharara', 'Sage Green Sharara', 'Cream Silk Sharara Set', 'Copper Zari Sharara',
  'Crimson Net Sharara Set', 'Pearl White Sharara', 'Honey Gold Sharara Set', 'Amber Silk Sharara', 'Forest Green Sharara',
  'Slate Blue Sharara Set', 'Sand Beige Sharara', 'Ash Grey Sharara Set', 'Indigo Silk Sharara', 'Taupe Georgette Sharara',
  'Cognac Brown Sharara Set', 'Mustard Silk Sharara', 'Chocolate Velvet Sharara', 'Bronze Thread Sharara Set', 'Titanium Grey Sharara',
  'Onyx Black Sharara Set', 'Lilac Organza Sharara', 'Orchid Purple Sharara Set', 'Magenta Silk Sharara', 'Aqua Blue Sharara',
  'Rose Gold Sharara Set', 'Champagne Silk Sharara', 'Burnt Orange Sharara Set', 'Moss Green Sharara', 'Pewter Blue Sharara Set',
  'Nude Beige Sharara', 'Dusty Rose Sharara Set', 'Coral Net Sharara', 'Rust Orange Sharara Set', 'Olive Green Sharara',
];

const womenAccessories = [
  'Kundan Bridal Set', 'Embellished Bridal Clutch', 'Crystal Heel Sandals', 'Polki Diamond Choker', 'Silk Thread Bangles Set',
  'Bridal Anklet Set', 'Embroidered Dupatta', 'Pearl Maang Tikka', 'Bridal Jhumka Earrings', 'Zardozi Potli Bag',
  'Gold Temple Necklace', 'Diamond Nose Ring', 'Bridal Kamarbandh', 'Meenakari Bangles', 'Pearl Hathphool',
  'Crystal Hair Pins Set', 'Gold Nath Set', 'Ruby Choker Necklace', 'Silver Payal Set', 'Bridal Chura Set',
  'Kundan Earrings', 'Pearl Matha Patti', 'Gold Armlet Bajuband', 'Diamond Pendant Set', 'Silk Scarf Stole',
  'Crystal Clutch Bag', 'Gold Waist Chain', 'Pearl Earring Set', 'Silver Toe Ring Set', 'Bridal Hair Vine',
  'Gemstone Necklace', 'Gold Finger Ring Set', 'Crystal Bridal Tiara', 'Pearl Bracelet', 'Silk Embroidered Bag',
  'Emerald Drop Earrings', 'Gold Chain Necklace', 'Crystal Anklet Set', 'Pearl Hair Comb', 'Bridal Brooch Set',
  'Sapphire Choker', 'Gold Mangalsutra', 'Crystal Ring Set', 'Pearl Nose Pin', 'Silk Thread Necklace',
  'Ruby Drop Earrings', 'Gold Bangle Set', 'Crystal Hair Band', 'Pearl Charm Bracelet', 'Bridal Jewellery Box',
];

function generateCategory(names, category, startId, brandList) {
  return names.map((name, i) => ({
    id: `w${startId + i}`,
    name,
    brand: brandList[i % brandList.length],
    category,
    price: Math.round((2500 + Math.random() * 50000) / 100) * 100 - 1,
    originalPrice: Math.round((5000 + Math.random() * 65000) / 100) * 100 - 1,
    discount: 20 + Math.floor(Math.random() * 15),
    rating: +(4 + Math.random() * 0.9).toFixed(1),
    reviews: 80 + Math.floor(Math.random() * 550),
    image: wImg(category, i),
    color: colors[i % colors.length],
    sizes: category === 'Saree' ? ['Free Size'] : category === 'Accessories' ? ['One Size'] : ['S','M','L','XL'],
    badge: badges[i % badges.length],
    description: `Beautiful ${name.toLowerCase()} for the modern Indian bride. Perfect for weddings and celebrations.`,
  }));
}

export const womenProducts = [
  ...generateCategory(lehengas, 'Lehenga', 1, brands.Lehenga),
  ...generateCategory(sarees, 'Saree', 100, brands.Saree),
  ...generateCategory(gowns, 'Gown', 200, brands.Gown),
  ...generateCategory(anarkalis, 'Anarkali', 300, brands.Anarkali),
  ...generateCategory(shararas, 'Sharara', 400, brands.Sharara),
  ...generateCategory(womenAccessories, 'Accessories', 500, brands.Accessories),
];

export const womenCategories = ['All', 'Lehenga', 'Saree', 'Gown', 'Anarkali', 'Sharara', 'Accessories'];
