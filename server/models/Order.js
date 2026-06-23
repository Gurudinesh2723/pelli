import { query } from '../config/db.js';

// ──── Save order ────
export async function saveOrder({ orderId, email, name, items, total, shipping }) {
  const result = await query(
    'INSERT INTO orders (order_id, user_email, user_name, items, total, shipping) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [orderId, email, name || 'Guest', JSON.stringify(items), total, JSON.stringify(shipping || {})]
  );
  return result.rows[0];
}

// ──── Get orders by email ────
export async function getOrdersByEmail(email) {
  const result = await query(
    'SELECT * FROM orders WHERE user_email = $1 ORDER BY placed_at DESC',
    [email]
  );
  return result.rows;
}

// ──── Get all orders (admin) ────
export async function getAllOrders() {
  const result = await query('SELECT * FROM orders ORDER BY placed_at DESC');
  const orders = result.rows;
  const totalRevenue = orders.reduce((sum, o) => sum + parseFloat(o.total || 0), 0);
  return { total: orders.length, totalRevenue, orders };
}
