import { useState, useEffect } from 'react';
import { menProducts, menCategories } from '../data/menProducts';
import ProductCard from '../components/ui/ProductCard';
import { Loader2 } from 'lucide-react';

export default function MenSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [products, setProducts] = useState(menProducts);
  const [categories, setCategories] = useState(menCategories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dataRes, catRes] = await Promise.all([
          fetch('/api/products?section=men'),
          fetch('/api/products/categories?section=men'),
        ]);
        const dataJson = await dataRes.json();
        const catJson = await catRes.json();
        if (dataJson.success && dataJson.products?.length) setProducts(dataJson.products);
        if (catJson.success && catJson.categories?.length) setCategories(catJson.categories);
      } catch (err) {
        console.error('Failed to fetch men products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  let filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);

  if (sortBy === 'low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb"><a href="/">Home</a> / <span>Groom Collection</span></div>
          <h1>🤵 Groom&apos;s Collection</h1>
          <p>Find the perfect wedding outfit for the groom — from traditional sherwanis to modern suits.</p>
        </div>
      </div>
      <div className="container" style={{ paddingBottom: '80px' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '60px 0', gap: '12px' }}>
            <Loader2 size={24} style={{ animation: 'spin 1s linear infinite' }} />
            <span style={{ color: 'var(--text-muted)' }}>Loading groom collection...</span>
          </div>
        ) : (
          <>
            <div className="tabs">
              {categories.map(cat => (
                <button key={cat} className={`tab ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>
                  {cat}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <p style={{ color: 'var(--text-muted)' }}>{filtered.length} products found</p>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
                padding: '8px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)',
                background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)'
              }}>
                <option value="popular">Most Popular</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            <div className="grid-4">
              {filtered.map(product => <ProductCard key={product.id || product.product_id} product={product} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
