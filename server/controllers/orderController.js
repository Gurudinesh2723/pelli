import { saveOrder, getOrdersByEmail, getAllOrders } from '../models/Order.js';

// Save order
export const createOrder = async (req, res) => {
  const { email, name, orderId, items, total, shipping } = req.body;
  if (!email || !items || !orderId) {
    return res.status(400).json({ success: false, error: 'Missing order data.' });
  }

  try {
    const order = await saveOrder({
      orderId, email, name,
      items: items.map(item => ({
        name: item.name, price: item.price, quantity: item.quantity || 1,
        size: item.selectedSize || 'N/A', category: item.category || 'General',
      })),
      total, shipping,
    });
    console.log(`📦 Order ${orderId} placed by ${email} — ₹${total?.toLocaleString()}`);
    res.json({ success: true, order });
  } catch (err) {
    console.error('Order save error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to save order.' });
  }
};

// Get orders for a user
export const getUserOrders = async (req, res) => {
  try {
    const orders = await getOrdersByEmail(req.params.email);
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Database error.' });
  }
};

// Admin — all orders
export const listAllOrders = async (req, res) => {
  try {
    const data = await getAllOrders();
    res.json({ success: true, ...data });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Database error.' });
  }
};
