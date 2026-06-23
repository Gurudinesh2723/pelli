import { query } from '../config/db.js';

/**
 * Creates a generic model for service-type tables
 * (caterers, decorators, entertainers, photographers, hotels, vehicles, gifts, rentals, premarriage_packages)
 * They all share the same structure: id, _id, name, category, price, rating, reviews, location, image, features, description
 */
export function createServiceModel(tableName, idColumn) {
  return {
    async getAll({ category, location, search, limit, offset } = {}) {
      let sql = `SELECT * FROM ${tableName} WHERE 1=1`;
      const params = [];
      let idx = 1;

      if (category && category !== 'All') { sql += ` AND category = $${idx++}`; params.push(category); }
      if (location && location !== 'All') { sql += ` AND location = $${idx++}`; params.push(location); }
      if (search) { sql += ` AND (name ILIKE $${idx} OR description ILIKE $${idx})`; params.push(`%${search}%`); idx++; }
      sql += ' ORDER BY id ASC';
      if (limit) { sql += ` LIMIT $${idx++}`; params.push(parseInt(limit)); }
      if (offset) { sql += ` OFFSET $${idx++}`; params.push(parseInt(offset)); }

      const result = await query(sql, params);
      return result.rows;
    },

    async getById(itemId) {
      const result = await query(`SELECT * FROM ${tableName} WHERE ${idColumn} = $1`, [itemId]);
      return result.rows[0] || null;
    },

    async getCategories() {
      const result = await query(`SELECT DISTINCT category FROM ${tableName} ORDER BY category`);
      return ['All', ...result.rows.map((r) => r.category)];
    },

    async getLocations() {
      const result = await query(`SELECT DISTINCT location FROM ${tableName} ORDER BY location`);
      return ['All', ...result.rows.map((r) => r.location)];
    },

    async bulkInsert(items, extraColumns = []) {
      const client = (await import('../config/db.js')).default;
      const conn = await client.connect();
      try {
        await conn.query('BEGIN');
        for (const item of items) {
          const baseCols = [idColumn, 'name', 'category', 'price', 'rating', 'reviews', 'location', 'image', 'features', 'description'];
          const baseVals = [
            item.id, item.name, item.category, item.price, item.rating, item.reviews,
            item.location, item.image, JSON.stringify(item.features || []), item.description,
          ];

          // Add extra columns if present
          const allCols = [...baseCols, ...extraColumns];
          const allVals = [...baseVals];
          for (const col of extraColumns) {
            allVals.push(item[col] || null);
          }

          const placeholders = allCols.map((_, i) => `$${i + 1}`).join(',');
          await conn.query(
            `INSERT INTO ${tableName} (${allCols.join(',')}) VALUES (${placeholders}) ON CONFLICT (${idColumn}) DO NOTHING`,
            allVals
          );
        }
        await conn.query('COMMIT');
      } catch (err) { await conn.query('ROLLBACK'); throw err; }
      finally { conn.release(); }
    },
  };
}
