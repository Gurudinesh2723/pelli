import { upsertUser, getAllUsers } from '../models/User.js';

// Register user (after OTP verification)
export const registerUser = async (req, res) => {
  const { name, email, type } = req.body;
  if (!email) return res.status(400).json({ success: false, error: 'Email required.' });

  try {
    const user = await upsertUser({ name, email, type: type || 'registered' });
    console.log(`👤 ${user.isNew ? 'New' : 'Returning'} ${type || 'registered'} user: ${email}`);
    res.json({ success: true, user });
  } catch (err) {
    console.error('User register error:', err.message);
    res.status(500).json({ success: false, error: 'Database error.' });
  }
};

// Track login
export const loginUser = async (req, res) => {
  const { email, type } = req.body;
  if (!email) return res.status(400).json({ success: false, error: 'Email required.' });

  try {
    const name = type === 'demo' ? 'Demo User' : email.split('@')[0];
    await upsertUser({ name, email, type: type || 'registered' });
    console.log(`🔑 Login: ${email} (${type || 'registered'})`);
    res.json({ success: true });
  } catch (err) {
    console.error('Login track error:', err.message);
    res.status(500).json({ success: false, error: 'Database error.' });
  }
};

// Admin — all users
export const listAllUsers = async (req, res) => {
  try {
    const data = await getAllUsers();
    res.json({ success: true, ...data });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Database error.' });
  }
};
