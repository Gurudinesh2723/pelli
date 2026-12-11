import { useState, useEffect } from 'react';
import { Star, MapPin, Phone, ChevronRight, ChevronLeft, ShoppingBag, Check, Loader2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { mergeApi } from '../../data/mergeApi';

const ITEMS_PER_PAGE = 9;

export default function ServicePage({ title, subtitle, emoji, items: staticItems, categories: staticCategories, apiEndpoint, priceLabel = 'Starting at', priceUnit = '' }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sort, setSort] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState(null);

  // Dynamic data state
  const [items, setItems] = useState(staticItems || []);
  const [categories, setCategories] = useState(staticCategories || ['All']);
  const [loading, setLoading] = useState(!!apiEndpoint);
  const [error, setError] = useState(null);

  // Fetch data from API if apiEndpoint is provided
  useEffect(() => {
    if (!apiEndpoint) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [dataRes, catRes] = await Promise.all([
          fetch(`/api/${apiEndpoint}`),
          fetch(`/api/${apiEndpoint}/categories`),
        ]);
        const dataJson = await dataRes.json();
        const catJson = await catRes.json();

        if (dataJson.success) {
          // The response key varies — find the array
          const dataKey = Object.keys(dataJson).find(k => Array.isArray(dataJson[k]));
          setItems(dataKey ? mergeApi(dataJson[dataKey], staticItems || []) : (staticItems || []));
        }
        if (catJson.success && catJson.categories) {
          setCategories(catJson.categories);
        }
      } catch (err) {
        console.error(`Failed to fetch ${apiEndpoint}:`, err);
        setError('Failed to load data. Using cached data if available.');
        // Fall back to static data if provided
        if (staticItems) setItems(staticItems);
        if (staticCategories) setCategories(staticCategories);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [apiEndpoint]);

  // Reset to page 1 when category or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, sort]);

  let filtered = activeCategory === 'All' ? items : items.filter(i => i.category === activeCategory);
  if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

  // Pagination calculations
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  const handleBook = (item) => {
    addItem({
      id: item.id || item[Object.keys(item).find(k => k.endsWith('_id'))] || item.id,
      name: item.name,
      price: parseFloat(item.price),
      image: item.image,
      category: item.category,
      selectedSize: 'Service Booking',
    }, 1);
    setAddedId(item.id || item[Object.keys(item).find(k => k.endsWith('_id'))]);
    setTimeout(() => setAddedId(null), 1200);
  };

  // Get the display ID for an item (handles both frontend id and DB _id formats)
  const getItemId = (item) => item.id || item.caterer_id || item.decorator_id || item.entertainer_id || item.photographer_id || item.hotel_id || item.vehicle_id || item.gift_id || item.rental_id || item.package_id;

  return (
    <div className="page-container">
      <div className="section-hero" style={{ textAlign: 'center', padding: '48px 24px 32px' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Home / {title}</p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginTop: '8px' }}>
          <span style={{ fontSize: '2.2rem', marginRight: '12px' }}>{emoji}</span>{title}
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '12px auto 0' }}>{subtitle}</p>
      </div>

      <div className="container" style={{ padding: '0 24px 60px' }}>
        {/* Loading state */}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '60px 0', gap: '12px' }}>
            <Loader2 size={24} style={{ animation: 'spin 1s linear infinite' }} />
            <span style={{ color: 'var(--text-muted)' }}>Loading {title.toLowerCase()}...</span>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg-alt)', borderRadius: '8px', marginBottom: '24px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            ⚠️ {error}
          </div>
        )}

        {!loading && (
          <>
            {/* Category filter tabs */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '24px' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : ''}`}
                  style={{
                    background: activeCategory === cat ? '' : 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '20px', padding: '6px 18px', fontSize: '0.85rem',
                  }}
                  onClick={() => setActiveCategory(cat)}
                >{cat}</button>
              ))}
            </div>

            {/* Sort + count */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <span style={{ color: 'var(--text-muted)' }}>
                {filtered.length} services found
                {totalPages > 1 && <span style={{ marginLeft: '8px', fontSize: '0.85rem' }}>(Page {currentPage} of {totalPages})</span>}
              </span>
              <select
                value={sort} onChange={e => setSort(e.target.value)}
                style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontSize: '0.85rem' }}
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

            {/* Service cards grid */}
            <div className="grid-3" style={{ gap: '24px' }}>
              {paginatedItems.map(item => {
                const itemId = getItemId(item);
                return (
                  <div key={itemId} className="card" style={{ overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
                  >
                    {/* Image header */}
                    <div style={{
                      background: 'linear-gradient(135deg, var(--bg-alt), var(--surface))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      aspectRatio: '16/9', overflow: 'hidden', position: 'relative',
                    }}>
                      {item.image && (item.image.startsWith('http') || item.image.startsWith('/')) ? (
                        <img src={item.image} alt={item.name} loading="lazy" style={{
                          width: '100%', height: '100%', objectFit: 'cover',
                          transition: 'transform 0.5s ease',
                        }} onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
                           onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                      ) : (
                        <span style={{ fontSize: '4rem' }}>{item.image}</span>
                      )}
                    </div>

                    <div style={{ padding: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <div>
                          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--primary)', fontWeight: 700 }}>{item.category}</span>
                          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginTop: '4px' }}>{item.name}</h3>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-alt)', padding: '4px 10px', borderRadius: '6px' }}>
                          <Star size={13} fill="var(--accent)" stroke="var(--accent)" />
                          <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{item.rating}</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '6px' }}>
                        <MapPin size={13} /> {item.location}
                        <span style={{ marginLeft: 'auto' }}>({item.reviews} reviews)</span>
                      </div>

                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '10px', lineHeight: 1.5 }}>{item.description}</p>

                      {/* Features */}
                      {item.features && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '12px' }}>
                          {(Array.isArray(item.features) ? item.features : []).map((f, i) => (
                            <span key={i} style={{
                              fontSize: '0.72rem', padding: '3px 10px', borderRadius: '12px',
                              background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600,
                            }}>{f}</span>
                          ))}
                        </div>
                      )}

                      {/* Price + CTA */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                        <div>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{priceLabel}</span>
                          <p style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--primary)' }}>₹{parseFloat(item.price).toLocaleString()}{priceUnit}</p>
                        </div>
                        <button
                          className="btn btn-primary btn-sm"
                          style={{ display: 'flex', alignItems: 'center', gap: '4px', minWidth: '110px', justifyContent: 'center' }}
                          onClick={() => handleBook(item)}
                        >
                          {addedId === itemId ? (
                            <><Check size={16} /> Added!</>
                          ) : (
                            <><ShoppingBag size={14} /> Book Now</>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                gap: '8px', marginTop: '48px', flexWrap: 'wrap',
              }}>
                {/* Previous button */}
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    padding: '10px 16px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600,
                    border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                    opacity: currentPage === 1 ? 0.4 : 1,
                    transition: 'all 0.2s ease',
                  }}
                >
                  <ChevronLeft size={16} /> Prev
                </button>

                {/* First page + ellipsis */}
                {getPageNumbers()[0] > 1 && (
                  <>
                    <button onClick={() => goToPage(1)} style={{
                      width: '40px', height: '40px', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 600,
                      border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
                      cursor: 'pointer', transition: 'all 0.2s ease',
                    }}>1</button>
                    {getPageNumbers()[0] > 2 && (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', padding: '0 4px' }}>...</span>
                    )}
                  </>
                )}

                {/* Page numbers */}
                {getPageNumbers().map(page => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    style={{
                      width: '40px', height: '40px', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 700,
                      border: currentPage === page ? '2px solid var(--primary)' : '1px solid var(--border)',
                      background: currentPage === page ? 'var(--primary)' : 'var(--surface)',
                      color: currentPage === page ? 'white' : 'var(--text)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: currentPage === page ? '0 4px 12px rgba(139,26,43,0.3)' : 'none',
                    }}
                  >{page}</button>
                ))}

                {/* Last page + ellipsis */}
                {getPageNumbers()[getPageNumbers().length - 1] < totalPages && (
                  <>
                    {getPageNumbers()[getPageNumbers().length - 1] < totalPages - 1 && (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', padding: '0 4px' }}>...</span>
                    )}
                    <button onClick={() => goToPage(totalPages)} style={{
                      width: '40px', height: '40px', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 600,
                      border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
                      cursor: 'pointer', transition: 'all 0.2s ease',
                    }}>{totalPages}</button>
                  </>
                )}

                {/* Next button */}
                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    padding: '10px 16px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600,
                    border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                    opacity: currentPage === totalPages ? 0.4 : 1,
                    transition: 'all 0.2s ease',
                  }}
                >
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
