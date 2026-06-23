import { query } from '../config/db.js';

export async function getVenues({ location, search, limit, offset }) {
  let sql = 'SELECT * FROM venues WHERE 1=1';
  const params = [];
  let idx = 1;

  if (location && location !== 'All') {
    sql += ` AND location = $${idx++}`;
    params.push(location);
  }
  if (search) {
    sql += ` AND (name ILIKE $${idx} OR description ILIKE $${idx})`;
    params.push(`%${search}%`);
    idx++;
  }
  sql += ' ORDER BY id ASC';
  if (limit) { sql += ` LIMIT $${idx++}`; params.push(parseInt(limit)); }
  if (offset) { sql += ` OFFSET $${idx++}`; params.push(parseInt(offset)); }

  const result = await query(sql, params);
  return result.rows;
}

export async function getVenueById(venueId) {
  const result = await query('SELECT * FROM venues WHERE venue_id = $1', [venueId]);
  return result.rows[0] || null;
}

export async function getVenueLocations() {
  const result = await query('SELECT DISTINCT location FROM venues ORDER BY location');
  return ['All', ...result.rows.map((r) => r.location)];
}

export async function bulkInsertVenues(venues) {
  const client = (await import('../config/db.js')).default;
  const conn = await client.connect();
  try {
    await conn.query('BEGIN');
    for (const v of venues) {
      await conn.query(
        `INSERT INTO venues (venue_id, name, location, capacity, price_per_day, price, rating, reviews, image, amenities, packages, description, available_dates)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
         ON CONFLICT (venue_id) DO NOTHING`,
        [v.id, v.name, v.location, v.capacity, v.pricePerDay, v.price, v.rating, v.reviews, v.image, JSON.stringify(v.amenities), JSON.stringify(v.packages), v.description, JSON.stringify(v.available)]
      );
    }
    await conn.query('COMMIT');
  } catch (err) { await conn.query('ROLLBACK'); throw err; }
  finally { conn.release(); }
}
