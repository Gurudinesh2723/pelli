// Men's product images — curated Unsplash CDN photos per category
function mImg(category, index) {
  const ids = {
    Sherwani: ['1507679799987-c73779587ccf','1593030761757-71fae45fa0e7','1594938298603-c8148c4dae35','1598618353942-40e60e5ce3a1','1585036156261-1e2ac94dfe69','1602025882379-2d2c1f0c7a5f','1609959142180-58f8e3a075c4','1585779034823-7e9ac8faec70','1611042553365-9b101441c135','1583391733956-6c78276477e2'],
    'Indo-Western': ['1593030761757-71fae45fa0e7','1507679799987-c73779587ccf','1594938298603-c8148c4dae35','1598618353942-40e60e5ce3a1','1585036156261-1e2ac94dfe69','1602025882379-2d2c1f0c7a5f','1609959142180-58f8e3a075c4','1585779034823-7e9ac8faec70','1611042553365-9b101441c135','1583391733956-6c78276477e2'],
    Suits: ['1507679799987-c73779587ccf','1593030761757-71fae45fa0e7','1594938298603-c8148c4dae35','1598618353942-40e60e5ce3a1','1585036156261-1e2ac94dfe69','1602025882379-2d2c1f0c7a5f','1609959142180-58f8e3a075c4','1585779034823-7e9ac8faec70','1611042553365-9b101441c135','1583391733956-6c78276477e2'],
    Kurta: ['1598618353942-40e60e5ce3a1','1594938298603-c8148c4dae35','1585036156261-1e2ac94dfe69','1602025882379-2d2c1f0c7a5f','1609959142180-58f8e3a075c4','1585779034823-7e9ac8faec70','1611042553365-9b101441c135','1583391733956-6c78276477e2','1507679799987-c73779587ccf','1593030761757-71fae45fa0e7'],
    Dhoti: ['1594938298603-c8148c4dae35','1598618353942-40e60e5ce3a1','1585036156261-1e2ac94dfe69','1602025882379-2d2c1f0c7a5f','1609959142180-58f8e3a075c4','1585779034823-7e9ac8faec70','1611042553365-9b101441c135','1583391733956-6c78276477e2','1507679799987-c73779587ccf','1593030761757-71fae45fa0e7'],
    Footwear: ['1542291026-7eec264c27ff','1460353581641-37baddab0fa2','1449505278894-297fdb3ed98','1543163521-1bf539c55dd2','1606107557195-0e29a4b5b4aa','1595950653106-6c9ebd614d3a','1582897085656-c636d006a246','1491553895911-0055eca6402d','1560343090-f0409e92791a','1605733513597-27afb8acb0e1'],
    Accessories: ['1523170335258-f5ed11844a49','1614164185128-e4b5b56a8bca','1590548784585-643d2b9f2925','1612817159949-195b6eb9e31a','1533139502658-0198f920d8e8','1509941943733-f1aee4f43adb','1585123388867-3bfe6dd4bdbf','1594534475808-2f67e1f3aff5','1604609267698-2b1102862cd5','1571945153237-4929e783af4a'],
    Styling: ['1503951914875-ac93773e9ea6','1556228578-8c89e6adf883','1540555700478-4be289fbec6f','1585751119414-ef2636f8aede','1512361436605-a484bdb34b5f','1516975080664-ed2fc6a32937','1559599101-f09722fb4948','1540555700478-4be289fbec6f','1522335789203-aabd1fc54bc9','1560066984-138dadb4c035'],
  };
  const pool = ids[category] || ids.Sherwani;
  const photoId = pool[index % pool.length];
  return `https://images.unsplash.com/photo-${photoId}?w=400&h=600&fit=crop&auto=format&q=80`;
}


const brands = {
  Sherwani: [
    'Manyavar', 'Tasva', 'Twamev', 'Sabyasachi', 'Manish Malhotra', 'Tarun Tahiliani', 'Kunal Rawal', 'Raghavendra Rathore',
    'Shantnu & Nikhil', 'Rohit Bal', 'Anita Dongre Men', 'JJ Valaya', 'Varun Bahl', 'Falguni Shane Peacock',
    'Abu Jani Sandeep Khosla', 'Ashish N Soni', 'Gaurav Gupta', 'Torani', 'Tisa Studio', 'SVA Couture',
    'Siddartha Tytler', 'Amaare', 'Arjan Dugal', 'Philocaly', 'Samyakk', 'Kalki Men', 'Kisah',
    'House of Pataudi', 'Sojanya', 'Vastramay', 'DEYANN', 'SG LEMAN', 'Hangup', 'Rajwadi', 'Fabindia',
    'True Blue', 'Taavi', 'Jompers', 'Indo Era Men', 'Readiprint Fashions', 'Panchhi', 'Dulha Ghar',
    'Chhabra 555', 'Frontier Raas', 'Aza Men', "Pernia's Men", 'Diwas by Manyavar', 'Ethnix by Raymond',
    'Rar Studio', 'Divyam Mehta',
  ],
  'Indo-Western': [
    'Tasva', 'Manyavar', 'Twamev', 'Kunal Rawal', 'Shantnu & Nikhil', 'Sabyasachi', 'Tarun Tahiliani',
    'Manish Malhotra', 'Rohit Bal', 'Varun Bahl', 'JJ Valaya', 'Torani', 'Amaare', 'Arjan Dugal',
    'Philocaly', 'Siddartha Tytler', 'Tisa Studio', 'SVA Couture', 'Raghavendra Rathore', 'House of Pataudi',
    'Kisah', 'Kalki Men', 'Samyakk', 'Sojanya', 'Vastramay', 'DEYANN', 'SG LEMAN', 'Hangup', 'Rajwadi',
    'Fabindia', 'True Blue', 'Taavi', 'Jompers', 'Indo Era Men', 'Chatenya Mittal', 'Qbik Men',
    'Dhruv Vaish', 'Divyam Mehta', 'Aditya Sachdeva', 'Jatin Malik', 'Mahima Mahajan Men', 'Nero',
    'Vivek Karunakaran', 'Pranay Baidya', 'Amit Aggarwal Men', 'Rohit Gandhi Rahul Khanna',
    'Falguni Shane Peacock', 'Anita Dongre Men', 'Abu Jani Sandeep Khosla', 'Ethnix by Raymond',
  ],
  Suits: [
    'Raymond', 'Louis Philippe', 'Van Heusen', 'Allen Solly', 'Peter England', 'Blackberrys', 'Arrow',
    'Park Avenue', 'Zodiac', 'Rare Rabbit', 'Andamen', 'Marks & Spencer', 'Hugo Boss', 'Calvin Klein',
    'Tommy Hilfiger', 'Armani Exchange', 'Emporio Armani', 'Brooks Brothers', 'Ralph Lauren', 'Ted Baker',
    'Hackett London', 'Moss Bros', 'Burton Menswear', 'Kenneth Cole', 'Perry Ellis', 'Michael Kors', 'DKNY',
    'Nautica', 'Express', 'Mango Man', 'Massimo Dutti', 'Zara', 'H&M', 'Uniqlo', 'Celio',
    'Selected Homme', 'Jack & Jones', 'Only & Sons', 'Monte Carlo', 'Cantabil', 'Duke', 'Indian Terrain',
    'ColorPlus', 'U.S. Polo Assn.', 'Flying Machine', 'Louis Stitch', 'Snitch', 'The Bear House',
    'Beyours', 'Dennis Lingo',
  ],
  Kurta: [
    'Manyavar', 'Tasva', 'House of Pataudi', 'Fabindia', 'Sojanya', 'Vastramay', 'DEYANN', 'SG LEMAN',
    'Hangup', 'Rajwadi', 'Jompers', 'Taavi', 'True Blue', 'Indo Era Men', 'Libas Men', 'Aurelia Men',
    'W for Men', 'Melange Men', 'Readiprint Fashions', 'Panchhi', 'Ethnix by Raymond', 'Kisah', 'Kalki Men',
    'Samyakk', 'Chhabra 555', 'Twamev', 'Diwas by Manyavar', 'FabIndia Heritage', 'Anouk Men', 'See Designs',
    'Yufta Men', 'The Ethnic Co', "Rianta's", 'Rangrez', 'Miraan', 'Mohenjo', 'Torani', 'Anita Dongre Men',
    'Sabyasachi', 'Manish Malhotra', 'Tarun Tahiliani', 'Kunal Rawal', 'Rohit Bal', 'Varun Bahl', 'JJ Valaya',
    'Amaare', 'Arjan Dugal', 'Philocaly', 'Tisa Studio', 'SVA Couture',
  ],
  Dhoti: [
    'Mohanlal Sons', 'FabIndia', 'Manyavar', 'Ramraj Cotton', 'Pothys', 'Chennai Silks', 'Nalli Silks',
    'Kanchipuram House', 'Sojanya', 'Vastramay', 'Samyakk', 'Readiprint Fashions', 'Ethnix by Raymond',
    'Tasva', 'House of Pataudi', 'Rajwadi', 'Jompers', 'Indo Era Men', 'DEYANN', 'SG LEMAN',
    'True Blue', 'Taavi', 'Kalki Men', 'Kisah', 'Hangup',
  ],
  Footwear: [
    'Metro', 'Mochi', 'Bata', 'Clarks', 'Hush Puppies', 'Red Chief', 'Woodland', 'Ruosh',
    'Alberto Torresi', 'Louis Stitch', 'Fizzy Goblet Men', 'Needledust Men', 'Carlton London', 'Da Milano',
    'Hidesign', 'Red Tape', 'Lee Cooper', 'Skechers', 'Nike', 'Adidas', 'Puma', 'Reebok', 'Converse',
    'New Balance', 'Aldo', 'Steve Madden', 'Cole Haan', 'Johnston & Murphy', 'Florsheim', 'Allen Edmonds',
    "Church's", 'Loake', 'Barker', 'Crockett & Jones', 'Magnanni', 'Santoni', 'Ferragamo', 'Gucci',
    'Prada', 'Louis Vuitton', 'Christian Louboutin', 'Jimmy Choo', "Tod's", 'Geox', 'Ecco', 'Rockport',
    'Birkenstock', "Khadim's", 'Paragon', 'Walkaroo',
  ],
  Accessories: [
    'Titan', 'Fossil', 'Casio', 'Seiko', 'Citizen', 'Timex', 'Tissot', 'Daniel Wellington',
    'Emporio Armani', 'Police', 'The Bro Code', 'Cosa Nostraa', 'Ferosh', 'Turban King', 'The Tie Hub',
    'Louis Philippe Accessories', 'Van Heusen Accessories', 'Raymond Accessories', 'Zodiac Accessories',
    'Tommy Hilfiger Accessories', 'Calvin Klein Accessories', 'Hugo Boss Accessories', 'Mont Blanc',
    'Swarovski Men', 'Cartier', 'Rolex', 'Omega', 'Longines', 'Rado', 'Michael Kors Men', 'Guess',
    'Ted Baker', 'Kenneth Cole', 'Da Milano', 'Hidesign', 'Bellroy', 'WildHorn', 'Urban Forest',
    'Titan Wallets', 'Fastrack', 'Police Eyewear', 'Ray-Ban', 'Oakley', 'Vogue Eyewear', 'Carrera',
    'Persol', 'Maui Jim', 'Bvlgari', 'Gucci Accessories', 'Prada Accessories',
  ],
  Styling: [
    'The Man Company', 'Bombay Shaving Co', 'Beardo', 'Ustraa', 'Park Avenue', 'Denver', 'Wild Stone',
    'Fogg', 'Nivea Men', 'Garnier Men', 'Set Wet', 'Gatsby', 'Old Spice', 'Axe', 'Dove Men+Care',
    'L\'Oreal Men', 'Clinique For Men', 'Kiehl\'s', 'Jack Black', 'Brickell', 'Bulldog', 'Every Man Jack',
    'Manscaped', 'Dollar Shave Club', 'Harry\'s',
  ],
};


const colors = ['Maroon', 'Ivory', 'Peach', 'Blue', 'Off-White', 'Wine', 'Champagne', 'Emerald', 'Black', 'Rose Gold', 'Navy', 'Grey', 'Teal', 'Olive', 'Burgundy', 'Rust', 'Beige', 'Dusty Pink', 'Coral', 'Sage', 'Lavender', 'Charcoal', 'Cream', 'Gold', 'Copper', 'Silver', 'Plum', 'Turquoise', 'Mustard', 'Chocolate', 'Moss', 'Sand', 'Ash', 'Blush', 'Crimson', 'Slate', 'Forest', 'Honey', 'Amber', 'Pearl', 'Pewter', 'Nude', 'Burnt Orange', 'Steel', 'Indigo', 'Taupe', 'Cognac', 'Midnight', 'Onyx', 'Titanium'];

const badges = [null, null, null, 'trending', 'new', 'sale', null, null, 'trending', 'new', null, 'sale', null, null, null, 'new', 'trending', null, null, 'sale'];

const sherwanis = [
  'Royal Maroon Sherwani', 'Ivory Gold Sherwani Set', 'Peach Pink Sherwani', 'Midnight Blue Sherwani', 'Off-White Silk Sherwani',
  'Wine Velvet Sherwani', 'Champagne Brocade Sherwani', 'Emerald Green Sherwani', 'Black Silk Sherwani', 'Rose Gold Sherwani',
  'Classic Cream Sherwani', 'Copper Zari Sherwani', 'Silver Thread Sherwani', 'Plum Velvet Sherwani', 'Turquoise Silk Sherwani',
  'Burnt Orange Sherwani', 'Forest Green Sherwani', 'Honey Gold Sherwani', 'Pearl White Sherwani', 'Crimson Embroidered Sherwani',
  'Sage Green Sherwani', 'Lavender Silk Sherwani', 'Ash Grey Sherwani', 'Blush Pink Sherwani', 'Slate Blue Sherwani',
  'Onyx Black Sherwani', 'Titanium Grey Sherwani', 'Cognac Brown Sherwani', 'Indigo Blue Sherwani', 'Taupe Silk Sherwani',
  'Amber Gold Sherwani', 'Steel Grey Sherwani', 'Nude Beige Sherwani', 'Coral Silk Sherwani', 'Moss Green Sherwani',
  'Sand Beige Sherwani', 'Dusty Rose Sherwani', 'Charcoal Silk Sherwani', 'Teal Velvet Sherwani', 'Burgundy Silk Sherwani',
  'Olive Green Sherwani', 'Midnight Velvet Sherwani', 'Rust Orange Sherwani', 'Pewter Grey Sherwani', 'Mustard Brocade Sherwani',
  'Chocolate Brown Sherwani', 'Navy Silk Sherwani', 'Ivory Jacquard Sherwani', 'Gold Thread Sherwani', 'Maroon Zardozi Sherwani',
];

const indoWesterns = [
  'Navy Blue Indo-Western', 'Velvet Bandhgala Suit', 'Grey Asymmetric Sherwani', 'Teal Jodhpuri Set', 'Olive Green Bandhgala',
  'Burgundy Nehru Jacket', 'Rust Brown Indo-Western', 'Beige Achkan Jacket', 'Midnight Velvet Achkan', 'Dusty Pink Bandhgala',
  'Black Mandarin Collar Set', 'Silver Grey Achkan', 'Wine Jodhpuri Blazer', 'Sage Green Nehru Set', 'Camel Brown Bandhgala',
  'Slate Blue Achkan', 'Copper Thread Jacket', 'Pearl White Bandhgala', 'Forest Green Achkan', 'Crimson Nehru Jacket',
  'Honey Gold Jacket Set', 'Lavender Nehru Jacket', 'Charcoal Jodhpuri Set', 'Blush Pink Achkan', 'Coral Indo-Western',
  'Turquoise Bandhgala', 'Plum Nehru Jacket', 'Amber Gold Achkan', 'Taupe Jodhpuri Set', 'Cognac Brown Achkan',
  'Indigo Blue Bandhgala', 'Steel Grey Nehru Set', 'Nude Beige Achkan', 'Onyx Black Bandhgala', 'Titanium Jodhpuri',
  'Sand Beige Nehru Set', 'Moss Green Bandhgala', 'Ash Grey Achkan', 'Pewter Blue Jacket', 'Mustard Bandhgala Set',
  'Chocolate Velvet Achkan', 'Rose Gold Nehru Set', 'Ivory Silk Achkan', 'Gold Brocade Jacket', 'Maroon Velvet Bandhgala',
  'Champagne Achkan Set', 'Emerald Silk Jacket', 'Bronze Thread Achkan', 'Teal Silk Bandhgala', 'Navy Achkan Set',
];

const suits = [
  'Classic Black Suit', 'Navy Three-Piece Suit', 'Charcoal Slim-Fit Suit', 'Burgundy Tuxedo', 'Light Grey Double-Breasted',
  'Midnight Blue Tuxedo', 'Forest Green Blazer Set', 'Ivory Dinner Jacket', 'Steel Grey Slim Suit', 'Tan Brown Linen Suit',
  'Black Velvet Tuxedo', 'Pinstripe Navy Suit', 'Cream Linen Suit', 'Slate Blue Suit', 'Wine Red Tuxedo',
  'Check Pattern Suit', 'Dark Green Suit', 'Copper Brown Suit', 'Pearl White Suit', 'Plum Tuxedo',
  'Herringbone Grey Suit', 'Cobalt Blue Suit', 'Champagne Dinner Jacket', 'Olive Slim Suit', 'Rust Brown Blazer',
  'Lavender Linen Suit', 'Camel Blazer Set', 'Turquoise Blazer', 'Blush Pink Suit', 'Taupe Slim Suit',
  'Cognac Brown Tuxedo', 'Ash Grey Three-Piece', 'Sand Linen Suit', 'Indigo Slim Suit', 'Honey Blazer Set',
  'Pewter Dinner Jacket', 'Coral Linen Blazer', 'Titanium Grey Suit', 'Sage Green Suit', 'Amber Tuxedo',
  'Midnight Velvet Suit', 'Rose Gold Blazer', 'Nude Beige Suit', 'Bronze Dinner Jacket', 'Moss Green Suit',
  'Onyx Black Tuxedo', 'Silver Slim Suit', 'Dusty Blue Suit', 'Chocolate Velvet Suit', 'Maroon Velvet Blazer',
];

const kurtas = [
  'Silk Kurta Pajama Set', 'Emerald Green Kurta', 'Mustard Yellow Kurta Set', 'Pastel Blue Linen Kurta', 'Lavender Silk Pathani',
  'Rust Orange Kurta Set', 'Teal Silk Kurta', 'Beige Chikankari Kurta', 'Coral Nehru Jacket Kurta', 'Olive Silk Kurta',
  'White Cotton Kurta', 'Sky Blue Kurta Set', 'Mint Green Kurta', 'Peach Silk Kurta', 'Maroon Embroidered Kurta',
  'Grey Linen Kurta', 'Charcoal Silk Kurta', 'Wine Red Kurta Set', 'Navy Blue Kurta', 'Ivory Silk Kurta',
  'Gold Thread Kurta', 'Black Silk Kurta', 'Sage Green Kurta Set', 'Blush Pink Kurta', 'Turquoise Cotton Kurta',
  'Copper Silk Kurta', 'Plum Embroidered Kurta', 'Cream Linen Kurta', 'Honey Gold Kurta', 'Forest Green Kurta Set',
  'Slate Blue Kurta', 'Amber Silk Kurta', 'Pearl White Kurta Set', 'Indigo Cotton Kurta', 'Taupe Silk Kurta',
  'Cognac Brown Kurta', 'Steel Grey Kurta Set', 'Sand Beige Kurta', 'Rose Silk Kurta', 'Ash Grey Kurta',
  'Pewter Blue Kurta', 'Onyx Black Kurta Set', 'Titanium Silk Kurta', 'Moss Green Kurta', 'Coral Pink Kurta Set',
  'Crimson Silk Kurta', 'Champagne Kurta Set', 'Bronze Thread Kurta', 'Midnight Blue Kurta', 'Dusty Pink Kurta',
];

const dhotis = [
  'Banarasi Silk Dhoti Set', 'White Cotton Dhoti Kurta', 'Maroon Silk Veshti Set', 'Gold Zari Dhoti', 'Cream Silk Dhoti Set',
  'Off-White Dhoti Kurta', 'Ivory Cotton Dhoti', 'Beige Silk Veshti', 'Pearl White Dhoti Set', 'Silver Border Dhoti',
  'Champagne Silk Dhoti', 'Sand Cotton Dhoti Set', 'Honey Gold Veshti', 'Copper Border Dhoti', 'Bronze Silk Dhoti Set',
  'Ash Grey Dhoti', 'Cream Zari Dhoti Set', 'Ivory Silk Veshti', 'Gold Thread Dhoti', 'White Silk Dhoti Set',
  'Nude Beige Dhoti', 'Taupe Silk Veshti Set', 'Linen Cotton Dhoti', 'Off-White Zari Dhoti', 'Pearl Silk Dhoti Set',
  'Champagne Cotton Dhoti', 'Cream Border Dhoti Set', 'Sand Silk Veshti', 'Gold Kasavu Dhoti', 'Silver Silk Dhoti Set',
  'Beige Cotton Dhoti', 'Ivory Zari Dhoti Set', 'White Border Veshti', 'Honey Silk Dhoti', 'Copper Zari Dhoti Set',
  'Bronze Cotton Dhoti', 'Ash Silk Veshti Set', 'Cream Silk Dhoti', 'Gold Border Dhoti Set', 'Pearl Cotton Dhoti',
  'Champagne Zari Dhoti Set', 'Sand Border Veshti', 'Ivory Cotton Dhoti Set', 'Off-White Silk Dhoti', 'Beige Zari Veshti Set',
  'White Gold Dhoti', 'Cream Cotton Dhoti Set', 'Silver Zari Veshti', 'Gold Silk Dhoti Set', 'Pearl Zari Dhoti',
];

const footwears = [
  'Designer Mojari Shoes', 'Italian Leather Formal', 'Tan Oxford Brogues', 'Black Patent Loafers', 'Gold Embroidered Mojari',
  'Brown Derby Shoes', 'Velvet Slip-On Mojari', 'Cognac Monk Strap', 'Wine Suede Loafers', 'Cream Embroidered Juttis',
  'Navy Leather Oxfords', 'Maroon Velvet Mojari', 'Olive Suede Derbys', 'Burgundy Tassel Loafers', 'Copper Threaded Mojari',
  'Charcoal Leather Brogues', 'Pearl White Mojari', 'Forest Green Loafers', 'Slate Blue Oxfords', 'Honey Leather Shoes',
  'Rust Suede Derbys', 'Silver Thread Mojari', 'Bronze Leather Oxfords', 'Plum Velvet Juttis', 'Turquoise Silk Mojari',
  'Camel Leather Brogues', 'Ash Grey Loafers', 'Indigo Suede Shoes', 'Sand Leather Derbys', 'Mustard Mojari',
  'Steel Grey Oxfords', 'Amber Leather Shoes', 'Taupe Suede Loafers', 'Midnight Velvet Mojari', 'Rose Gold Juttis',
  'Pewter Leather Brogues', 'Titanium Grey Derbys', 'Onyx Leather Oxfords', 'Sage Suede Mojari', 'Coral Thread Juttis',
  'Blush Velvet Mojari', 'Moss Leather Loafers', 'Crimson Silk Juttis', 'Lavender Suede Mojari', 'Champagne Leather Shoes',
  'Emerald Thread Mojari', 'Ivory Silk Juttis', 'Nude Suede Loafers', 'Gold Zari Mojari', 'Black Silk Juttis',
];

const accessories = [
  'Royal Safa Turban', 'Gold Brooch Set', 'Premium Chronograph Watch', 'Designer Sehra', 'Silk Pocket Square Set',
  'Pearl Necklace', 'Gold Cufflinks Set', 'Diamond Stud Earring', 'Silk Tie Collection', 'Crystal Lapel Pin',
  'Velvet Stole', 'Gold Kalgi', 'Pearl Brooch', 'Silver Chain', 'Gemstone Ring',
  'Silk Handkerchief Set', 'Gold Kada Bracelet', 'Designer Buttons Set', 'Crystal Tie Bar', 'Pearl Mala',
  'Silk Dupatta', 'Gold Pendant', 'Diamond Cufflinks', 'Silver Bracelet', 'Gemstone Brooch',
  'Velvet Pocket Square', 'Gold Ring Set', 'Pearl Stud Set', 'Silver Kada', 'Crystal Watch',
  'Silk Scarf', 'Gold Chain', 'Diamond Ring', 'Silver Pendant', 'Gemstone Bracelet',
  'Velvet Bow Tie', 'Gold Bangle', 'Pearl Ring', 'Silver Earring Set', 'Crystal Cufflinks',
  'Silk Cravat', 'Gold Necklace', 'Diamond Bracelet', 'Silver Brooch Set', 'Gemstone Pendant',
  'Velvet Turban', 'Gold Maala', 'Pearl Buttons Set', 'Silver Lapel Pin', 'Crystal Ring Set',
];

const stylings = [
  'Groom Grooming Kit', 'Premium Cologne Gift Set', 'Hair Styling Wax & Gel', 'Beard Care Kit', 'Face Care Combo',
  'Luxury Perfume Set', 'Hair Serum & Oil', 'Shaving Essentials Kit', 'Anti-Aging Face Pack', 'Moisturizer Gift Box',
  'Charcoal Face Wash', 'Beard Growth Oil', 'Hair Clay & Pomade', 'Skin Brightening Kit', 'Cologne Sampler Set',
  'Body Spray Collection', 'Pre-Wedding Groom Kit', 'Exfoliating Face Scrub', 'Lip Balm & Care Set', 'Hair Color Kit',
  'Sunscreen SPF50 Set', 'Under Eye Cream', 'Deodorant Gift Set', 'Night Cream Combo', 'Body Lotion Gift Box',
  'Charcoal Peel Mask', 'Vitamin C Serum', 'Hair Gel Collection', 'Aftershave Balm Set', 'Toner & Cleanser Kit',
  'Essential Oil Set', 'Face Mist Collection', 'Body Wash Gift Set', 'Hand Cream Combo', 'Scalp Treatment Kit',
  'Fragrance Discovery Set', 'Skin Repair Serum', 'Beard Styling Wax', 'Eye Cream Duo', 'Complete Spa Kit',
  'Organic Face Wash Set', 'Hair Mask Collection', 'Premium Razor Kit', 'Nail Care Set', 'Body Butter Gift',
  'Aromatherapy Set', 'Men\'s Facial Kit', 'Travel Grooming Pack', 'Wedding Day Kit', 'Groom Prep Box',
];

function generateCategory(names, category, startId, brandList) {
  return names.map((name, i) => ({
    id: `m${startId + i}`,
    name,
    brand: brandList[i % brandList.length],
    category,
    price: Math.round((3000 + Math.random() * 27000) / 100) * 100 - 1,
    originalPrice: Math.round((6000 + Math.random() * 35000) / 100) * 100 - 1,
    discount: 20 + Math.floor(Math.random() * 15),
    rating: +(4 + Math.random() * 0.9).toFixed(1),
    reviews: 80 + Math.floor(Math.random() * 500),
    image: mImg(category, i),
    color: colors[i % colors.length],
    sizes: category === 'Dhoti' ? ['Free Size'] : category === 'Footwear' ? ['7','8','9','10','11'] : category === 'Accessories' || category === 'Styling' ? ['One Size'] : ['S','M','L','XL'],
    badge: badges[i % badges.length],
    description: `Premium ${name.toLowerCase()} for the modern Indian groom. Perfect for weddings and celebrations.`,
  }));
}

export const menProducts = [
  ...generateCategory(sherwanis, 'Sherwani', 1, brands.Sherwani),
  ...generateCategory(indoWesterns, 'Indo-Western', 100, brands['Indo-Western']),
  ...generateCategory(suits, 'Suits', 200, brands.Suits),
  ...generateCategory(kurtas, 'Kurta', 300, brands.Kurta),
  ...generateCategory(dhotis, 'Dhoti', 400, brands.Dhoti),
  ...generateCategory(footwears, 'Footwear', 500, brands.Footwear),
  ...generateCategory(accessories, 'Accessories', 600, brands.Accessories),
  ...generateCategory(stylings, 'Styling', 700, brands.Styling),
];

export const menCategories = ['All', 'Sherwani', 'Indo-Western', 'Suits', 'Kurta', 'Dhoti', 'Footwear', 'Accessories', 'Styling'];
