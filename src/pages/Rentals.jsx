import { useState, useEffect, useMemo } from 'react';
import {
  rentals as staticRentals, rentalCategories, rentalOutfitTypes, rentalOccasions,
  rentalDurations, rentalSizes, rentalPriceRanges, rentalQuickTabs,
} from '../data/rentals';
import { Star, MapPin, ShoppingBag, Check, ChevronLeft, ChevronRight, Filter, X, Truck, Package, Sparkles, Calendar } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ITEMS_PER_PAGE = 9;

export default function Rentals() {
  // Existing filter states
  const [activeCategory, setActiveCategory] = useState('All');
  const [sort, setSort] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState(null);

  // New filter states
  const [activeOutfitType, setActiveOutfitType] = useState('All');
  const [activeOccasion, setActiveOccasion] = useState('All');
  const [activeDuration, setActiveDuration] = useState('All');
  const [activeSize, setActiveSize] = useState('All');
  const [activePriceRange, setActivePriceRange] = useState('All');
  const [activeBrand, setActiveBrand] = useState('All');
  const [activeQuickTab, setActiveQuickTab] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [eventDate, setEventDate] = useState('');
  const [showAvailability, setShowAvailability] = useState(false);

  // Data states
  const [items, setItems] = useState(staticRentals);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch from API
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/rentals');
        const json = await res.json();
        if (json.success) {
          const dataKey = Object.keys(json).find(k => Array.isArray(json[k]));
          if (dataKey && json[dataKey].length) setItems(json[dataKey]);
        }
      } catch (err) {
        console.error('Failed to fetch rentals:', err);
        setError('browse');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Reset page on filter change
  useEffect(() => { setCurrentPage(1); }, [activeCategory, sort, activeOutfitType, activeOccasion, activeDuration, activeSize, activePriceRange, activeBrand, activeQuickTab]);

  // Dynamic brands based on category
  const availableBrands = useMemo(() => {
    let source = items;
    if (activeCategory !== 'All') source = source.filter(i => i.category === activeCategory);
    const brandSet = new Set();
    source.forEach(i => { if (i.brand) brandSet.add(i.brand); });
    return ['All', ...Array.from(brandSet).sort()];
  }, [items, activeCategory]);

  // Filter logic
  let filtered = items;
  if (activeCategory !== 'All') filtered = filtered.filter(i => i.category === activeCategory);
  if (activeOutfitType !== 'All') filtered = filtered.filter(i => i.outfitType === activeOutfitType);
  if (activeOccasion !== 'All') filtered = filtered.filter(i => i.occasions?.includes(activeOccasion));
  if (activeDuration !== 'All') filtered = filtered.filter(i => i.rentalDuration === activeDuration);
  if (activeSize !== 'All') filtered = filtered.filter(i => i.availableSizes?.includes(activeSize));
  if (activeBrand !== 'All') filtered = filtered.filter(i => i.brand === activeBrand);
  if (activePriceRange !== 'All') {
    const range = rentalPriceRanges.find(r => r.label === activePriceRange);
    if (range) filtered = filtered.filter(i => i.price >= range.min && i.price < range.max);
  }
  // Quick tabs
  if (activeQuickTab === 'Trending') filtered = filtered.filter(i => i.badge === 'trending' || i.tier === 'trending');
  else if (activeQuickTab === 'Designer') filtered = filtered.filter(i => i.tier === 'designer');
  else if (activeQuickTab === 'Luxury') filtered = filtered.filter(i => i.tier === 'luxury');
  else if (activeQuickTab === 'Budget') filtered = filtered.filter(i => i.tier === 'budget');
  else if (activeQuickTab === 'New Arrivals') filtered = filtered.filter(i => i.badge === 'new');
  else if (activeQuickTab === 'Most Rented') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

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

  const handleBook = (item) => {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image, category: item.category, selectedSize: 'Rental' }, 1);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const activeFilterCount = [activeOutfitType, activeOccasion, activeDuration, activeSize, activePriceRange, activeBrand].filter(f => f !== 'All').length;

  const clearAllFilters = () => {
    setActiveCategory('All'); setActiveOutfitType('All'); setActiveOccasion('All');
    setActiveDuration('All'); setActiveSize('All'); setActivePriceRange('All');
    setActiveBrand('All'); setActiveQuickTab('All'); setSort('popular');
  };

  const selectStyle = {
    padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600,
    border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
    fontFamily: 'var(--font-body)', cursor: 'pointer',
  };

  return (
    <div className="page-container">
      <div className="section-hero" style={{ textAlign: 'center', padding: '48px 24px 32px' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Home / Clothing Rentals</p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginTop: '8px' }}>
          <span style={{ fontSize: '2.2rem', marginRight: '12px' }}>👔</span>Clothing Rentals
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '12px auto 0' }}>
          Rent premium wedding outfits — men's and women's designer wear delivered to your door.
        </p>
      </div>

      <div className="container" style={{ padding: '0 24px 60px' }}>
        {/* Existing Men/Women Category Tabs — PRESERVED */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '16px' }}>
          {rentalCategories.map(cat => (
            <button key={cat} className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : ''}`}
              style={{ background: activeCategory === cat ? '' : 'var(--surface)', border: '1px solid var(--border)', borderRadius: '20px', padding: '6px 18px', fontSize: '0.85rem' }}
              onClick={() => setActiveCategory(cat)}>{cat}</button>
          ))}
        </div>

        {/* Quick Filter Tabs */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '20px' }}>
          {rentalQuickTabs.map(tab => (
            <button key={tab} onClick={() => setActiveQuickTab(tab)}
              style={{ padding: '5px 14px', borderRadius: '16px', fontSize: '0.78rem', fontWeight: 600, border: activeQuickTab === tab ? '1.5px solid var(--primary)' : '1px solid var(--border)', background: activeQuickTab === tab ? 'var(--primary)' : 'transparent', color: activeQuickTab === tab ? 'white' : 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Filter Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Outfit Type */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Category:</label>
              <select value={activeOutfitType} onChange={e => setActiveOutfitType(e.target.value)}
                style={{ ...selectStyle, minWidth: '130px', borderColor: activeOutfitType !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {rentalOutfitTypes.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
              </select>
            </div>
            {/* Brand */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Brand:</label>
              <select value={activeBrand} onChange={e => setActiveBrand(e.target.value)}
                style={{ ...selectStyle, minWidth: '130px', borderColor: activeBrand !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {availableBrands.map(b => <option key={b} value={b}>{b === 'All' ? 'All Brands' : b}</option>)}
              </select>
            </div>
            {/* More Filters */}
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
            {/* Duration */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Duration:</label>
              <select value={activeDuration} onChange={e => setActiveDuration(e.target.value === 'All' ? 'All' : parseInt(e.target.value))}
                style={{ ...selectStyle, borderColor: activeDuration !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {rentalDurations.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
              </select>
            </div>
            {/* Size */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Size:</label>
              <select value={activeSize} onChange={e => setActiveSize(e.target.value)}
                style={{ ...selectStyle, borderColor: activeSize !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {rentalSizes.map(s => <option key={s} value={s}>{s === 'All' ? 'All Sizes' : s}</option>)}
              </select>
            </div>
            {/* Price Range */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Price:</label>
              <select value={activePriceRange} onChange={e => setActivePriceRange(e.target.value)}
                style={{ ...selectStyle, borderColor: activePriceRange !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {rentalPriceRanges.map(r => <option key={r.label} value={r.label}>{r.label}</option>)}
              </select>
            </div>
            {/* Occasion */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Occasion:</label>
              <select value={activeOccasion} onChange={e => setActiveOccasion(e.target.value)}
                style={{ ...selectStyle, borderColor: activeOccasion !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {rentalOccasions.map(o => <option key={o} value={o}>{o === 'All' ? 'All Occasions' : o}</option>)}
              </select>
            </div>
            {/* Event Date Check */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Event Date:</label>
              <input type="date" value={eventDate} onChange={e => setEventDate(e.target.value)}
                style={{ ...selectStyle, minWidth: '140px' }} />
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
            ✨ Showing our curated collection. Connect to see the latest arrivals!
          </div>
        )}

        {/* Count + page */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {filtered.length} outfits found
            {totalPages > 1 && <span style={{ marginLeft: '8px', fontSize: '0.85rem' }}>(Page {currentPage} of {totalPages})</span>}
          </span>
          {/* Active filter pills */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {activeOutfitType !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeOutfitType}</span>}
            {activeBrand !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeBrand}</span>}
            {activeOccasion !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeOccasion}</span>}
          </div>
        </div>

        {/* Cards Grid — PRESERVED layout with enhancements */}
        <div className="grid-3" style={{ gap: '24px' }}>
          {paginatedItems.map(item => (
            <div key={item.id} className="card" style={{ overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              {/* Image — PRESERVED */}
              <div style={{ background: 'linear-gradient(135deg, var(--bg-alt), var(--surface))', display: 'flex', alignItems: 'center', justifyContent: 'center', aspectRatio: '16/9', overflow: 'hidden', position: 'relative' }}>
                {item.image && (item.image.startsWith('http') || item.image.startsWith('/')) ? (
                  <img src={item.image} alt={item.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.08)'} onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                ) : (<span style={{ fontSize: '4rem' }}>{item.image}</span>)}
                {/* Badge */}
                {item.badge && <span style={{ position: 'absolute', top: '8px', left: '8px', padding: '3px 10px', borderRadius: '6px', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', background: item.badge === 'trending' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : item.badge === 'new' ? 'var(--primary)' : 'linear-gradient(135deg, #059669, #047857)', color: 'white' }}>{item.badge}</span>}
                {/* Rental duration badge */}
                <span style={{ position: 'absolute', bottom: '8px', right: '8px', padding: '3px 10px', borderRadius: '6px', fontSize: '0.68rem', fontWeight: 700, background: 'rgba(0,0,0,0.7)', color: 'white', backdropFilter: 'blur(4px)' }}>
                  {item.rentalDuration} {item.rentalDuration === 1 ? 'Day' : 'Days'}
                </span>
              </div>

              <div style={{ padding: '20px' }}>
                {/* Header — PRESERVED */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--primary)', fontWeight: 700 }}>{item.outfitType} • {item.category}</span>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginTop: '4px' }}>{item.name}</h3>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-alt)', padding: '4px 10px', borderRadius: '6px' }}>
                    <Star size={13} fill="var(--accent)" stroke="var(--accent)" />
                    <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{item.rating}</span>
                  </div>
                </div>

                {/* Brand + Location — PRESERVED */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '6px' }}>
                  <span style={{ fontWeight: 600 }}>{item.brand}</span>
                  <span>•</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><MapPin size={12} /> {item.location}</span>
                  <span style={{ marginLeft: 'auto' }}>({item.reviews} reviews)</span>
                </div>

                {/* Rental Info — NEW */}
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                  {item.availableSizes && (
                    <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px', background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600 }}>
                      Sizes: {item.availableSizes.join(', ')}
                    </span>
                  )}
                </div>

                {/* Features — PRESERVED */}
                {item.features && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                    {item.features.map((f, i) => (
                      <span key={i} style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: '12px', background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600 }}>{f}</span>
                    ))}
                  </div>
                )}

                {/* Delivery/Pickup Tags — NEW */}
                <div style={{ display: 'flex', gap: '6px', marginTop: '8px', flexWrap: 'wrap' }}>
                  {item.deliveryAvailable && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.68rem', color: '#059669', fontWeight: 600 }}>
                      <Truck size={11} /> Delivery
                    </span>
                  )}
                  {item.pickupAvailable && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      <Package size={11} /> Pickup
                    </span>
                  )}
                  {item.dryCleaningIncluded && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.68rem', color: '#6366f1', fontWeight: 600 }}>
                      <Sparkles size={11} /> Dry Cleaned
                    </span>
                  )}
                </div>

                {/* Price + CTA — PRESERVED with deposit added */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Rental from</span>
                    <p style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--primary)' }}>₹{item.price.toLocaleString()}</p>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Deposit: ₹{item.securityDeposit?.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <button className="btn btn-primary btn-sm"
                      style={{ display: 'flex', alignItems: 'center', gap: '4px', minWidth: '110px', justifyContent: 'center' }}
                      onClick={() => handleBook(item)}>
                      {addedId === item.id ? (<><Check size={16} /> Added!</>) : (<><ShoppingBag size={14} /> Rent Now</>)}
                    </button>
                    {eventDate && (
                      <button style={{ display: 'flex', alignItems: 'center', gap: '3px', padding: '4px 8px', borderRadius: '6px', fontSize: '0.68rem', fontWeight: 600, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer' }}
                        onClick={() => { setShowAvailability(true); setTimeout(() => setShowAvailability(false), 2000); }}>
                        <Calendar size={11} /> {showAvailability ? '✓ Available!' : 'Check'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {paginatedItems.length === 0 && !loading && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>👔</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>No outfits found</h3>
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
