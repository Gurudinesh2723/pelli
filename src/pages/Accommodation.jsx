import { useState, useEffect, useMemo } from 'react';
import {
  hotels as staticItems, accommodationCategories, accommodationRoomTypes,
  accommodationGuestRanges, accommodationPriceRanges, accommodationDistanceRanges,
  accommodationAmenities, accommodationQuickTabs,
} from '../data/accommodation';
import { Star, MapPin, ShoppingBag, Check, ChevronLeft, ChevronRight, Filter, X, Users, Building2, Navigation } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ITEMS_PER_PAGE = 9;

export default function Accommodation() {
  // Filter states
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeRoomType, setActiveRoomType] = useState('All');
  const [activeCity, setActiveCity] = useState('All');
  const [activePrice, setActivePrice] = useState('All');
  const [activeGuest, setActiveGuest] = useState('All');
  const [activeDistance, setActiveDistance] = useState('All');
  const [activeAmenity, setActiveAmenity] = useState('All');
  const [activeQuickTab, setActiveQuickTab] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  // Data states
  const [items, setItems] = useState(staticItems);
  const [addedId, setAddedId] = useState(null);

  const { addItem } = useCart();

  // Fetch from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/accommodation');
        const json = await res.json();
        if (json.success) {
          const dataKey = Object.keys(json).find(k => Array.isArray(json[k]));
          if (dataKey && json[dataKey].length) setItems(json[dataKey]);
        }
      } catch (err) {
        console.error('Failed to fetch accommodation:', err);
      }
    };
    fetchData();
  }, []);

  // Dynamic city list
  const cityOptions = useMemo(() => {
    const cities = new Set();
    items.forEach(i => { if (i.location) cities.add(i.location); });
    return ['All', ...Array.from(cities).sort()];
  }, [items]);

  // Reset page on filter change
  useEffect(() => { setCurrentPage(1); }, [activeCategory, activeRoomType, activeCity, activePrice, activeGuest, activeDistance, activeAmenity, activeQuickTab, sortBy]);

  // Filter logic
  let filtered = items;
  if (activeCategory !== 'All') filtered = filtered.filter(i => i.category === activeCategory);
  if (activeRoomType !== 'All') filtered = filtered.filter(i => i.roomType === activeRoomType);
  if (activeCity !== 'All') filtered = filtered.filter(i => i.location === activeCity);
  if (activePrice !== 'All') {
    const range = accommodationPriceRanges.find(r => r.label === activePrice);
    if (range) filtered = filtered.filter(i => i.price >= range.min && i.price < range.max);
  }
  if (activeGuest !== 'All') {
    const range = accommodationGuestRanges.find(r => r.label === activeGuest);
    if (range) filtered = filtered.filter(i => i.guestCapacity >= range.min && i.guestCapacity <= range.max);
  }
  if (activeDistance !== 'All') {
    const range = accommodationDistanceRanges.find(r => r.label === activeDistance);
    if (range) filtered = filtered.filter(i => i.distanceFromVenue >= range.min && i.distanceFromVenue <= range.max);
  }
  if (activeAmenity !== 'All') filtered = filtered.filter(i => i.amenities?.includes(activeAmenity));

  // Quick tabs
  if (activeQuickTab === 'Most Booked') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  else if (activeQuickTab === 'Luxury') filtered = filtered.filter(i => i.tier === 'luxury');
  else if (activeQuickTab === 'Budget') filtered = filtered.filter(i => i.tier === 'budget');
  else if (activeQuickTab === 'Family Friendly') filtered = filtered.filter(i => i.guestCapacity >= 50);
  else if (activeQuickTab === 'Wedding Recommended') filtered = filtered.filter(i => i.badge === 'top-rated' || i.verified);
  else if (activeQuickTab === 'Near Venue') filtered = filtered.filter(i => i.distanceFromVenue <= 5);

  // Sort
  if (sortBy === 'popular') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  else if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sortBy === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);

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

  // Analytics
  const analytics = useMemo(() => {
    const locCount = {};
    const catCount = {};
    let totalCost = 0;
    items.forEach(v => {
      locCount[v.location] = (locCount[v.location] || 0) + 1;
      catCount[v.category] = (catCount[v.category] || 0) + 1;
      totalCost += v.price || 0;
    });
    const topCity = Object.entries(locCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
    const topCat = Object.entries(catCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
    const avgCost = items.length ? Math.round(totalCost / items.length) : 0;
    return { total: items.length, topCity, topCat, avgCost };
  }, [items]);

  const handleBookItem = (item) => {
    addItem({
      id: item.id, name: item.name,
      price: item.price || 0,
      image: item.image, category: 'Accommodation', selectedSize: item.location,
    }, 1);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  const activeFilterCount = [activeRoomType, activeCity, activePrice, activeGuest, activeDistance, activeAmenity].filter(f => f !== 'All').length;
  const clearAll = () => {
    setActiveCategory('All'); setActiveRoomType('All'); setActiveCity('All');
    setActivePrice('All'); setActiveGuest('All'); setActiveDistance('All');
    setActiveAmenity('All'); setActiveQuickTab('All'); setSortBy('popular');
  };

  const selectStyle = {
    padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600,
    border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
    fontFamily: 'var(--font-body)', cursor: 'pointer',
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb"><a href="/">Home</a> / <span>Accommodation</span></div>
          <h1>🏨 Guest Accommodation</h1>
          <p>Book hotels, resorts, and transport for your wedding guests with group discounts.</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '80px' }}>
        {/* Analytics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '28px' }}>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>{analytics.total}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Properties</div>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text)' }}>{analytics.topCity}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Top City</div>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--accent, #d4a853)' }}>₹{analytics.avgCost.toLocaleString()}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Avg. Price/Night</div>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text)' }}>{analytics.topCat}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Most Popular Type</div>
          </div>
        </div>

        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {accommodationCategories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              style={{ padding: '7px 18px', borderRadius: '20px', fontSize: '0.82rem', fontWeight: 700, border: activeCategory === cat ? '2px solid var(--primary)' : '1px solid var(--border)', background: activeCategory === cat ? 'var(--primary)' : 'transparent', color: activeCategory === cat ? 'white' : 'var(--text)', cursor: 'pointer', transition: 'all 0.2s', letterSpacing: '0.3px' }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Quick Tabs */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {accommodationQuickTabs.map(tab => (
            <button key={tab} onClick={() => setActiveQuickTab(tab)}
              style={{ padding: '5px 14px', borderRadius: '16px', fontSize: '0.78rem', fontWeight: 600, border: activeQuickTab === tab ? '1.5px solid var(--primary)' : '1px solid var(--border)', background: activeQuickTab === tab ? 'var(--primary)' : 'transparent', color: activeQuickTab === tab ? 'white' : 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Primary Filter Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Room Type:</label>
              <select value={activeRoomType} onChange={e => setActiveRoomType(e.target.value)}
                style={{ ...selectStyle, minWidth: '130px', borderColor: activeRoomType !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {accommodationRoomTypes.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>City:</label>
              <select value={activeCity} onChange={e => setActiveCity(e.target.value)}
                style={{ ...selectStyle, minWidth: '140px', borderColor: activeCity !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {cityOptions.map(c => <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>)}
              </select>
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: showFilters ? 'var(--primary)' : 'var(--surface)', color: showFilters ? 'white' : 'var(--text)', cursor: 'pointer' }}>
              <Filter size={14} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={selectStyle}>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price Low–High</option>
            <option value="price-high">Price High–Low</option>
          </select>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <div style={{ display: 'flex', gap: '12px', padding: '16px', background: 'var(--bg-alt)', borderRadius: '12px', marginBottom: '16px', flexWrap: 'wrap', alignItems: 'center', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Price:</label>
              <select value={activePrice} onChange={e => setActivePrice(e.target.value)}
                style={{ ...selectStyle, borderColor: activePrice !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {accommodationPriceRanges.map(r => <option key={r.label} value={r.label}>{r.label}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Guest Capacity:</label>
              <select value={activeGuest} onChange={e => setActiveGuest(e.target.value)}
                style={{ ...selectStyle, borderColor: activeGuest !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {accommodationGuestRanges.map(r => <option key={r.label} value={r.label}>{r.label === 'All' ? 'Any' : `${r.label} Guests`}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Distance:</label>
              <select value={activeDistance} onChange={e => setActiveDistance(e.target.value)}
                style={{ ...selectStyle, borderColor: activeDistance !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {accommodationDistanceRanges.map(r => <option key={r.label} value={r.label}>{r.label}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Amenity:</label>
              <select value={activeAmenity} onChange={e => setActiveAmenity(e.target.value)}
                style={{ ...selectStyle, borderColor: activeAmenity !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {accommodationAmenities.map(a => <option key={a} value={a}>{a === 'All' ? 'All Amenities' : a}</option>)}
              </select>
            </div>
            {activeFilterCount > 0 && (
              <button onClick={clearAll} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, border: '1px solid var(--primary)', background: 'transparent', color: 'var(--primary)', cursor: 'pointer' }}>
                <X size={13} /> Clear All
              </button>
            )}
          </div>
        )}

        {/* Error Banner (API fallback info) */}
        {items === staticItems && (
          <div style={{ padding: '10px 16px', borderRadius: '10px', background: 'linear-gradient(135deg, rgba(212,168,83,0.1), rgba(139,26,43,0.05))', border: '1px solid rgba(212,168,83,0.3)', marginBottom: '16px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            ✨ Showing our curated properties. Connect for latest availability!
          </div>
        )}

        {/* Count + Active Filters */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '8px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {filtered.length} properties found
            {totalPages > 1 && <span style={{ fontSize: '0.85rem', marginLeft: '8px' }}>(Page {currentPage} of {totalPages})</span>}
          </p>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {activeCategory !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeCategory}</span>}
            {activeCity !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeCity}</span>}
            {activeRoomType !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeRoomType}</span>}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid-3" style={{ gap: '24px' }}>
          {paginatedItems.map(item => (
            <div key={item.id} className="card" style={{ overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              {/* Image */}
              <div style={{ aspectRatio: '16/9', overflow: 'hidden', position: 'relative', background: 'linear-gradient(135deg, var(--bg-alt), var(--surface))' }}>
                <img src={item.image} alt={item.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.08)'} onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                {item.badge && (
                  <span style={{ position: 'absolute', top: '8px', left: '8px', padding: '3px 10px', borderRadius: '6px', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', background: item.badge === 'trending' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : item.badge === 'new' ? 'var(--primary)' : item.badge === 'top-rated' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #6366f1, #4f46e5)', color: 'white' }}>
                    {item.badge}
                  </span>
                )}
                {item.verified && (
                  <span style={{ position: 'absolute', top: '8px', right: '8px', padding: '3px 10px', borderRadius: '6px', fontSize: '0.65rem', fontWeight: 700, background: 'rgba(16,185,129,0.9)', color: 'white', display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <Check size={10} /> Verified
                  </span>
                )}
              </div>

              <div style={{ padding: '20px' }}>
                {/* Category + Name + Rating */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--primary)', fontWeight: 700 }}>{item.category}</span>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginTop: '2px' }}>{item.name}</h3>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-alt)', padding: '4px 10px', borderRadius: '6px', flexShrink: 0 }}>
                    <Star size={13} fill="var(--accent)" stroke="var(--accent)" />
                    <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{item.rating}</span>
                  </div>
                </div>

                {/* Location + Reviews */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                  <MapPin size={13} /> {item.location}
                  <span style={{ marginLeft: 'auto' }}>({item.reviews} reviews)</span>
                </div>

                {/* Info Row: guestCapacity, distance, roomType */}
                <div style={{ display: 'flex', gap: '12px', marginTop: '10px', flexWrap: 'wrap', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {item.guestCapacity > 0 && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <Users size={12} /> {item.guestCapacity} Guests
                    </span>
                  )}
                  {item.distanceFromVenue > 0 && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <Navigation size={12} /> {item.distanceFromVenue} km
                    </span>
                  )}
                  {item.roomType && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <Building2 size={12} /> {item.roomType}
                    </span>
                  )}
                </div>

                {/* Amenities Tags (4 max) */}
                {item.amenities && item.amenities.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '10px' }}>
                    {item.amenities.slice(0, 4).map((a, idx) => (
                      <span key={idx} style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '10px', background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600 }}>
                        ✓ {a}
                      </span>
                    ))}
                    {item.amenities.length > 4 && (
                      <span style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '10px', background: 'var(--bg-alt)', color: 'var(--primary)', fontWeight: 700 }}>
                        +{item.amenities.length - 4} more
                      </span>
                    )}
                  </div>
                )}

                {/* Group Discount Indicator */}
                {item.groupDiscount && (
                  <div style={{ marginTop: '8px', padding: '4px 10px', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 700, background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(5,150,105,0.05))', color: '#059669', border: '1px solid rgba(16,185,129,0.25)', display: 'inline-block' }}>
                    🏷️ Group: {item.groupDiscount}
                  </div>
                )}

                {/* Price + Book Now */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Per night from</span>
                    <p style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--primary)' }}>₹{(item.price || 0).toLocaleString()}<span style={{ fontSize: '0.72rem', fontWeight: 500, color: 'var(--text-muted)' }}>/night</span></p>
                  </div>
                  <button className="btn btn-primary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                    onClick={() => handleBookItem(item)}>
                    {addedId === item.id ? (<><Check size={14} /> Booked!</>) : (<><ShoppingBag size={14} /> Book Now</>)}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {paginatedItems.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>🏨</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>No properties found</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Try adjusting your filters to discover more accommodation options.</p>
            <button onClick={clearAll} className="btn btn-primary btn-sm">Clear All Filters</button>
          </div>
        )}

        {/* Pagination */}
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
