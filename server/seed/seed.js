/**
 * Vivaha Database Seed Script
 * Populates all PostgreSQL tables from the static data files.
 * 
 * Usage: node server/seed/seed.js
 */
import dotenv from 'dotenv';
dotenv.config();

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ──── Helper: seeded random (deterministic) ────
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ──── Image helpers (same as static data files) ────
function venueImg(i) {
  const ids = ['1519167758481-83f550bb49b3','1464366400600-7168b8af9bc3','1507504031003-b417219a0fde','1520854221256-17451cc331bf','1465495976277-4387d4b0b4c6','1478146059778-26028b07395a','1505236858219-8359eb29e329','1530023367847-a683933f4172','1511795409834-ef04bbd61622','1469371670807-013ccf25f16a'];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=600&h=400&fit=crop&auto=format&q=80`;
}

function menImg(category, index) {
  const ids = {
    Sherwani: ['1507679799987-c73779587ccf','1593030761757-71fae45fa0e7','1594938298603-c8148c4dae35','1598618353942-40e60e5ce3a1','1585036156261-1e2ac94dfe69'],
    'Indo-Western': ['1593030761757-71fae45fa0e7','1507679799987-c73779587ccf','1594938298603-c8148c4dae35','1598618353942-40e60e5ce3a1','1585036156261-1e2ac94dfe69'],
    Suits: ['1507679799987-c73779587ccf','1593030761757-71fae45fa0e7','1594938298603-c8148c4dae35','1598618353942-40e60e5ce3a1','1585036156261-1e2ac94dfe69'],
    Kurta: ['1598618353942-40e60e5ce3a1','1594938298603-c8148c4dae35','1585036156261-1e2ac94dfe69','1602025882379-2d2c1f0c7a5f','1609959142180-58f8e3a075c4'],
    Dhoti: ['1594938298603-c8148c4dae35','1598618353942-40e60e5ce3a1','1585036156261-1e2ac94dfe69','1602025882379-2d2c1f0c7a5f','1609959142180-58f8e3a075c4'],
    Footwear: ['1542291026-7eec264c27ff','1460353581641-37baddab0fa2','1449505278894-297fdb3ed98','1543163521-1bf539c55dd2','1606107557195-0e29a4b5b4aa'],
    Accessories: ['1523170335258-f5ed11844a49','1614164185128-e4b5b56a8bca','1590548784585-643d2b9f2925','1612817159949-195b6eb9e31a','1533139502658-0198f920d8e8'],
    Styling: ['1503951914875-ac93773e9ea6','1556228578-8c89e6adf883','1540555700478-4be289fbec6f','1585751119414-ef2636f8aede','1512361436605-a484bdb34b5f'],
  };
  const pool = ids[category] || ids.Sherwani;
  return `https://images.unsplash.com/photo-${pool[index % pool.length]}?w=400&h=600&fit=crop&auto=format&q=80`;
}

function womenImg(category, index) {
  const ids = {
    Lehenga: ['1583391733956-6c78276477e2','1594463750939-ebb28c3f7f75','1617019114583-affb34d1b3cd','1595777457583-95e059d581b8','1610173826608-e2eade33df2b'],
    Saree: ['1594463750939-ebb28c3f7f75','1583391733956-6c78276477e2','1617019114583-affb34d1b3cd','1595777457583-95e059d581b8','1610173826608-e2eade33df2b'],
    Gown: ['1595777457583-95e059d581b8','1617019114583-affb34d1b3cd','1594463750939-ebb28c3f7f75','1583391733956-6c78276477e2','1610173826608-e2eade33df2b'],
    Anarkali: ['1617019114583-affb34d1b3cd','1594463750939-ebb28c3f7f75','1583391733956-6c78276477e2','1595777457583-95e059d581b8','1610173826608-e2eade33df2b'],
    Sharara: ['1610173826608-e2eade33df2b','1594463750939-ebb28c3f7f75','1583391733956-6c78276477e2','1617019114583-affb34d1b3cd','1595777457583-95e059d581b8'],
    Accessories: ['1515562141589-67f0d8d49b4b','1573408301185-9146fe634ad0','1611085583191-a3b181a88401','1602173574767-37ac01994b2a','1605100804763-247f67b3557e'],
  };
  const p = ids[category] || ids.Lehenga;
  return `https://images.unsplash.com/photo-${p[index % p.length]}?w=400&h=600&fit=crop&auto=format&q=80`;
}

function jewImg(i) {
  const ids = ['1515562141589-67f0d8d49b4b','1573408301185-9146fe634ad0','1611085583191-a3b181a88401','1602173574767-37ac01994b2a','1605100804763-247f67b3557e','1535632066927-ab7c9ab60908','1601121141461-9d6647bca1ed','1603561591411-07134e71a2a9','1610694955371-d4a3e0ce4b52','1588444837495-c6cfeb53f32d'];
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=400&h=400&fit=crop&auto=format&q=80`;
}

function serviceImg(type, i) {
  const idSets = {
    makeup: ['1457972851104-2c8ab643803a','1519699047748-de8e457a634e','1522337360788-8b13dee7a37e','1516975080664-ed2fc6a32937','1560066984-138dadb4c035','1596704017254-9b121068fb31','1595959183082-7b570b7e1e19','1588516903720-8ceb67f9ef84','1534528741775-53994a69daeb','1487412947147-5cebf100ffc2'],
    catering: ['1555244162-803834f70033','1504674900247-0877df9cc836','1414235077428-338989a2e8c0','1467003909585-2f8a72700288','1540189549336-e6e99c3679fe','1565299624946-b28f40a0ae38','1476224203421-9ac39bcb3327','1498837167922-ddd27525d352','1547592180-85f173990554','1551218808-94e220e084d2'],
    decoration: ['1519225421980-715cb0215aed','1478146059778-26028b07395a','1511795409834-ef04bbd61622','1519741497674-611481863552','1464366400600-7168b8af9bc3','1507504031003-b417219a0fde','1505236858219-8359eb29e329','1530023367847-a683933f4172','1469371670807-013ccf25f16a','1520854221256-17451cc331bf'],
    entertainment: ['1493225457124-a3eb161ffa5f','1470229722913-7c0e2dbbafd3','1429962714451-bb934ecdc4ec','1501386761578-eac5c94b800a','1514525253161-7a46d19cd819','1459749411175-04bf5292ceea','1506157786151-b8491531f063','1533174072545-7a4b6ad7a6c3','1516450360452-9312f5e86fc7','1492684223f8-e1f60cd849b5'],
    photography: ['1537633552985-df8429e8048b','1554048612-b6a482bc67e5','1606216794074-735e91aa2c92','1519741497674-611481863552','1511285560929-80b456fea0bc','1502635385003-ee1e6a1a742d','1520854221256-17451cc331bf','1507504031003-b417219a0fde','1465495976277-4387d4b0b4c6','1478146059778-26028b07395a'],
    hotel: ['1566073771259-6a8506099945','1582719508461-905c673771fd','1571003123894-1f0594d2b5d9','1551882547-ff40c63fe5fa','1520250497591-112f2f40a3f4','1584132967334-10e028bd69f7','1542314831-068cd1dbfeeb','1578683010236-d716f9a3f461','1564501049412-61c2a3083791','1571896349842-33c89424de2d'],
    vehicle: ['1549317661-bd32c8ce0db2','1552519507-da3b142c6e3d','1503376780353-7e6692767b70','1494976388531-d1058494cdd8','1553440569-bcc63803a83d','1542362567-b07e54358753','1580273916550-e323be2ae537','1511919884226-fd3cad34687c','1502877338535-766e1452684a','1489824904134-891ab64532f1'],
    gift: ['1513885535751-8b9238bd345a','1549465220-1a8b9238f7e1','1512909006721-3d6018887383','1607469256872-48074e807b0d','1543002588-bfa74002ed7e','1511895426328-dc8714191300','1549465220-1a8b9238f7e1','1513885535751-8b9238bd345a','1607469256872-48074e807b0d','1512909006721-3d6018887383'],
    rental: ['1519225421980-715cb0215aed','1464366400600-7168b8af9bc3','1511795409834-ef04bbd61622','1505236858219-8359eb29e329','1530023367847-a683933f4172','1519167758481-83f550bb49b3','1520854221256-17451cc331bf','1507504031003-b417219a0fde','1465495976277-4387d4b0b4c6','1469371670807-013ccf25f16a'],
    premarriage: ['1519741497674-611481863552','1511285560929-80b456fea0bc','1537633552985-df8429e8048b','1554048612-b6a482bc67e5','1606216794074-735e91aa2c92','1502635385003-ee1e6a1a742d','1520854221256-17451cc331bf','1507504031003-b417219a0fde','1465495976277-4387d4b0b4c6','1478146059778-26028b07395a'],
  };
  const ids = idSets[type] || idSets.hotel;
  return `https://images.unsplash.com/photo-${ids[i % ids.length]}?w=600&h=400&fit=crop&auto=format&q=80`;
}

// ──── Import static data (the original frontend data files) ────
async function loadStaticData() {
  const dataDir = path.join(__dirname, '..', '..', 'src', 'data');

  // We'll dynamically import these ESM modules
  const { menProducts } = await import(`file:///${dataDir.replace(/\\/g, '/')}/menProducts.js`);
  const { womenProducts } = await import(`file:///${dataDir.replace(/\\/g, '/')}/womenProducts.js`);
  const { venues } = await import(`file:///${dataDir.replace(/\\/g, '/')}/venues.js`);
  const { jewelleryProducts } = await import(`file:///${dataDir.replace(/\\/g, '/')}/jewellery.js`);
  const { makeupArtists } = await import(`file:///${dataDir.replace(/\\/g, '/')}/makeupArtists.js`);
  const { caterers } = await import(`file:///${dataDir.replace(/\\/g, '/')}/catering.js`);
  const { decorators } = await import(`file:///${dataDir.replace(/\\/g, '/')}/decorators.js`);
  const { entertainers } = await import(`file:///${dataDir.replace(/\\/g, '/')}/entertainment.js`);
  const { photographers } = await import(`file:///${dataDir.replace(/\\/g, '/')}/photography.js`);
  const { hotels } = await import(`file:///${dataDir.replace(/\\/g, '/')}/accommodation.js`);
  const { vehicles } = await import(`file:///${dataDir.replace(/\\/g, '/')}/vehicles.js`);
  const { gifts } = await import(`file:///${dataDir.replace(/\\/g, '/')}/gifts.js`);
  const { rentals } = await import(`file:///${dataDir.replace(/\\/g, '/')}/rentals.js`);
  const { packages } = await import(`file:///${dataDir.replace(/\\/g, '/')}/premarriage.js`);

  return { menProducts, womenProducts, venues, jewelleryProducts, makeupArtists, caterers, decorators, entertainers, photographers, hotels, vehicles, gifts, rentals, packages };
}

// ──── Seed Functions ────

async function seedProducts(client, menProducts, womenProducts) {
  // Add section to each product
  const menWithSection = menProducts.map(p => ({ ...p, section: 'men' }));
  const womenWithSection = womenProducts.map(p => ({ ...p, section: 'women' }));
  const all = [...menWithSection, ...womenWithSection];

  for (const p of all) {
    await client.query(
      `INSERT INTO products (product_id, name, brand, category, section, price, original_price, discount, rating, reviews, image, color, sizes, badge, description)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) ON CONFLICT (product_id) DO NOTHING`,
      [p.id, p.name, p.brand, p.category, p.section, p.price, p.originalPrice, p.discount, p.rating, p.reviews, p.image, p.color, JSON.stringify(p.sizes), p.badge, p.description]
    );
  }
  return all.length;
}

async function seedVenues(client, venues) {
  for (const v of venues) {
    await client.query(
      `INSERT INTO venues (venue_id, name, location, capacity, price_per_day, price, rating, reviews, image, amenities, packages, description, available_dates)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) ON CONFLICT (venue_id) DO NOTHING`,
      [v.id, v.name, v.location, v.capacity, v.pricePerDay, v.price, v.rating, v.reviews, v.image, JSON.stringify(v.amenities), JSON.stringify(v.packages), v.description, JSON.stringify(v.available)]
    );
  }
  return venues.length;
}

async function seedJewellery(client, items) {
  for (const j of items) {
    await client.query(
      `INSERT INTO jewellery (jewellery_id, name, category, type, price, original_price, weight, karat, rating, reviews, image, badge, description)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) ON CONFLICT (jewellery_id) DO NOTHING`,
      [j.id, j.name, j.category, j.type, j.price, j.originalPrice, j.weight, j.karat, j.rating, j.reviews, j.image, j.badge, j.description]
    );
  }
  return items.length;
}

async function seedMakeupArtists(client, items) {
  for (const m of items) {
    await client.query(
      `INSERT INTO makeup_artists (artist_id, name, specialty, location, price, rating, reviews, experience, image, services, badge, bio, available_dates)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) ON CONFLICT (artist_id) DO NOTHING`,
      [m.id, m.name, m.specialty, m.location, m.price, m.rating, m.reviews, m.experience, m.image, JSON.stringify(m.services), m.badge, m.bio, JSON.stringify(m.available)]
    );
  }
  return items.length;
}

async function seedService(client, tableName, idCol, items, extraCols = {}) {
  for (const item of items) {
    const baseCols = `${idCol}, name, category, price, rating, reviews, location, image, features, description`;
    const baseVals = [item.id, item.name, item.category, item.price, item.rating, item.reviews, item.location, item.image, JSON.stringify(item.features || []), item.description];

    const extraEntries = Object.entries(extraCols);
    const allCols = baseCols + (extraEntries.length ? ', ' + extraEntries.map(([col]) => col).join(', ') : '');
    const allVals = [...baseVals];
    for (const [col, key] of extraEntries) {
      allVals.push(item[key] || null);
    }

    const placeholders = allVals.map((_, i) => `$${i + 1}`).join(',');
    await client.query(
      `INSERT INTO ${tableName} (${allCols}) VALUES (${placeholders}) ON CONFLICT (${idCol}) DO NOTHING`,
      allVals
    );
  }
  return items.length;
}

// ──── Main Seed Function ────
async function seed() {
  console.log('\n🌱 Vivaha Database Seed Script\n');
  console.log('Loading static data files...');

  const data = await loadStaticData();
  const client = await pool.connect();

  try {
    // First run schema
    const sqlPath = path.join(__dirname, '..', 'schemas', 'init.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    await client.query(sql);
    console.log('✅ Schema initialized\n');

    await client.query('BEGIN');

    const counts = {};

    // Products (men + women)
    counts.products = await seedProducts(client, data.menProducts, data.womenProducts);
    console.log(`  ✅ Products: ${counts.products} (${data.menProducts.length} men + ${data.womenProducts.length} women)`);

    // Venues
    counts.venues = await seedVenues(client, data.venues);
    console.log(`  ✅ Venues: ${counts.venues}`);

    // Jewellery
    counts.jewellery = await seedJewellery(client, data.jewelleryProducts);
    console.log(`  ✅ Jewellery: ${counts.jewellery}`);

    // Makeup Artists
    counts.makeupArtists = await seedMakeupArtists(client, data.makeupArtists);
    console.log(`  ✅ Makeup Artists: ${counts.makeupArtists}`);

    // Caterers (has extra 'cuisine' column)
    counts.caterers = await seedService(client, 'caterers', 'caterer_id', data.caterers, { cuisine: 'cuisine' });
    console.log(`  ✅ Caterers: ${counts.caterers}`);

    // Decorators
    counts.decorators = await seedService(client, 'decorators', 'decorator_id', data.decorators);
    console.log(`  ✅ Decorators: ${counts.decorators}`);

    // Entertainers
    counts.entertainers = await seedService(client, 'entertainers', 'entertainer_id', data.entertainers);
    console.log(`  ✅ Entertainers: ${counts.entertainers}`);

    // Photographers
    counts.photographers = await seedService(client, 'photographers', 'photographer_id', data.photographers);
    console.log(`  ✅ Photographers: ${counts.photographers}`);

    // Hotels
    counts.hotels = await seedService(client, 'hotels', 'hotel_id', data.hotels);
    console.log(`  ✅ Hotels: ${counts.hotels}`);

    // Vehicles
    counts.vehicles = await seedService(client, 'vehicles', 'vehicle_id', data.vehicles);
    console.log(`  ✅ Vehicles: ${counts.vehicles}`);

    // Gifts
    counts.gifts = await seedService(client, 'gifts', 'gift_id', data.gifts);
    console.log(`  ✅ Gifts: ${counts.gifts}`);

    // Rentals
    counts.rentals = await seedService(client, 'rentals', 'rental_id', data.rentals);
    console.log(`  ✅ Rentals: ${counts.rentals}`);

    // Pre-marriage packages
    counts.premarriage = await seedService(client, 'premarriage_packages', 'package_id', data.packages);
    console.log(`  ✅ Pre-marriage Packages: ${counts.premarriage}`);

    await client.query('COMMIT');

    const totalRecords = Object.values(counts).reduce((s, c) => s + c, 0);
    console.log(`\n🎉 Seed complete! ${totalRecords} total records inserted across 13 tables.\n`);

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('\n❌ Seed failed:', err.message);
    console.error(err.stack);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
