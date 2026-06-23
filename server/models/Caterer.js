import { createServiceModel } from './ServiceModel.js';

const CatererModel = createServiceModel('caterers', 'caterer_id');

// Export with extra cuisine column support
export const getCaterers = CatererModel.getAll;
export const getCatererById = CatererModel.getById;
export const getCateringCategories = CatererModel.getCategories;
export const bulkInsertCaterers = async (items) => {
  const client = (await import('../config/db.js')).default;
  const conn = await client.connect();
  try {
    await conn.query('BEGIN');
    for (const c of items) {
      await conn.query(
        `INSERT INTO caterers (caterer_id, name, category, price, rating, reviews, location, image, features, cuisine, description)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
         ON CONFLICT (caterer_id) DO NOTHING`,
        [c.id, c.name, c.category, c.price, c.rating, c.reviews, c.location, c.image, JSON.stringify(c.features), c.cuisine, c.description]
      );
    }
    await conn.query('COMMIT');
  } catch (err) { await conn.query('ROLLBACK'); throw err; }
  finally { conn.release(); }
};
