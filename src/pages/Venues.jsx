import { useState, useEffect, useMemo } from 'react';
import {
  venues as staticVenues, venueLocations as staticLocations,
  venueTypes as staticVenueTypes, venueFeatures as staticVenueFeatures,
  capacityRanges, budgetRanges, venueOccasions, venueQuickTabs,
  venueSortOptions, destinationCities, cities as allCities,
} from '../data/venues';
import { Star, MapPin, Users, ChevronLeft, ChevronRight, Filter, X, Phone, Calendar, Heart, Check, ShoppingBag, Building2, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { mergeApi } from '../data/mergeApi';

const ITEMS_PER_PAGE = 9;

export default function Venues() {
  // Filter states
  const [activeLocation, setActiveLocation] = useState('All');
  const [activeType, setActiveType] = useState('All');
  const [activeCapacity, setActiveCapacity] = useState('All');
  const [activeBudget, setActiveBudget] = useState('All');
  const [activeOccasion, setActiveOccasion] = useState('All');
  const [activeQuickTab, setActiveQuickTab] = useState('All');
  const [activeRating, setActiveRating] = useState('All');
  const [sortBy, setSortBy] = useState('recommended');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Data states
  const [venues, setVenues] = useState(staticVenues);
  const [venueLocations, setVenueLocations] = useState(staticLocations);

  // Selection states
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [booked, setBooked] = useState(false);

  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  // Fetch from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dataRes, locRes] = await Promise.all([
          fetch('/api/venues'), fetch('/api/venues/locations'),
        ]);
        const dataJson = await dataRes.json();
        const locJson = await locRes.json();
        if (dataJson.success && dataJson.venues?.length) setVenues(mergeApi(dataJson.venues, staticVenues));
        if (locJson.success && locJson.locations?.length) setVenueLocations(locJson.locations);
      } catch (err) { console.error('Failed to fetch venues:', err); }
    };
    fetchData();
  }, []);

  // Reset page on filter change
  useEffect(() => { setCurrentPage(1); }, [activeLocation, activeType, activeCapacity, activeBudget, activeOccasion, activeQuickTab, activeRating, sortBy, searchQuery]);

  // Filter
  let filtered = venues;
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(v => v.name.toLowerCase().includes(q) || v.location?.toLowerCase().includes(q) || v.state?.toLowerCase().includes(q));
  }
  if (activeLocation !== 'All') filtered = filtered.filter(v => v.location === activeLocation);
  if (activeType !== 'All') filtered = filtered.filter(v => v.venueType === activeType);
  if (activeCapacity !== 'All') {
    const range = capacityRanges.find(r => r.label === activeCapacity);
    if (range) filtered = filtered.filter(v => v.capacity >= range.min && v.capacity <= range.max);
  }
  if (activeBudget !== 'All') {
    const range = budgetRanges.find(r => r.label === activeBudget);
    if (range) filtered = filtered.filter(v => v.startingCost >= range.min && v.startingCost < range.max);
  }
  if (activeOccasion !== 'All') filtered = filtered.filter(v => v.occasions?.includes(activeOccasion));
  if (activeRating === '4+') filtered = filtered.filter(v => v.rating >= 4);
  else if (activeRating === '4.5+') filtered = filtered.filter(v => v.rating >= 4.5);

  // Quick tabs
  if (activeQuickTab === 'Popular') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  else if (activeQuickTab === 'Luxury') filtered = filtered.filter(v => v.tier === 'luxury');
  else if (activeQuickTab === 'Budget') filtered = filtered.filter(v => v.tier === 'budget');
  else if (activeQuickTab === 'Destination') filtered = filtered.filter(v => v.isDestination);
  else if (activeQuickTab === 'Palace') filtered = filtered.filter(v => v.venueType === 'Palace' || v.venueType === 'Fort');
  else if (activeQuickTab === 'Resort') filtered = filtered.filter(v => v.venueType === 'Resort');
  else if (activeQuickTab === 'Farmhouse') filtered = filtered.filter(v => v.venueType === 'Farmhouse');
  else if (activeQuickTab === 'Beach') filtered = filtered.filter(v => v.venueType === 'Beach Venue');
  else if (activeQuickTab === 'Newly Added') filtered = filtered.filter(v => v.badge === 'new');
  else if (activeQuickTab === 'Trending') filtered = filtered.filter(v => v.badge === 'trending' || v.badge === 'popular');

  // Sort
  if (sortBy === 'popular') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  else if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sortBy === 'price-low') filtered = [...filtered].sort((a, b) => (a.startingCost || a.price || 0) - (b.startingCost || b.price || 0));
  else if (sortBy === 'price-high') filtered = [...filtered].sort((a, b) => (b.startingCost || b.price || 0) - (a.startingCost || a.price || 0));
  else if (sortBy === 'capacity') filtered = [...filtered].sort((a, b) => b.capacity - a.capacity);
  else if (sortBy === 'newest') filtered = filtered.filter(v => v.badge === 'new').concat(filtered.filter(v => v.badge !== 'new'));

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
    const typeCount = {};
    let totalCost = 0;
    venues.forEach(v => {
      locCount[v.location] = (locCount[v.location] || 0) + 1;
      typeCount[v.venueType] = (typeCount[v.venueType] || 0) + 1;
      totalCost += v.startingCost || v.price || 0;
    });
    const topCity = Object.entries(locCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
    const topType = Object.entries(typeCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
    const avgCost = venues.length ? Math.round(totalCost / venues.length) : 0;
    return { total: venues.length, topCity, topType, avgCost };
  }, [venues]);

  const handleBookVenue = (venue) => {
    addItem({
      id: venue.id, name: venue.name,
      price: venue.startingCost || venue.price || 0,
      image: venue.image, category: 'Venue', selectedSize: venue.location,
    }, 1);
    setBooked(venue.id);
    setTimeout(() => setBooked(false), 2000);
  };

  const activeFilterCount = [activeLocation, activeType, activeCapacity, activeBudget, activeOccasion, activeRating].filter(f => f !== 'All').length;
  const clearAll = () => {
    setActiveLocation('All'); setActiveType('All'); setActiveCapacity('All');
    setActiveBudget('All'); setActiveOccasion('All'); setActiveRating('All');
    setActiveQuickTab('All'); setSortBy('recommended'); setSearchQuery('');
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
          <div className="breadcrumb"><a href="/">Home</a> / <span>Venues</span></div>
          <h1>🏛️ Wedding Venues</h1>
          <p>Discover and book the perfect wedding venue across {analytics.total}+ locations in India.</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '80px' }}>
        {/* Analytics Section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '28px' }}>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>{analytics.total}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Venues</div>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text)' }}>{analytics.topCity}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Top Wedding City</div>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--accent, #d4a853)' }}>₹{(analytics.avgCost / 100000).toFixed(1)}L</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Avg. Venue Cost</div>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text)' }}>{analytics.topType}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Most Booked Type</div>
          </div>
        </div>

        {/* Search Bar */}
        <div style={{ marginBottom: '16px' }}>
          <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            placeholder="🔍 Search by venue name, city, or state..."
            style={{ width: '100%', padding: '12px 20px', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.95rem' }} />
        </div>

        {/* Quick Tabs */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {venueQuickTabs.map(tab => (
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
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>City:</label>
              <select value={activeLocation} onChange={e => setActiveLocation(e.target.value)}
                style={{ ...selectStyle, minWidth: '140px', borderColor: activeLocation !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {venueLocations.map(l => <option key={l} value={l}>{l === 'All' ? 'All Cities' : l}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Type:</label>
              <select value={activeType} onChange={e => setActiveType(e.target.value)}
                style={{ ...selectStyle, minWidth: '140px', borderColor: activeType !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {(staticVenueTypes || []).map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
              </select>
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: showFilters ? 'var(--primary)' : 'var(--surface)', color: showFilters ? 'white' : 'var(--text)', cursor: 'pointer' }}>
              <Filter size={14} /> More {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={selectStyle}>
            {venueSortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <div style={{ display: 'flex', gap: '12px', padding: '16px', background: 'var(--bg-alt)', borderRadius: '12px', marginBottom: '16px', flexWrap: 'wrap', alignItems: 'center', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Capacity:</label>
              <select value={activeCapacity} onChange={e => setActiveCapacity(e.target.value)}
                style={{ ...selectStyle, borderColor: activeCapacity !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {capacityRanges.map(r => <option key={r.label} value={r.label}>{r.label === 'All' ? 'Any' : `${r.label} Guests`}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Budget:</label>
              <select value={activeBudget} onChange={e => setActiveBudget(e.target.value)}
                style={{ ...selectStyle, borderColor: activeBudget !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {budgetRanges.map(r => <option key={r.label} value={r.label}>{r.label}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Occasion:</label>
              <select value={activeOccasion} onChange={e => setActiveOccasion(e.target.value)}
                style={{ ...selectStyle, borderColor: activeOccasion !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {venueOccasions.map(o => <option key={o} value={o}>{o === 'All' ? 'All Occasions' : o}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Rating:</label>
              <select value={activeRating} onChange={e => setActiveRating(e.target.value)}
                style={{ ...selectStyle, borderColor: activeRating !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                <option value="All">All</option>
                <option value="4+">4★ & Above</option>
                <option value="4.5+">4.5★ & Above</option>
              </select>
            </div>
            {activeFilterCount > 0 && (
              <button onClick={clearAll} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, border: '1px solid var(--primary)', background: 'transparent', color: 'var(--primary)', cursor: 'pointer' }}>
                <X size={13} /> Clear All
              </button>
            )}
          </div>
        )}

        {/* Destination Wedding Section */}
        {activeQuickTab === 'All' && activeLocation === 'All' && !searchQuery && (
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={20} style={{ color: 'var(--accent, #d4a853)' }} /> Destination Wedding Venues
            </h2>
            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '12px' }}>
              {(destinationCities || []).map((city, i) => (
                <div key={city.name} onClick={() => { setActiveLocation(city.name); setActiveQuickTab('Destination'); }}
                  style={{ minWidth: '180px', cursor: 'pointer', borderRadius: '14px', overflow: 'hidden', background: 'var(--surface)', border: '1px solid var(--border)', transition: 'transform 0.3s, box-shadow 0.3s', flexShrink: 0 }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                  <div style={{ height: '120px', background: `url(https://images.unsplash.com/photo-${['1524492412937-b28074a5d7da','1599661046289-e31897846e41','1477587458883-47145ed94245','1512343879784-a960bf40e7f2','1602216056096-3b40cc0c9944','1582510003544-4d93e1baf681','1506461883276-594a12b11cf3','1544735716-ea9ef790f501','1571536802807-30451e3955d8','1518002171953-a080ee817e1f','1590050752117-238cb36d3a64','1578662996442-48f60103fc96','1580581169809-dee0dbe0bc33','1569071899999-1e6b0a7f9f24'][i % 14]}?w=360&h=240&fit=crop&auto=format&q=80) center/cover`, position: 'relative' }}>
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '8px 12px', background: 'linear-gradient(transparent, rgba(0,0,0,0.7))' }}>
                      <div style={{ color: 'white', fontWeight: 700, fontSize: '0.95rem' }}>{city.name}</div>
                      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.72rem' }}>{city.state}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Count */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '8px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {filtered.length} venues found
            {totalPages > 1 && <span style={{ fontSize: '0.85rem', marginLeft: '8px' }}>(Page {currentPage} of {totalPages})</span>}
          </p>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {activeLocation !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeLocation}</span>}
            {activeType !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeType}</span>}
          </div>
        </div>

        {/* Venue Cards Grid */}
        <div className="grid-3" style={{ gap: '24px' }}>
          {paginatedItems.map(venue => (
            <div key={venue.id} className="card" style={{ overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              {/* Image */}
              <div style={{ aspectRatio: '16/9', overflow: 'hidden', position: 'relative', background: 'linear-gradient(135deg, var(--bg-alt), var(--surface))' }}>
                <img src={venue.image} alt={venue.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.08)'} onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                {venue.badge && <span style={{ position: 'absolute', top: '8px', left: '8px', padding: '3px 10px', borderRadius: '6px', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', background: venue.badge === 'trending' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : venue.badge === 'new' ? 'var(--primary)' : 'linear-gradient(135deg, #6366f1, #4f46e5)', color: 'white' }}>{venue.badge}</span>}
                {venue.isDestination && <span style={{ position: 'absolute', top: '8px', right: '42px', padding: '3px 10px', borderRadius: '6px', fontSize: '0.65rem', fontWeight: 700, background: 'rgba(212,168,83,0.9)', color: '#1a0a10' }}>✈️ Destination</span>}
                <button onClick={(e) => { e.stopPropagation(); toggleWishlist(venue); }}
                  style={{ position: 'absolute', top: '8px', right: '8px', width: '30px', height: '30px', borderRadius: '50%', border: 'none', background: 'rgba(0,0,0,0.5)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(4px)' }}>
                  <Heart size={14} fill={isWishlisted(venue.id) ? 'var(--error, #ef4444)' : 'none'} stroke={isWishlisted(venue.id) ? 'var(--error, #ef4444)' : 'white'} />
                </button>
              </div>

              <div style={{ padding: '20px' }}>
                {/* Name + Rating */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--primary)', fontWeight: 700 }}>{venue.venueType || 'Venue'}</span>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginTop: '2px' }}>{venue.name}</h3>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-alt)', padding: '4px 10px', borderRadius: '6px', flexShrink: 0 }}>
                    <Star size={13} fill="var(--accent)" stroke="var(--accent)" />
                    <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{venue.rating}</span>
                  </div>
                </div>

                {/* Location */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                  <MapPin size={13} /> {venue.location}{venue.state ? `, ${venue.state}` : ''}
                  <span style={{ marginLeft: 'auto' }}>({venue.reviews} reviews)</span>
                </div>

                {/* Key Info */}
                <div style={{ display: 'flex', gap: '12px', marginTop: '10px', flexWrap: 'wrap', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {venue.capacity > 0 && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <Users size={12} /> {venue.capacity} Guests
                    </span>
                  )}
                  {venue.rooms > 0 && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <Building2 size={12} /> {venue.rooms} Rooms
                    </span>
                  )}
                  {venue.pricePerPlate > 0 && (
                    <span style={{ fontWeight: 600, color: 'var(--text)' }}>₹{venue.pricePerPlate?.toLocaleString()}/plate</span>
                  )}
                </div>

                {/* Features */}
                {venue.features && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '10px' }}>
                    {(Array.isArray(venue.features) ? venue.features.slice(0, 4) : (venue.amenities || []).slice(0, 4)).map((f, i) => (
                      <span key={i} style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '10px', background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600 }}>
                        ✓ {typeof f === 'string' ? f.replace(' Available', '').replace(' Included', '') : f}
                      </span>
                    ))}
                    {(venue.features?.length || venue.amenities?.length || 0) > 4 && (
                      <span style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '10px', background: 'var(--bg-alt)', color: 'var(--primary)', fontWeight: 700 }}>
                        +{(venue.features?.length || venue.amenities?.length || 0) - 4} more
                      </span>
                    )}
                  </div>
                )}

                {/* Price + Actions */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Starting from</span>
                    <p style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--primary)' }}>₹{(venue.startingCost || venue.price || 0).toLocaleString()}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn btn-primary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                      onClick={() => handleBookVenue(venue)}>
                      {booked === venue.id ? (<><Check size={14} /> Booked!</>) : (<><ShoppingBag size={14} /> Book Visit</>)}
                    </button>
                    <button onClick={() => window.open('tel:+919876543210')}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer' }}>
                      <Phone size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {paginatedItems.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>🏛️</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>No venues found</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Try adjusting your filters to discover more venues.</p>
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
