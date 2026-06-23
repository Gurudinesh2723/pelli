import { query } from '../config/db.js';

export async function getJewellery({ category, type, search, limit, offset }) {
  let sql = 'SELECT * FROM jewellery WHERE 1=1';
  const params = [];
  let idx = 1;

  if (category && category !== 'All') { sql += ` AND category = $${idx++}`; params.push(category); }
  if (type && type !== 'All') { sql += ` AND type = $${idx++}`; params.push(type); }
  if (search) { sql += ` AND (name ILIKE $${idx} OR description ILIKE $${idx})`; params.push(`%${search}%`); idx++; }
  sql += ' ORDER BY id ASC';
  if (limit) { sql += ` LIMIT $${idx++}`; params.push(parseInt(limit)); }
  if (offset) { sql += ` OFFSET $${idx++}`; params.push(parseInt(offset)); }

  const result = await query(sql, params);
  return result.rows;
}

export async function getJewelleryById(jewelleryId) {
  const result = await query('SELECT * FROM jewellery WHERE jewellery_id = $1', [jewelleryId]);
  return result.rows[0] || null;
}

export async function getJewelleryCategories() {
  const result = await query('SELECT DISTINCT category FROM jewellery ORDER BY category');
  return ['All', ...result.rows.map((r) => r.category)];
}

export async function getJewelleryTypes() {
  const result = await query('SELECT DISTINCT type FROM jewellery ORDER BY type');
  return ['All', ...result.rows.map((r) => r.type)];
}

export async function bulkInsertJewellery(items) {
  const client = (await import('../config/db.js')).default;
  const conn = await client.connect();
  try {
    await conn.query('BEGIN');
    for (const j of items) {
      await conn.query(
        `INSERT INTO jewellery (jewellery_id, name, category, type, price, original_price, weight, karat, rating, reviews, image, badge, description)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
         ON CONFLICT (jewellery_id) DO NOTHING`,
        [j.id, j.name, j.category, j.type, j.price, j.originalPrice, j.weight, j.karat, j.rating, j.reviews, j.image, j.badge, j.description]
      );
    }
    await conn.query('COMMIT');
  } catch (err) { await conn.query('ROLLBACK'); throw err; }
  finally { conn.release(); }
}
