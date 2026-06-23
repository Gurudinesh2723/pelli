import { query } from '../config/db.js';

// ──── Get all products (with optional filters) ────
export async function getProducts({ section, category, search, limit, offset }) {
  let sql = 'SELECT * FROM products WHERE 1=1';
  const params = [];
  let idx = 1;

  if (section) {
    sql += ` AND section = $${idx++}`;
    params.push(section);
  }
  if (category && category !== 'All') {
    sql += ` AND category = $${idx++}`;
    params.push(category);
  }
  if (search) {
    sql += ` AND (name ILIKE $${idx} OR brand ILIKE $${idx} OR description ILIKE $${idx})`;
    params.push(`%${search}%`);
    idx++;
  }

  sql += ' ORDER BY id ASC';

  if (limit) {
    sql += ` LIMIT $${idx++}`;
    params.push(parseInt(limit));
  }
  if (offset) {
    sql += ` OFFSET $${idx++}`;
    params.push(parseInt(offset));
  }

  const result = await query(sql, params);
  return result.rows;
}

// ──── Get product by ID ────
export async function getProductById(productId) {
  const result = await query('SELECT * FROM products WHERE product_id = $1', [productId]);
  return result.rows[0] || null;
}

// ──── Get product categories for a section ────
export async function getProductCategories(section) {
  const result = await query(
    'SELECT DISTINCT category FROM products WHERE section = $1 ORDER BY category',
    [section]
  );
  return ['All', ...result.rows.map((r) => r.category)];
}

// ──── Bulk insert products ────
export async function bulkInsertProducts(products) {
  const client = (await import('../config/db.js')).default;
  const conn = await client.connect();
  try {
    await conn.query('BEGIN');
    for (const p of products) {
      await conn.query(
        `INSERT INTO products (product_id, name, brand, category, section, price, original_price, discount, rating, reviews, image, color, sizes, badge, description)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
         ON CONFLICT (product_id) DO NOTHING`,
        [p.id, p.name, p.brand, p.category, p.section, p.price, p.originalPrice, p.discount, p.rating, p.reviews, p.image, p.color, JSON.stringify(p.sizes), p.badge, p.description]
      );
    }
    await conn.query('COMMIT');
  } catch (err) {
    await conn.query('ROLLBACK');
    throw err;
  } finally {
    conn.release();
  }
}
