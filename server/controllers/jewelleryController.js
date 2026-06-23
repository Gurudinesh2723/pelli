import { getJewellery, getJewelleryById, getJewelleryCategories, getJewelleryTypes } from '../models/Jewellery.js';

export const listJewellery = async (req, res) => {
  try {
    const items = await getJewellery(req.query);
    res.json({ success: true, count: items.length, jewellery: items });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch jewellery.' });
  }
};

export const getJewelleryItem = async (req, res) => {
  try {
    const item = await getJewelleryById(req.params.id);
    if (!item) return res.status(404).json({ success: false, error: 'Item not found.' });
    res.json({ success: true, jewellery: item });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch item.' });
  }
};

export const listJewelleryCategories = async (req, res) => {
  try {
    const categories = await getJewelleryCategories();
    const types = await getJewelleryTypes();
    res.json({ success: true, categories, types });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch categories.' });
  }
};
