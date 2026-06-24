function sImg(keyword, i) {
  const ids = ['1519741497674-611481863552','1511285560929-80b456fea0bc','1537633552985-df8429e8048b','1554048612-b6a482bc67e5','1606216794074-735e91aa2c92','1502635385003-ee1e6a1a742d','1520854221256-17451cc331bf','1507504031003-b417219a0fde','1465495976277-4387d4b0b4c6','1478146059778-26028b07395a'];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=600&h=400&fit=crop&auto=format&q=80`;
}

const pkgData = [
  { name: 'Bridal Glow Facial', cat: 'Skin Care', loc: 'Mumbai', img: 'facial-treatment', feat: ['Gold Facial', 'De-Tan', '3 Sessions'], target: 'Bride', tier: 'premium', badge: 'trending', verified: true, dur: '3 sessions', sess: 3, goal: 'Glow', consult: true, home: false },
  { name: 'Groom Grooming Pack', cat: 'Skin Care', loc: 'Delhi', img: 'mens-grooming', feat: ['Facial', 'Hair Spa', 'Beard Trim'], target: 'Groom', tier: 'standard', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Grooming', consult: false, home: false },
  { name: 'Wedding Fitness Plan', cat: 'Fitness', loc: 'Bangalore', img: 'fitness-training', feat: ['Personal Trainer', '3 Months', 'Diet Plan'], target: 'Couple', tier: 'premium', badge: 'bestseller', verified: true, dur: '3 months', sess: 12, goal: 'Weight Loss', consult: true, home: false },
  { name: 'Couple Spa Retreat', cat: 'Spa', loc: 'Goa', img: 'couple-spa', feat: ['Couples Massage', 'Jacuzzi', 'Aromatherapy'], target: 'Couple', tier: 'premium', badge: 'trending', verified: true, dur: '1 session', sess: 1, goal: 'Relaxation', consult: false, home: false },
  { name: 'Hair Styling Package', cat: 'Salon', loc: 'Chennai', img: 'hair-styling', feat: ['Hair Color', 'Keratin', 'Styling'], target: 'Bride', tier: 'standard', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Hair Care', consult: true, home: false },
  { name: 'Bridal Mehendi', cat: 'Salon', loc: 'Jaipur', img: 'mehendi-art', feat: ['Full Hands', 'Feet', 'Designer'], target: 'Bride', tier: 'budget', badge: 'trending', verified: true, dur: '1 session', sess: 1, goal: 'Grooming', consult: false, home: true },
  { name: 'Wedding Diet Plan', cat: 'Fitness', loc: 'All Cities', img: 'healthy-diet', feat: ['Nutritionist', '2 Months', 'Meal Plans'], target: 'Couple', tier: 'budget', badge: null, verified: true, dur: '2 months', sess: 8, goal: 'Weight Loss', consult: true, home: false },
  { name: 'Skin Brightening Pack', cat: 'Skin Care', loc: 'Hyderabad', img: 'skin-brightening', feat: ['Chemical Peel', 'Vitamin C', '5 Sessions'], target: 'Bride', tier: 'premium', badge: 'new', verified: true, dur: '2 weeks', sess: 5, goal: 'Skin Brightening', consult: true, home: false },
  { name: 'Nail Art & Care', cat: 'Salon', loc: 'Pune', img: 'nail-art', feat: ['Gel Nails', 'Bridal Design', 'Mani-Pedi'], target: 'Bride', tier: 'budget', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Grooming', consult: false, home: true },
  { name: 'Yoga & Meditation', cat: 'Fitness', loc: 'All Cities', img: 'yoga-meditation', feat: ['Online', 'Stress Relief', '1 Month'], target: 'Couple', tier: 'budget', badge: null, verified: true, dur: '1 month', sess: 8, goal: 'Stress Relief', consult: false, home: true },
  { name: 'Anti-Acne Treatment', cat: 'Skin Care', loc: 'Mumbai', img: 'acne-treatment', feat: ['Laser', 'Dermatologist', '4 Sessions'], target: 'Groom', tier: 'standard', badge: 'new', verified: true, dur: '1 month', sess: 4, goal: 'Glow', consult: true, home: false },
  { name: 'Body Sculpting Plan', cat: 'Fitness', loc: 'Delhi', img: 'body-sculpting', feat: ['Toning', 'Pilates', '2 Months'], target: 'Bride', tier: 'premium', badge: null, verified: true, dur: '2 months', sess: 10, goal: 'Toning', consult: true, home: false },
  { name: 'Ayurvedic Spa Pack', cat: 'Spa', loc: 'Kerala', img: 'ayurvedic-spa', feat: ['Abhyanga', 'Shirodhara', 'Panchakarma'], target: 'Couple', tier: 'premium', badge: 'bestseller', verified: true, dur: '1 week', sess: 3, goal: 'Detox', consult: true, home: false },
  { name: 'Bridal Hair Color', cat: 'Salon', loc: 'Bangalore', img: 'hair-color', feat: ['Balayage', 'Global Color', 'Premium'], target: 'Bride', tier: 'premium', badge: 'trending', verified: true, dur: '1 session', sess: 1, goal: 'Hair Care', consult: true, home: false },
  { name: 'Detox Body Wrap', cat: 'Spa', loc: 'Goa', img: 'body-wrap', feat: ['Seaweed Wrap', 'Detox', 'Relaxing'], target: 'Bride', tier: 'standard', badge: null, verified: false, dur: '1 session', sess: 1, goal: 'Detox', consult: false, home: false },
  { name: 'Teeth Whitening', cat: 'Skin Care', loc: 'Chennai', img: 'teeth-whitening', feat: ['Laser Whitening', '1 Session', 'Painless'], target: 'Couple', tier: 'budget', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Glow', consult: true, home: false },
  { name: 'CrossFit Wedding Prep', cat: 'Fitness', loc: 'Hyderabad', img: 'crossfit-training', feat: ['High Intensity', '6 Weeks', 'Trainer'], target: 'Groom', tier: 'standard', badge: 'new', verified: true, dur: '2 months', sess: 12, goal: 'Toning', consult: false, home: false },
  { name: 'Hot Stone Massage', cat: 'Spa', loc: 'Mumbai', img: 'hot-stone-massage', feat: ['Relaxing', '90 Minutes', 'Stress Relief'], target: 'Couple', tier: 'standard', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Stress Relief', consult: false, home: false },
  { name: 'Bridal Makeup Trial', cat: 'Salon', loc: 'Delhi', img: 'bridal-makeup', feat: ['Trial Run', 'HD Makeup', 'Consultation'], target: 'Bride', tier: 'premium', badge: 'bestseller', verified: true, dur: '1 session', sess: 1, goal: 'Grooming', consult: true, home: true },
  { name: 'Anti-Aging Treatment', cat: 'Skin Care', loc: 'Bangalore', img: 'anti-aging', feat: ['Botox', 'Fillers', '3 Sessions'], target: 'Bride', tier: 'premium', badge: null, verified: true, dur: '1 month', sess: 3, goal: 'Skin Brightening', consult: true, home: false },
  { name: 'Zumba Dance Fitness', cat: 'Fitness', loc: 'Pune', img: 'zumba-class', feat: ['Group Class', '1 Month', 'Fun Workout'], target: 'Bride', tier: 'budget', badge: 'trending', verified: true, dur: '1 month', sess: 8, goal: 'Weight Loss', consult: false, home: false },
  { name: 'Thai Massage Therapy', cat: 'Spa', loc: 'Bangalore', img: 'thai-massage', feat: ['Traditional Thai', '120 Minutes', 'Flexibility'], target: 'Couple', tier: 'standard', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Relaxation', consult: false, home: false },
  { name: 'Lash Extension', cat: 'Salon', loc: 'Mumbai', img: 'lash-extension', feat: ['Mink Lashes', 'Natural Look', '2 Hours'], target: 'Bride', tier: 'standard', badge: 'new', verified: true, dur: '1 session', sess: 1, goal: 'Grooming', consult: false, home: false },
  { name: 'Dark Circle Treatment', cat: 'Skin Care', loc: 'Delhi', img: 'eye-treatment', feat: ['Under Eye', 'PRP', '3 Sessions'], target: 'Couple', tier: 'standard', badge: null, verified: true, dur: '1 month', sess: 3, goal: 'Skin Brightening', consult: true, home: false },
  { name: 'Swimming Fitness', cat: 'Fitness', loc: 'Chennai', img: 'swimming-fitness', feat: ['Aqua Fit', '2 Months', 'Pool Access'], target: 'Groom', tier: 'standard', badge: null, verified: false, dur: '2 months', sess: 10, goal: 'Toning', consult: false, home: false },
  { name: 'Aromatherapy Session', cat: 'Spa', loc: 'Jaipur', img: 'aromatherapy', feat: ['Essential Oils', 'Relaxation', '60 Minutes'], target: 'Bride', tier: 'budget', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Relaxation', consult: false, home: true },
  { name: 'Eyebrow Microblading', cat: 'Salon', loc: 'Hyderabad', img: 'microblading', feat: ['Semi-Permanent', 'Natural Look', 'Touch Up'], target: 'Bride', tier: 'standard', badge: 'trending', verified: true, dur: '1 session', sess: 1, goal: 'Grooming', consult: true, home: false },
  { name: 'Pigmentation Treatment', cat: 'Skin Care', loc: 'Mumbai', img: 'pigmentation-treatment', feat: ['Laser', '6 Sessions', 'Even Tone'], target: 'Bride', tier: 'premium', badge: null, verified: true, dur: '2 months', sess: 6, goal: 'Skin Brightening', consult: true, home: false },
  { name: 'Weight Loss Program', cat: 'Fitness', loc: 'All Cities', img: 'weight-loss', feat: ['Diet + Exercise', '3 Months', 'Monitoring'], target: 'Couple', tier: 'standard', badge: 'bestseller', verified: true, dur: '3 months', sess: 12, goal: 'Weight Loss', consult: true, home: false },
  { name: 'Dead Sea Mud Wrap', cat: 'Spa', loc: 'Goa', img: 'mud-wrap', feat: ['Mineral Rich', 'Detox', 'Skin Glow'], target: 'Bride', tier: 'budget', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Detox', consult: false, home: false },
  { name: 'Keratin Treatment', cat: 'Salon', loc: 'Bangalore', img: 'keratin-treatment', feat: ['Smooth Hair', 'Frizz Free', '3 Month Effect'], target: 'Bride', tier: 'standard', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Hair Care', consult: false, home: false },
  { name: 'Laser Hair Removal', cat: 'Skin Care', loc: 'Delhi', img: 'laser-removal', feat: ['Full Body', '6 Sessions', 'Painless'], target: 'Couple', tier: 'premium', badge: 'trending', verified: true, dur: '6 months', sess: 6, goal: 'Grooming', consult: true, home: false },
  { name: 'Boxing Fitness', cat: 'Fitness', loc: 'Mumbai', img: 'boxing-fitness', feat: ['Cardio Boxing', '6 Weeks', 'Trainer'], target: 'Groom', tier: 'standard', badge: null, verified: true, dur: '2 months', sess: 12, goal: 'Toning', consult: false, home: false },
  { name: 'Swedish Massage', cat: 'Spa', loc: 'Chennai', img: 'swedish-massage', feat: ['Full Body', '90 Minutes', 'Oil Massage'], target: 'Couple', tier: 'standard', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Relaxation', consult: false, home: false },
  { name: 'Hair Spa Premium', cat: 'Salon', loc: 'Pune', img: 'hair-spa', feat: ['Deep Conditioning', 'Scalp Treatment', 'Premium'], target: 'Bride', tier: 'premium', badge: 'new', verified: true, dur: '1 session', sess: 1, goal: 'Hair Care', consult: true, home: false },
  { name: 'Stretch Mark Treatment', cat: 'Skin Care', loc: 'Hyderabad', img: 'stretch-marks', feat: ['Microneedling', '4 Sessions', 'Effective'], target: 'Bride', tier: 'standard', badge: null, verified: false, dur: '1 month', sess: 4, goal: 'Skin Brightening', consult: true, home: false },
  { name: 'Dance Fitness Class', cat: 'Fitness', loc: 'Jaipur', img: 'dance-fitness', feat: ['Bollywood Dance', '1 Month', 'Cardio'], target: 'Couple', tier: 'budget', badge: null, verified: true, dur: '1 month', sess: 8, goal: 'Weight Loss', consult: false, home: false },
  { name: 'Balinese Massage', cat: 'Spa', loc: 'Mumbai', img: 'balinese-massage', feat: ['Indonesian', '120 Minutes', 'Deep Tissue'], target: 'Couple', tier: 'premium', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Stress Relief', consult: false, home: false },
  { name: 'Facial Threading', cat: 'Salon', loc: 'All Cities', img: 'facial-threading', feat: ['Full Face', 'Clean', 'Quick'], target: 'Bride', tier: 'budget', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Grooming', consult: false, home: true },
  { name: 'Scar Removal Treatment', cat: 'Skin Care', loc: 'Bangalore', img: 'scar-treatment', feat: ['Laser', '5 Sessions', 'Consultation'], target: 'Groom', tier: 'standard', badge: null, verified: true, dur: '2 months', sess: 5, goal: 'Skin Brightening', consult: true, home: false },
  { name: 'Cycling Fitness Plan', cat: 'Fitness', loc: 'Chennai', img: 'cycling-fitness', feat: ['Spin Class', '2 Months', 'Cardio'], target: 'Groom', tier: 'budget', badge: null, verified: true, dur: '2 months', sess: 10, goal: 'Toning', consult: false, home: false },
  { name: 'Foot Reflexology', cat: 'Spa', loc: 'Delhi', img: 'foot-massage', feat: ['Pressure Points', '60 Minutes', 'Relaxing'], target: 'Bride', tier: 'budget', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Relaxation', consult: false, home: true },
  { name: 'Beard Grooming Pack', cat: 'Salon', loc: 'Mumbai', img: 'beard-grooming', feat: ['Beard Shape', 'Oil', 'Styling'], target: 'Groom', tier: 'standard', badge: 'trending', verified: true, dur: '1 session', sess: 1, goal: 'Grooming', consult: false, home: false },
  { name: 'Hydrafacial Treatment', cat: 'Skin Care', loc: 'Pune', img: 'hydrafacial', feat: ['Deep Cleansing', 'Hydration', '1 Session'], target: 'Couple', tier: 'standard', badge: 'new', verified: true, dur: '1 session', sess: 1, goal: 'Glow', consult: true, home: false },
  { name: 'HIIT Workout Plan', cat: 'Fitness', loc: 'Hyderabad', img: 'hiit-workout', feat: ['High Intensity', '4 Weeks', 'Fat Burn'], target: 'Groom', tier: 'standard', badge: null, verified: true, dur: '1 month', sess: 8, goal: 'Weight Loss', consult: false, home: false },
  { name: 'Jacuzzi Bath Session', cat: 'Spa', loc: 'Udaipur', img: 'jacuzzi-bath', feat: ['Couple Jacuzzi', 'Rose Petals', 'Romantic'], target: 'Couple', tier: 'premium', badge: 'trending', verified: true, dur: '1 session', sess: 1, goal: 'Relaxation', consult: false, home: false },
  { name: 'Body Waxing Package', cat: 'Salon', loc: 'All Cities', img: 'body-waxing', feat: ['Full Body', 'Premium Wax', 'Smooth'], target: 'Bride', tier: 'budget', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Grooming', consult: false, home: true },
  { name: 'Microdermabrasion', cat: 'Skin Care', loc: 'Delhi', img: 'microdermabrasion', feat: ['Skin Polish', '3 Sessions', 'Glow'], target: 'Bride', tier: 'standard', badge: null, verified: true, dur: '1 month', sess: 3, goal: 'Glow', consult: true, home: false },
  { name: 'Functional Training', cat: 'Fitness', loc: 'Mumbai', img: 'functional-training', feat: ['Full Body', '6 Weeks', 'Strength'], target: 'Groom', tier: 'standard', badge: 'bestseller', verified: true, dur: '2 months', sess: 12, goal: 'Toning', consult: true, home: false },
  { name: 'Coffee Body Scrub', cat: 'Spa', loc: 'Bangalore', img: 'coffee-scrub', feat: ['Exfoliation', 'Cellulite', 'Energizing'], target: 'Bride', tier: 'budget', badge: null, verified: true, dur: '1 session', sess: 1, goal: 'Detox', consult: false, home: false },
];

export const packages = pkgData.map((p, i) => ({
  id: `pm${i + 1}`,
  name: p.name,
  category: p.cat,
  price: 999 + Math.floor(Math.random() * 9000),
  rating: +(4.1 + Math.random() * 0.8).toFixed(1),
  reviews: 60 + Math.floor(Math.random() * 500),
  location: p.loc,
  image: sImg(p.img, i),
  features: p.feat,
  description: `${p.name} — premium ${p.cat.toLowerCase()} package for your pre-wedding preparation in ${p.loc}.`,
  target: p.target,
  tier: p.tier,
  badge: p.badge || null,
  verified: p.verified !== false,
  duration: p.dur,
  sessions: p.sess,
  goal: p.goal,
  consultationIncluded: !!p.consult,
  homeService: !!p.home,
  city: p.loc,
}));

export const premarriageCategories = ['All', 'Skin Care', 'Fitness', 'Spa', 'Salon'];

export const premarriageDurations = [
  { label: 'All Durations', value: 'All' },
  { label: '1 Session', value: '1 session' },
  { label: '1 Week', value: '1 week' },
  { label: '2 Weeks', value: '2 weeks' },
  { label: '1 Month', value: '1 month' },
  { label: '2 Months', value: '2 months' },
  { label: '3 Months', value: '3 months' },
  { label: '6 Months', value: '6 months' },
];

export const premarriageBudgetRanges = [
  { label: 'All Budgets', min: 0, max: Infinity },
  { label: 'Under ₹2,000', min: 0, max: 2000 },
  { label: '₹2,000 - ₹5,000', min: 2000, max: 5000 },
  { label: '₹5,000 - ₹8,000', min: 5000, max: 8000 },
  { label: 'Above ₹8,000', min: 8000, max: Infinity },
];

export const premarriageTargets = ['All', 'Bride', 'Groom', 'Couple'];

export const premarriageGoals = ['All', 'Glow', 'Weight Loss', 'Relaxation', 'Grooming', 'Hair Care', 'Toning', 'Stress Relief', 'Skin Brightening', 'Detox'];

export const premarriageQuickTabs = ['All', 'Trending', 'Premium', 'Budget', 'Most Booked', 'Couple Packages', 'Bridal Specials'];