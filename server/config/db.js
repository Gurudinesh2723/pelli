import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;

// Hosted databases (Neon on Vercel) give one connection string in DATABASE_URL.
// Locally, the separate DB_* variables from .env are used instead.
const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;

const pool = connectionString
  ? new Pool({ connectionString, ssl: { rejectUnauthorized: false }, max: 3 })
  : new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432,
      database: process.env.DB_NAME || 'vivaha',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || '',
    });

pool.on('error', (err) => {
  console.error('❌ PostgreSQL pool error:', err.message);
});

/**
 * Execute a query with parameters
 */
export const query = (text, params) => pool.query(text, params);

/**
 * Get a client from the pool for transactions
 */
export const getClient = () => pool.connect();

export default pool;
