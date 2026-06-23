import { query } from '../config/db.js';

// ──── Upsert user (insert or update login) ────
export async function upsertUser({ name, email, type = 'registered' }) {
  const existing = await query('SELECT * FROM users WHERE email = $1', [email]);
  if (existing.rows.length > 0) {
    await query(
      'UPDATE users SET last_login = NOW(), login_count = login_count + 1 WHERE email = $1',
      [email]
    );
    return { ...existing.rows[0], updated: true };
  }
  const userId = `USR-${Date.now()}`;
  const result = await query(
    'INSERT INTO users (user_id, name, email, type) VALUES ($1, $2, $3, $4) RETURNING *',
    [userId, name || 'Guest', email, type]
  );
  return { ...result.rows[0], isNew: true };
}

// ──── Get all users ────
export async function getAllUsers() {
  const result = await query('SELECT * FROM users ORDER BY created_at DESC');
  const users = result.rows;
  return {
    total: users.length,
    registered: users.filter((u) => u.type === 'registered').length,
    demo: users.filter((u) => u.type === 'demo').length,
    users,
  };
}
