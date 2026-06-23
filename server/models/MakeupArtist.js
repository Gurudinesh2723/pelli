import { query } from '../config/db.js';

export async function getMakeupArtists({ specialty, location, search, limit, offset }) {
  let sql = 'SELECT * FROM makeup_artists WHERE 1=1';
  const params = [];
  let idx = 1;

  if (specialty && specialty !== 'All') { sql += ` AND specialty = $${idx++}`; params.push(specialty); }
  if (location && location !== 'All') { sql += ` AND location = $${idx++}`; params.push(location); }
  if (search) { sql += ` AND (name ILIKE $${idx} OR bio ILIKE $${idx})`; params.push(`%${search}%`); idx++; }
  sql += ' ORDER BY id ASC';
  if (limit) { sql += ` LIMIT $${idx++}`; params.push(parseInt(limit)); }
  if (offset) { sql += ` OFFSET $${idx++}`; params.push(parseInt(offset)); }

  const result = await query(sql, params);
  return result.rows;
}

export async function getMakeupArtistById(artistId) {
  const result = await query('SELECT * FROM makeup_artists WHERE artist_id = $1', [artistId]);
  return result.rows[0] || null;
}

export async function getMakeupSpecialties() {
  const result = await query('SELECT DISTINCT specialty FROM makeup_artists ORDER BY specialty');
  return ['All', ...result.rows.map((r) => r.specialty)];
}

export async function getMakeupLocations() {
  const result = await query('SELECT DISTINCT location FROM makeup_artists ORDER BY location');
  return ['All', ...result.rows.map((r) => r.location)];
}

export async function bulkInsertMakeupArtists(items) {
  const client = (await import('../config/db.js')).default;
  const conn = await client.connect();
  try {
    await conn.query('BEGIN');
    for (const m of items) {
      await conn.query(
        `INSERT INTO makeup_artists (artist_id, name, specialty, location, price, rating, reviews, experience, image, services, badge, bio, available_dates)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
         ON CONFLICT (artist_id) DO NOTHING`,
        [m.id, m.name, m.specialty, m.location, m.price, m.rating, m.reviews, m.experience, m.image, JSON.stringify(m.services), m.badge, m.bio, JSON.stringify(m.available)]
      );
    }
    await conn.query('COMMIT');
  } catch (err) { await conn.query('ROLLBACK'); throw err; }
  finally { conn.release(); }
}
