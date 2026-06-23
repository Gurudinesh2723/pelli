import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Client } = pg;

async function setup() {
  // Connect to default 'postgres' database to create our database
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 5432,
    database: 'postgres',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
  });

  try {
    await client.connect();
    console.log('Connected to PostgreSQL.');

    // Check if 'vivaha' database exists
    const result = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = 'vivaha'"
    );

    if (result.rows.length === 0) {
      await client.query('CREATE DATABASE vivaha');
      console.log('✅ Database "vivaha" created!');
    } else {
      console.log('✅ Database "vivaha" already exists.');
    }
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    await client.end();
  }
}

setup();
