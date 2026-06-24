import { useState, useEffect, useMemo } from 'react';
import {
  gifts as staticItems, giftCategories, giftPriceRanges, giftQuantityRanges,
  giftCustomOptions, giftTypeOptions, giftQuickTabs,
} from '../data/gifts';
import { Star, ShoppingBag, Check, ChevronLeft, ChevronRight, Filter, X, Package, Gift } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ITEMS_PER_PAGE = 9;
const MAIN_CAT_COUNT = 5;

export default function Gifts() {
  // Filter states
  const [activeCategory, setActiveCategory] = useState('All');
  const [sort, setSort] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState(null);

  const [activeGiftType, setActiveGiftType] = useState('All');
  const [activePriceRange, setActivePriceRange] = useState('All');
  const [activeQuantityRange, setActiveQuantityRange] = useState('All');
  const [activeCustomOption, setActiveCustomOption] = useState('All');
  const [activeQuickTab, setActiveQuickTab] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [showMoreCats, setShowMoreCats] = useState(false);

  // Data states
  const [items, setItems] = useState(staticItems);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch from API
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/gifts');
        const json = await res.json();
        if (json.success) {
          const dataKey = Object.keys(json).find(k => Array.isArray(json[k]));
          if (dataKey && json[dataKey].length) setItems(json[dataKey]);
        }
      } catch (err) {
        console.error('Failed to fetch gifts:', err);
        setError('browse');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Reset page on filter change
  useEffect(() => { setCurrentPage(1); }, [activeCategory, sort, activeGiftType, activePriceRange, activeQuantityRange, activeCustomOption, activeQuickTab]);

  // Main & overflow categories — PRESERVED, show first 5 on main row, rest in dropdown
  const mainCategories = giftCategories.slice(0, MAIN_CAT_COUNT);
  const overflowCategories = giftCategories.slice(MAIN_CAT_COUNT);

  // Filter logic
  let filtered = items;
  if (activeCategory !== 'All') filtered = filtered.filter(i => i.category === activeCategory);
  if (activeGiftType !== 'All') filtered = filtered.filter(i => i.giftType === activeGiftType);
  if (activePriceRange !== 'All') {
    const range = giftPriceRanges.find(r => r.label === activePriceRange);
    if (range) filtered = filtered.filter(i => i.price >= range.min && i.price < range.max);
  }
  if (activeQuantityRange !== 'All') {
    const range = giftQuantityRanges.find(r => r.label === activeQuantityRange);
    if (range) filtered = filtered.filter(i => i.minOrder >= range.min && i.minOrder < range.max);
  }
  if (activeCustomOption !== 'All') filtered = filtered.filter(i => i.customOptions?.includes(activeCustomOption));

  // Quick tabs
  if (activeQuickTab === 'Trending') filtered = filtered.filter(i => i.badge === 'trending');
  else if (activeQuickTab === 'Premium') filtered = filtered.filter(i => i.tier === 'premium');
  else if (activeQuickTab === 'Budget') filtered = filtered.filter(i => i.tier === 'budget');
  else if (activeQuickTab === 'Most Ordered') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  else if (activeQuickTab === 'Personalized') filtered = filtered.filter(i => i.customizable === true);
  else if (activeQuickTab === 'Eco Friendly') filtered = filtered.filter(i => i.category === 'Eco-Friendly');

  // Sort
  if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

  // Pagination
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedItems = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const goToPage = (page) => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const getPageNumbers = () => {
    const pages = [], maxV = 5;
    let s = Math.max(1, currentPage - Math.floor(maxV / 2));
    let e = Math.min(totalPages, s + maxV - 1);
    if (e - s < maxV - 1) s = Math.max(1, e - maxV + 1);
    for (let i = s; i <= e; i++) pages.push(i);
    return pages;
  };

  const handleOrder = (item) => {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image, category: item.category, selectedSize: 'Gift' }, 1);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const activeFilterCount = [activeGiftType, activePriceRange, activeQuantityRange, activeCustomOption].filter(f => f !== 'All').length;

  const clearAllFilters = () => {
    setActiveCategory('All'); setActiveGiftType('All'); setActivePriceRange('All');
    setActiveQuantityRange('All'); setActiveCustomOption('All'); setActiveQuickTab('All');
    setSort('popular'); setShowMoreCats(false);
  };

  const selectStyle = {
    padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600,
    border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
    fontFamily: 'var(--font-body)', cursor: 'pointer',
  };

  return (
    <div className="page-container">
      <div className="section-hero" style={{ textAlign: 'center', padding: '48px 24px 32px' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Home / Return Gifts & Favors</p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginTop: '8px' }}>
          <span style={{ fontSize: '2.2rem', marginRight: '12px' }}>🎁</span>Return Gifts & Favors
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '12px auto 0' }}>
          Customized gifts, traditional sweets, dry fruit packs, and eco-friendly favors for guests.
        </p>
      </div>

      <div className="container" style={{ padding: '0 24px 60px' }}>
        {/* Category Tabs — PRESERVED, show first 5 on main row, rest in dropdown */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '16px', alignItems: 'center' }}>
          {mainCategories.map(cat => (
            <button key={cat} className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : ''}`}
              style={{ background: activeCategory === cat ? '' : 'var(--surface)', border: '1px solid var(--border)', borderRadius: '20px', padding: '6px 18px', fontSize: '0.85rem' }}
              onClick={() => setActiveCategory(cat)}>{cat}</button>
          ))}
          {overflowCategories.length > 0 && (
            <div style={{ position: 'relative' }}>
              <button onClick={() => setShowMoreCats(!showMoreCats)}
                style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--border)', background: overflowCategories.includes(activeCategory) ? 'var(--primary)' : 'var(--surface)', color: overflowCategories.includes(activeCategory) ? 'white' : 'var(--text)', cursor: 'pointer' }}>
                More ▾
              </button>
              {showMoreCats && (
                <div style={{ position: 'absolute', top: '100%', left: 0, marginTop: '4px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '6px', zIndex: 20, minWidth: '140px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}>
                  {overflowCategories.map(cat => (
                    <button key={cat} onClick={() => { setActiveCategory(cat); setShowMoreCats(false); }}
                      style={{ display: 'block', width: '100%', padding: '6px 12px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: 'none', background: activeCategory === cat ? 'var(--primary)' : 'transparent', color: activeCategory === cat ? 'white' : 'var(--text)', cursor: 'pointer', textAlign: 'left' }}>
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Filter Tabs */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '20px' }}>
          {giftQuickTabs.map(tab => (
            <button key={tab} onClick={() => setActiveQuickTab(tab)}
              style={{ padding: '5px 14px', borderRadius: '16px', fontSize: '0.78rem', fontWeight: 600, border: activeQuickTab === tab ? '1.5px solid var(--primary)' : '1px solid var(--border)', background: activeQuickTab === tab ? 'var(--primary)' : 'transparent', color: activeQuickTab === tab ? 'white' : 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Primary Filter Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Gift Type */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Gift Type:</label>
              <select value={activeGiftType} onChange={e => setActiveGiftType(e.target.value)}
                style={{ ...selectStyle, minWidth: '130px', borderColor: activeGiftType !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {giftTypeOptions.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
              </select>
            </div>
            {/* Filters Button */}
            <button onClick={() => setShowFilters(!showFilters)}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: showFilters ? 'var(--primary)' : 'var(--surface)', color: showFilters ? 'white' : 'var(--text)', cursor: 'pointer' }}>
              <Filter size={14} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
          </div>
          {/* Sort — PRESERVED */}
          <select value={sort} onChange={e => setSort(e.target.value)}
            style={{ ...selectStyle }}>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <div style={{ display: 'flex', gap: '12px', padding: '16px', background: 'var(--bg-alt)', borderRadius: '12px', marginBottom: '16px', flexWrap: 'wrap', alignItems: 'center', border: '1px solid var(--border)' }}>
            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Price:</label>
              <select value={activePriceRange} onChange={e => setActivePriceRange(e.target.value)}
                style={{ ...selectStyle, borderColor: activePriceRange !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {giftPriceRanges.map(r => <option key={r.label} value={r.label}>{r.label}</option>)}
              </select>
            </div>
            {/* Quantity */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Quantity:</label>
              <select value={activeQuantityRange} onChange={e => setActiveQuantityRange(e.target.value)}
                style={{ ...selectStyle, borderColor: activeQuantityRange !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {giftQuantityRanges.map(r => <option key={r.label} value={r.label}>{r.label}</option>)}
              </select>
            </div>
            {/* Customization */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Customization:</label>
              <select value={activeCustomOption} onChange={e => setActiveCustomOption(e.target.value)}
                style={{ ...selectStyle, borderColor: activeCustomOption !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {giftCustomOptions.map(o => <option key={o} value={o}>{o === 'All' ? 'All Options' : o}</option>)}
              </select>
            </div>
            {activeFilterCount > 0 && (
              <button onClick={clearAllFilters}
                style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, border: '1px solid var(--primary)', background: 'transparent', color: 'var(--primary)', cursor: 'pointer' }}>
                <X size={13} /> Clear All
              </button>
            )}
          </div>
        )}

        {/* User-friendly error */}
        {error && (
          <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg-alt)', borderRadius: '8px', marginBottom: '24px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            ✨ Browse our curated gift collection!
          </div>
        )}

        {/* Count + page */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {filtered.length} gifts found
            {totalPages > 1 && <span style={{ marginLeft: '8px', fontSize: '0.85rem' }}>(Page {currentPage} of {totalPages})</span>}
          </span>
          {/* Active filter pills */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {activeGiftType !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeGiftType}</span>}
            {activePriceRange !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activePriceRange}</span>}
            {activeCustomOption !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeCustomOption}</span>}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid-3" style={{ gap: '24px' }}>
          {paginatedItems.map(item => (
            <div key={item.id} className="card" style={{ overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              {/* Image */}
              <div style={{ background: 'linear-gradient(135deg, var(--bg-alt), var(--surface))', display: 'flex', alignItems: 'center', justifyContent: 'center', aspectRatio: '16/9', overflow: 'hidden', position: 'relative' }}>
                {item.image && (item.image.startsWith('http') || item.image.startsWith('/')) ? (
                  <img src={item.image} alt={item.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.08)'} onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                ) : (<span style={{ fontSize: '4rem' }}>{item.image}</span>)}
                {/* Badge top-left */}
                {item.badge && <span style={{ position: 'absolute', top: '8px', left: '8px', padding: '3px 10px', borderRadius: '6px', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', background: item.badge === 'trending' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : item.badge === 'new' ? 'var(--primary)' : 'linear-gradient(135deg, #059669, #047857)', color: 'white' }}>{item.badge}</span>}
                {/* Customizable badge */}
                {item.customizable && <span style={{ position: 'absolute', top: '8px', right: '8px', padding: '3px 10px', borderRadius: '6px', fontSize: '0.68rem', fontWeight: 700, background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)', color: 'white' }}>✨ Customizable</span>}
              </div>

              <div style={{ padding: '20px' }}>
                {/* Category + Name + Rating */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--primary)', fontWeight: 700 }}>{item.category}</span>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginTop: '4px' }}>{item.name}</h3>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-alt)', padding: '4px 10px', borderRadius: '6px' }}>
                    <Star size={13} fill="var(--accent)" stroke="var(--accent)" />
                    <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{item.rating}</span>
                  </div>
                </div>

                {/* Reviews */}
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                  ({item.reviews} reviews)
                </div>

                {/* Info row: minOrder, giftType */}
                <div style={{ display: 'flex', gap: '10px', marginTop: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    <Package size={12} /> Min {item.minOrder} pieces
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    <Gift size={12} /> {item.giftType}
                  </span>
                </div>

                {/* Features tags */}
                {item.features && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                    {item.features.map((f, i) => (
                      <span key={i} style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: '12px', background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600 }}>{f}</span>
                    ))}
                  </div>
                )}

                {/* Indicators: bulkDiscount, deliveryAvailable */}
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                  {item.bulkDiscount && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.68rem', color: '#059669', fontWeight: 600 }}>
                      ✓ Bulk Discount
                    </span>
                  )}
                  {item.deliveryAvailable && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      🚚 Delivery
                    </span>
                  )}
                </div>

                {/* Custom options chips if customizable */}
                {item.customizable && item.customOptions && item.customOptions.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '8px' }}>
                    {item.customOptions.map((opt, i) => (
                      <span key={i} style={{ fontSize: '0.66rem', padding: '2px 8px', borderRadius: '10px', background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(109,40,217,0.1))', color: '#7c3aed', fontWeight: 600, border: '1px solid rgba(139,92,246,0.2)' }}>{opt}</span>
                    ))}
                  </div>
                )}

                {/* Price + CTA */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>From</span>
                    <p style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--primary)' }}>₹{item.price.toLocaleString()}</p>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>per piece</span>
                  </div>
                  <button className="btn btn-primary btn-sm"
                    style={{ display: 'flex', alignItems: 'center', gap: '4px', minWidth: '110px', justifyContent: 'center' }}
                    onClick={() => handleOrder(item)}>
                    {addedId === item.id ? (<><Check size={16} /> Added!</>) : (<><ShoppingBag size={14} /> Order Now</>)}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {paginatedItems.length === 0 && !loading && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>🎁</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>No gifts found</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Try adjusting your filters to see more options.</p>
            <button onClick={clearAllFilters} className="btn btn-primary btn-sm">Clear All Filters</button>
          </div>
        )}

        {/* Pagination — PRESERVED */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '48px', flexWrap: 'wrap' }}>
            <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '10px 16px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', opacity: currentPage === 1 ? 0.4 : 1 }}>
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
                color: currentPage === page ? 'white' : 'var(--text)', cursor: 'pointer',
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
              style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '10px 16px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', opacity: currentPage === totalPages ? 0.4 : 1 }}>
              Next <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
