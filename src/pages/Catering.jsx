import { useState, useEffect, useMemo } from 'react';
import {
  caterers as staticItems, cateringCategories, cateringCuisines, cateringServiceTypes,
  cateringEventTypes, cateringDietaryOptions, cateringQuickTabs, cateringPriceRanges, cateringGuestRanges,
} from '../data/catering';
import { Star, MapPin, ShoppingBag, Check, ChevronLeft, ChevronRight, Filter, X, Users, Utensils, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ITEMS_PER_PAGE = 9;

export default function Catering() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sort, setSort] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState(null);

  const [activeCuisine, setActiveCuisine] = useState('All');
  const [activeService, setActiveService] = useState('All');
  const [activeEvent, setActiveEvent] = useState('All');
  const [activeDietary, setActiveDietary] = useState('All');
  const [activePrice, setActivePrice] = useState('All');
  const [activeGuests, setActiveGuests] = useState('All');
  const [activeQuickTab, setActiveQuickTab] = useState('All');
  const [activeCity, setActiveCity] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const [items, setItems] = useState(staticItems);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/caterers');
        const json = await res.json();
        if (json.success) { const k = Object.keys(json).find(k => Array.isArray(json[k])); if (k && json[k].length) setItems(json[k]); }
      } catch { setError('browse'); }
    };
    fetchData();
  }, []);

  useEffect(() => { setCurrentPage(1); }, [activeCategory, sort, activeCuisine, activeService, activeEvent, activeDietary, activePrice, activeGuests, activeQuickTab, activeCity]);

  const cities = useMemo(() => ['All', ...Array.from(new Set(items.map(i => i.location))).sort()], [items]);

  let filtered = items;
  if (activeCategory !== 'All') filtered = filtered.filter(i => i.category === activeCategory);
  if (activeCuisine !== 'All') filtered = filtered.filter(i => i.cuisine === activeCuisine);
  if (activeService !== 'All') filtered = filtered.filter(i => i.serviceType === activeService);
  if (activeEvent !== 'All') filtered = filtered.filter(i => i.events?.includes(activeEvent));
  if (activeDietary !== 'All') filtered = filtered.filter(i => i.dietary?.includes(activeDietary));
  if (activeCity !== 'All') filtered = filtered.filter(i => i.location === activeCity);
  if (activePrice !== 'All') { const r = cateringPriceRanges.find(r => r.label === activePrice); if (r) filtered = filtered.filter(i => i.price >= r.min && i.price < r.max); }
  if (activeGuests !== 'All') { const r = cateringGuestRanges.find(r => r.label === activeGuests); if (r) filtered = filtered.filter(i => (i.minGuests || 0) >= r.min && (i.minGuests || 0) <= r.max); }

  if (activeQuickTab === 'Trending') filtered = filtered.filter(i => i.badge === 'trending');
  else if (activeQuickTab === 'Premium') filtered = filtered.filter(i => i.tier === 'premium');
  else if (activeQuickTab === 'Budget') filtered = filtered.filter(i => i.tier === 'budget');
  else if (activeQuickTab === 'Most Booked') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  else if (activeQuickTab === 'Top Rated') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedItems = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const goToPage = (p) => { setCurrentPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const getPageNumbers = () => { const pages = [], m = 5; let s = Math.max(1, currentPage - 2), e = Math.min(totalPages, s + m - 1); if (e - s < m - 1) s = Math.max(1, e - m + 1); for (let i = s; i <= e; i++) pages.push(i); return pages; };

  const handleBook = (item) => {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image, category: 'Catering', selectedSize: 'Service Booking' }, 1);
    setAddedId(item.id); setTimeout(() => setAddedId(null), 1200);
  };

  const activeFilterCount = [activeCuisine, activeService, activeEvent, activeDietary, activePrice, activeGuests, activeCity].filter(f => f !== 'All').length;
  const clearAll = () => { setActiveCategory('All'); setActiveCuisine('All'); setActiveService('All'); setActiveEvent('All'); setActiveDietary('All'); setActivePrice('All'); setActiveGuests('All'); setActiveCity('All'); setActiveQuickTab('All'); };

  const ss = { padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', cursor: 'pointer' };

  return (
    <div className="page-container">
      <div className="section-hero" style={{ textAlign: 'center', padding: '48px 24px 32px' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Home / Catering Services</p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginTop: '8px' }}>
          <span style={{ fontSize: '2.2rem', marginRight: '12px' }}>🍽️</span>Catering Services
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '12px auto 0' }}>From South Indian to Mughlai — find the perfect wedding feast with per-plate pricing.</p>
      </div>

      <div className="container" style={{ padding: '0 24px 60px' }}>
        {/* Category Tabs — PRESERVED */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '16px' }}>
          {cateringCategories.map(cat => (
            <button key={cat} className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : ''}`}
              style={{ background: activeCategory === cat ? '' : 'var(--surface)', border: '1px solid var(--border)', borderRadius: '20px', padding: '6px 18px', fontSize: '0.85rem' }}
              onClick={() => setActiveCategory(cat)}>{cat}</button>
          ))}
        </div>

        {/* Quick Tabs */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '20px' }}>
          {cateringQuickTabs.map(tab => (
            <button key={tab} onClick={() => setActiveQuickTab(tab)}
              style={{ padding: '5px 14px', borderRadius: '16px', fontSize: '0.78rem', fontWeight: 600, border: activeQuickTab === tab ? '1.5px solid var(--primary)' : '1px solid var(--border)', background: activeQuickTab === tab ? 'var(--primary)' : 'transparent', color: activeQuickTab === tab ? 'white' : 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Filter Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>Cuisine:</label>
              <select value={activeCuisine} onChange={e => setActiveCuisine(e.target.value)} style={{ ...ss, minWidth: '130px', borderColor: activeCuisine !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {cateringCuisines.map(c => <option key={c} value={c}>{c === 'All' ? 'All Cuisines' : c}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>City:</label>
              <select value={activeCity} onChange={e => setActiveCity(e.target.value)} style={{ ...ss, minWidth: '120px', borderColor: activeCity !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {cities.map(c => <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>)}
              </select>
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: showFilters ? 'var(--primary)' : 'var(--surface)', color: showFilters ? 'white' : 'var(--text)', cursor: 'pointer' }}>
              <Filter size={14} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} style={ss}>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <div style={{ display: 'flex', gap: '12px', padding: '16px', background: 'var(--bg-alt)', borderRadius: '12px', marginBottom: '16px', flexWrap: 'wrap', alignItems: 'center', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Price/Plate:</label>
              <select value={activePrice} onChange={e => setActivePrice(e.target.value)} style={{ ...ss, borderColor: activePrice !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {cateringPriceRanges.map(r => <option key={r.label} value={r.label}>{r.label}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Guests:</label>
              <select value={activeGuests} onChange={e => setActiveGuests(e.target.value)} style={{ ...ss, borderColor: activeGuests !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {cateringGuestRanges.map(r => <option key={r.label} value={r.label}>{r.label}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Service:</label>
              <select value={activeService} onChange={e => setActiveService(e.target.value)} style={{ ...ss, borderColor: activeService !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {cateringServiceTypes.map(s => <option key={s} value={s}>{s === 'All' ? 'All Services' : s}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Event:</label>
              <select value={activeEvent} onChange={e => setActiveEvent(e.target.value)} style={{ ...ss, borderColor: activeEvent !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {cateringEventTypes.map(e => <option key={e} value={e}>{e === 'All' ? 'All Events' : e}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Dietary:</label>
              <select value={activeDietary} onChange={e => setActiveDietary(e.target.value)} style={{ ...ss, borderColor: activeDietary !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {cateringDietaryOptions.map(d => <option key={d} value={d}>{d === 'All' ? 'All' : d}</option>)}
              </select>
            </div>
            {activeFilterCount > 0 && (
              <button onClick={clearAll} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, border: '1px solid var(--primary)', background: 'transparent', color: 'var(--primary)', cursor: 'pointer' }}><X size={13} /> Clear</button>
            )}
          </div>
        )}

        {error && <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg-alt)', borderRadius: '8px', marginBottom: '24px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>✨ Showing our curated caterers. Connect to see the latest listings!</div>}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <span style={{ color: 'var(--text-muted)' }}>{filtered.length} caterers found{totalPages > 1 && <span style={{ marginLeft: '8px', fontSize: '0.85rem' }}>(Page {currentPage} of {totalPages})</span>}</span>
        </div>

        {/* Cards */}
        <div className="grid-3" style={{ gap: '24px' }}>
          {paginatedItems.map(item => (
            <div key={item.id} className="card" style={{ overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              <div style={{ background: 'linear-gradient(135deg, var(--bg-alt), var(--surface))', display: 'flex', alignItems: 'center', justifyContent: 'center', aspectRatio: '16/9', overflow: 'hidden', position: 'relative' }}>
                {item.image && (item.image.startsWith('http') || item.image.startsWith('/')) ? (
                  <img src={item.image} alt={item.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.08)'} onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                ) : <span style={{ fontSize: '4rem' }}>{item.image}</span>}
                {item.badge && <span style={{ position: 'absolute', top: '8px', left: '8px', padding: '3px 10px', borderRadius: '6px', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', background: item.badge === 'trending' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : item.badge === 'top-rated' ? 'linear-gradient(135deg, #6366f1, #4f46e5)' : 'var(--primary)', color: 'white' }}>{item.badge}</span>}
                {item.dietary && <span style={{ position: 'absolute', bottom: '8px', right: '8px', padding: '3px 8px', borderRadius: '6px', fontSize: '0.65rem', fontWeight: 700, background: item.dietary?.includes('Non Veg') ? 'rgba(220,38,38,0.9)' : 'rgba(5,150,105,0.9)', color: 'white' }}>{item.dietary?.includes('Non Veg') && item.dietary?.includes('Veg') ? '🟢🔴 Both' : item.dietary?.includes('Non Veg') ? '🔴 Non-Veg' : '🟢 Veg'}</span>}
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--primary)', fontWeight: 700 }}>{item.cuisine || item.category}</span>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginTop: '2px' }}>{item.name}</h3>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-alt)', padding: '4px 10px', borderRadius: '6px' }}>
                    <Star size={13} fill="var(--accent)" stroke="var(--accent)" />
                    <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{item.rating}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '6px' }}>
                  <MapPin size={13} /> {item.location}{item.state ? `, ${item.state}` : ''}
                  <span style={{ marginLeft: 'auto' }}>({item.reviews} reviews)</span>
                </div>

                {/* Catering-specific info */}
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {item.minGuests && <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><Users size={11} /> Min {item.minGuests} guests</span>}
                  {item.serviceType && <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><Utensils size={11} /> {item.serviceType}</span>}
                  {item.liveCounters && <span style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#059669' }}><Flame size={11} /> Live Counters</span>}
                </div>

                {item.features && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                    {(Array.isArray(item.features) ? item.features : []).slice(0, 4).map((f, i) => (
                      <span key={i} style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: '12px', background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600 }}>{f}</span>
                    ))}
                  </div>
                )}

                {item.venueService !== undefined && (
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                    {item.venueService && <span style={{ color: '#059669', fontWeight: 600 }}>✓ Event Catering</span>}
                    {!item.venueService && <span style={{ color: '#f59e0b', fontWeight: 600 }}>📦 Delivery Only</span>}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Per plate from</span>
                    <p style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--primary)' }}>₹{parseFloat(item.price).toLocaleString()}/plate</p>
                  </div>
                  <button className="btn btn-primary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '4px', minWidth: '110px', justifyContent: 'center' }}
                    onClick={() => handleBook(item)}>
                    {addedId === item.id ? (<><Check size={16} /> Added!</>) : (<><ShoppingBag size={14} /> Book Now</>)}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {paginatedItems.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>🍽️</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>No caterers found</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Try adjusting your filters.</p>
            <button onClick={clearAll} className="btn btn-primary btn-sm">Clear All Filters</button>
          </div>
        )}

        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '48px', flexWrap: 'wrap' }}>
            <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '10px 16px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', opacity: currentPage === 1 ? 0.4 : 1 }}><ChevronLeft size={16} /> Prev</button>
            {getPageNumbers()[0] > 1 && (<><button onClick={() => goToPage(1)} style={{ width: '40px', height: '40px', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer' }}>1</button>{getPageNumbers()[0] > 2 && <span style={{ color: 'var(--text-muted)', padding: '0 4px' }}>...</span>}</>)}
            {getPageNumbers().map(p => (<button key={p} onClick={() => goToPage(p)} style={{ width: '40px', height: '40px', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 700, border: currentPage === p ? '2px solid var(--primary)' : '1px solid var(--border)', background: currentPage === p ? 'var(--primary)' : 'var(--surface)', color: currentPage === p ? 'white' : 'var(--text)', cursor: 'pointer', boxShadow: currentPage === p ? '0 4px 12px rgba(139,26,43,0.3)' : 'none' }}>{p}</button>))}
            {getPageNumbers()[getPageNumbers().length - 1] < totalPages && (<>{getPageNumbers()[getPageNumbers().length - 1] < totalPages - 1 && <span style={{ color: 'var(--text-muted)', padding: '0 4px' }}>...</span>}<button onClick={() => goToPage(totalPages)} style={{ width: '40px', height: '40px', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer' }}>{totalPages}</button></>)}
            <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '10px 16px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', opacity: currentPage === totalPages ? 0.4 : 1 }}>Next <ChevronRight size={16} /></button>
          </div>
        )}
      </div>
    </div>
  );
}
