import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import pool from './config/db.js';
import { getAllUsers } from './models/User.js';
import { getAllOrders } from './models/Order.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3001;

// ──── Initialize database tables from SQL schema ────
async function initDB() {
  const client = await pool.connect();
  try {
    const sqlPath = path.join(__dirname, 'schemas', 'init.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    await client.query(sql);
    console.log('✅ PostgreSQL tables ready');
  } catch (err) {
    console.error('❌ Database init error:', err.message);
    throw err;
  } finally {
    client.release();
  }
}

// ──── Start Server ────
async function startServer() {
  try {
    await initDB();
    app.listen(PORT, async () => {
      console.log(`\n🚀 Vivaha Backend running on http://localhost:${PORT}`);
      console.log(`📧 SMTP: ${process.env.SMTP_USERNAME || 'NOT CONFIGURED'}`);
      try {
        const data = await getAllUsers();
        const orders = await getAllOrders();
        console.log(`👤 Users: ${data.total} (${data.registered} registered, ${data.demo} demo)`);
        console.log(`📦 Orders: ${orders.total} | 💰 Revenue: ₹${orders.totalRevenue.toLocaleString()}\n`);
      } catch (e) {
        console.log('📊 Stats unavailable (run seed script first)\n');
      }
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err.message);
    process.exit(1);
  }
}

startServer();
