import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'vivaha',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
});

// Initialize database tables
export async function initDB() {
  const client = await pool.connect();
  try {
    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        user_id VARCHAR(50) UNIQUE NOT NULL,
        name VARCHAR(200) NOT NULL,
        email VARCHAR(300) UNIQUE NOT NULL,
        type VARCHAR(20) DEFAULT 'registered',
        created_at TIMESTAMP DEFAULT NOW(),
        last_login TIMESTAMP DEFAULT NOW(),
        login_count INTEGER DEFAULT 1
      );
    `);

    // Create orders table
    await client.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        order_id VARCHAR(50) UNIQUE NOT NULL,
        user_email VARCHAR(300) NOT NULL,
        user_name VARCHAR(200),
        items JSONB NOT NULL DEFAULT '[]',
        total NUMERIC(12, 2) DEFAULT 0,
        shipping JSONB DEFAULT '{}',
        status VARCHAR(30) DEFAULT 'confirmed',
        placed_at TIMESTAMP DEFAULT NOW()
      );
    `);

    console.log('✅ PostgreSQL tables ready (users, orders)');
  } catch (err) {
    console.error('❌ Database init error:', err.message);
    throw err;
  } finally {
    client.release();
  }
}

// ──── User Operations ────

export async function upsertUser({ name, email, type = 'registered' }) {
  const existing = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  if (existing.rows.length > 0) {
    // Update last login
    await pool.query(
      'UPDATE users SET last_login = NOW(), login_count = login_count + 1 WHERE email = $1',
      [email]
    );
    return { ...existing.rows[0], updated: true };
  }
  // Insert new user
  const userId = `USR-${Date.now()}`;
  const result = await pool.query(
    'INSERT INTO users (user_id, name, email, type) VALUES ($1, $2, $3, $4) RETURNING *',
    [userId, name || 'Guest', email, type]
  );
  return { ...result.rows[0], isNew: true };
}

export async function getAllUsers() {
  const result = await pool.query('SELECT * FROM users ORDER BY created_at DESC');
  const users = result.rows;
  return {
    total: users.length,
    registered: users.filter(u => u.type === 'registered').length,
    demo: users.filter(u => u.type === 'demo').length,
    users,
  };
}

// ──── Order Operations ────

export async function saveOrder({ orderId, email, name, items, total, shipping }) {
  const result = await pool.query(
    'INSERT INTO orders (order_id, user_email, user_name, items, total, shipping) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [orderId, email, name || 'Guest', JSON.stringify(items), total, JSON.stringify(shipping || {})]
  );
  return result.rows[0];
}

export async function getOrdersByEmail(email) {
  const result = await pool.query(
    'SELECT * FROM orders WHERE user_email = $1 ORDER BY placed_at DESC',
    [email]
  );
  return result.rows;
}

export async function getAllOrders() {
  const result = await pool.query('SELECT * FROM orders ORDER BY placed_at DESC');
  const orders = result.rows;
  const totalRevenue = orders.reduce((sum, o) => sum + parseFloat(o.total || 0), 0);
  return { total: orders.length, totalRevenue, orders };
}

export default pool;
