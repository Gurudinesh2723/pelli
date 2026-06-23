import { getProducts, getProductById, getProductCategories } from '../models/Product.js';

// GET /api/products?section=men&category=Sherwani&search=gold&limit=50&offset=0
export const listProducts = async (req, res) => {
  try {
    const products = await getProducts(req.query);
    res.json({ success: true, count: products.length, products });
  } catch (err) {
    console.error('Products fetch error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch products.' });
  }
};

// GET /api/products/categories?section=men
export const listProductCategories = async (req, res) => {
  try {
    const { section } = req.query;
    const categories = await getProductCategories(section || 'men');
    res.json({ success: true, categories });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch categories.' });
  }
};

// GET /api/products/:id
export const getProduct = async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) return res.status(404).json({ success: false, error: 'Product not found.' });
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch product.' });
  }
};
