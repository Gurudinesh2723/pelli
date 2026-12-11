import { useState, useEffect, useMemo } from 'react';
import { womenProducts, womenCategories } from '../data/womenProducts';
import ProductCard from '../components/ui/ProductCard';
import { Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { mergeApi } from '../data/mergeApi';

const ITEMS_PER_PAGE = 16;

export default function WomenSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBrand, setActiveBrand] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState(womenProducts);
  const [categories, setCategories] = useState(womenCategories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dataRes, catRes] = await Promise.all([
          fetch('/api/products?section=women'),
          fetch('/api/products/categories?section=women'),
        ]);
        const dataJson = await dataRes.json();
        const catJson = await catRes.json();
        if (dataJson.success && dataJson.products?.length) setProducts(mergeApi(dataJson.products, womenProducts));
        if (catJson.success && catJson.categories?.length) setCategories(catJson.categories);
      } catch (err) {
        console.error('Failed to fetch women products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Extract unique brands from products
  const brands = useMemo(() => {
    const brandSet = new Set();
    const source = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
    source.forEach(p => { if (p.brand) brandSet.add(p.brand); });
    return ['All', ...Array.from(brandSet).sort()];
  }, [products, activeCategory]);

  // Reset page & brand when category changes
  useEffect(() => { setCurrentPage(1); setActiveBrand('All'); }, [activeCategory]);
  useEffect(() => { setCurrentPage(1); }, [activeBrand, sortBy]);

  let filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
  if (activeBrand !== 'All') filtered = filtered.filter(p => p.brand === activeBrand);

  if (sortBy === 'low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  // Pagination
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedItems = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb"><a href="/">Home</a> / <span>Bridal Collection</span></div>
          <h1>👰 Bridal Collection</h1>
          <p>Discover stunning bridal wear — lehengas, sarees, gowns, and accessories for your special day.</p>
        </div>
      </div>
      <div className="container" style={{ paddingBottom: '80px' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '60px 0', gap: '12px' }}>
            <Loader2 size={24} style={{ animation: 'spin 1s linear infinite' }} />
            <span style={{ color: 'var(--text-muted)' }}>Loading bridal collection...</span>
          </div>
        ) : (
          <>
            {/* Category tabs */}
            <div className="tabs">
              {categories.map(cat => (
                <button key={cat} className={`tab ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>
                  {cat}
                </button>
              ))}
            </div>

            {/* Filters row: Brand + Sort */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {brands.length > 2 && (
                  <>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Brand:</label>
                    <select
                      value={activeBrand}
                      onChange={e => setActiveBrand(e.target.value)}
                      style={{
                        padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600,
                        border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
                        fontFamily: 'var(--font-body)', cursor: 'pointer', minWidth: '180px',
                        borderColor: activeBrand !== 'All' ? 'var(--primary)' : 'var(--border)',
                      }}
                    >
                      {brands.map(brand => (
                        <option key={brand} value={brand}>{brand === 'All' ? 'All Brands' : brand}</option>
                      ))}
                    </select>
                    {activeBrand !== 'All' && (
                      <button onClick={() => setActiveBrand('All')} style={{
                        padding: '5px 12px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 600,
                        border: '1px solid var(--primary)', background: 'transparent', color: 'var(--primary)',
                        cursor: 'pointer', transition: 'all 0.2s ease',
                      }}>✕ Clear</button>
                    )}
                  </>
                )}
              </div>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
                padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border)',
                background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.85rem'
              }}>
                <option value="popular">Most Popular</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.9rem' }}>
              {filtered.length} products found
              {totalPages > 1 && <span style={{ fontSize: '0.85rem', marginLeft: '8px' }}>(Page {currentPage} of {totalPages})</span>}
            </p>

            <div className="grid-4">
              {paginatedItems.map(product => <ProductCard key={product.id || product.product_id} product={product} />)}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '48px', flexWrap: 'wrap' }}>
                <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '10px 16px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', opacity: currentPage === 1 ? 0.4 : 1, transition: 'all 0.2s ease' }}>
                  <ChevronLeft size={16} /> Prev
                </button>
                {getPageNumbers()[0] > 1 && (
                  <>
                    <button onClick={() => goToPage(1)} style={{ width: '40px', height: '40px', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer' }}>1</button>
                    {getPageNumbers()[0] > 2 && <span style={{ color: 'var(--text-muted)', padding: '0 4px' }}>...</span>}
                  </>
                )}
                {getPageNumbers().map(page => (
                  <button key={page} onClick={() => goToPage(page)} style={{
                    width: '40px', height: '40px', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 700,
                    border: currentPage === page ? '2px solid var(--primary)' : '1px solid var(--border)',
                    background: currentPage === page ? 'var(--primary)' : 'var(--surface)',
                    color: currentPage === page ? 'white' : 'var(--text)',
                    cursor: 'pointer', transition: 'all 0.2s ease',
                    boxShadow: currentPage === page ? '0 4px 12px rgba(139,26,43,0.3)' : 'none',
                  }}>{page}</button>
                ))}
                {getPageNumbers()[getPageNumbers().length - 1] < totalPages && (
                  <>
                    {getPageNumbers()[getPageNumbers().length - 1] < totalPages - 1 && <span style={{ color: 'var(--text-muted)', padding: '0 4px' }}>...</span>}
                    <button onClick={() => goToPage(totalPages)} style={{ width: '40px', height: '40px', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer' }}>{totalPages}</button>
                  </>
                )}
                <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '10px 16px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', opacity: currentPage === totalPages ? 0.4 : 1, transition: 'all 0.2s ease' }}>
                  Next <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
