import { useState, useEffect, useMemo } from 'react';
import { makeupArtists as staticArtists, makeupSpecialties as staticSpecialties, makeupLocations as staticMakeupLocations } from '../data/makeupArtists';
import { Star, MapPin, Clock, Calendar, Check, ShoppingBag, Phone, MessageCircle, BadgeCheck, TrendingUp, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { mergeApi } from '../data/mergeApi';

const ITEMS_PER_PAGE = 10;

export default function MakeupArtists() {
  const [specialty, setSpecialty] = useState('All');
  const [location, setLocation] = useState('All');
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const { addItem } = useCart();
  const [booked, setBooked] = useState(false);
  const [makeupArtists, setMakeupArtists] = useState(staticArtists);
  const [makeupSpecialties, setMakeupSpecialties] = useState(staticSpecialties);
  const [makeupLocations, setMakeupLocations] = useState(staticMakeupLocations);

  // New filter states
  const [sortBy, setSortBy] = useState('recommended');
  const [experienceFilter, setExperienceFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('services'); // services | reviews | packages | availability

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dataRes, filterRes] = await Promise.all([
          fetch('/api/makeup-artists'),
          fetch('/api/makeup-artists/filters'),
        ]);
        const dataJson = await dataRes.json();
        const filterJson = await filterRes.json();
        if (dataJson.success && dataJson.makeupArtists?.length) setMakeupArtists(mergeApi(dataJson.makeupArtists, staticArtists));
        if (filterJson.success) {
          if (filterJson.specialties?.length) setMakeupSpecialties(filterJson.specialties);
          if (filterJson.locations?.length) setMakeupLocations(filterJson.locations);
        }
      } catch (err) {
        console.error('Failed to fetch makeup artists:', err);
      }
    };
    fetchData();
  }, []);

  // Reset page on filter changes
  useEffect(() => { setCurrentPage(1); }, [specialty, location, sortBy, experienceFilter, priceFilter]);

  const handleBookArtist = () => {
    if (!selectedArtist || !selectedDate) return;
    addItem({
      id: `${selectedArtist.id}-${selectedDate}`,
      name: `${selectedArtist.name} — Makeup (May ${selectedDate}, 2026)`,
      price: selectedArtist.price,
      image: selectedArtist.image,
      category: 'Makeup',
      selectedSize: `${selectedArtist.specialty} — May ${selectedDate}`,
    }, 1);
    setBooked(true);
    setTimeout(() => { setBooked(false); }, 2000);
  };

  // Parse experience years from string like "12 years"
  const getExpYears = (exp) => {
    const match = exp?.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  };

  // Filter logic — preserving existing filters
  let filtered = makeupArtists;
  if (specialty !== 'All') filtered = filtered.filter(a => a.specialty === specialty);
  if (location !== 'All') filtered = filtered.filter(a => a.location === location);

  // New filters
  if (experienceFilter !== 'All') {
    filtered = filtered.filter(a => {
      const y = getExpYears(a.experience);
      if (experienceFilter === '0-3') return y <= 3;
      if (experienceFilter === '3-5') return y >= 3 && y <= 5;
      if (experienceFilter === '5-10') return y >= 5 && y <= 10;
      if (experienceFilter === '10+') return y >= 10;
      return true;
    });
  }
  if (priceFilter !== 'All') {
    filtered = filtered.filter(a => {
      if (priceFilter === 'under10k') return a.price < 10000;
      if (priceFilter === '10k-25k') return a.price >= 10000 && a.price <= 25000;
      if (priceFilter === '25k-50k') return a.price >= 25000 && a.price <= 50000;
      if (priceFilter === '50k+') return a.price >= 50000;
      return true;
    });
  }

  // Sort
  if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sortBy === 'experience') filtered = [...filtered].sort((a, b) => getExpYears(b.experience) - getExpYears(a.experience));
  else if (sortBy === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sortBy === 'booked') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  else filtered = [...filtered].sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0) || b.rating - a.rating);

  // Pagination
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedArtists = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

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

  // Badge renderer
  const renderBadge = (badge) => {
    if (!badge) return null;
    const badgeConfig = {
      'top-rated': { icon: '⭐', label: 'Top Rated', bg: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff' },
      'new': { icon: '🆕', label: 'Trending', bg: 'linear-gradient(135deg, #8b1a2b, #a0213a)', color: '#fff' },
      'verified': { icon: '✓', label: 'Verified', bg: 'linear-gradient(135deg, #059669, #047857)', color: '#fff' },
    };
    const b = badgeConfig[badge] || badgeConfig['top-rated'];
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', padding: '3px 10px', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 700, background: b.bg, color: b.color, letterSpacing: '0.3px' }}>
        {b.icon} {b.label}
      </span>
    );
  };

  // Generate review data for selected artist
  const mockReviews = useMemo(() => {
    if (!selectedArtist) return [];
    const reviewNames = ['Priya M.', 'Sneha K.', 'Divya R.', 'Ananya S.', 'Kavita J.', 'Meera P.'];
    const reviewTexts = [
      'Absolutely amazing work! My bridal look was beyond expectations.',
      'Very professional and talented. Highly recommend!',
      'Perfect makeup that lasted the entire day. Love it!',
      'Great experience from consultation to final look.',
      'Understood exactly what I wanted. Flawless execution.',
      'Worth every penny. Made me feel like a queen!',
    ];
    return reviewNames.slice(0, 4).map((name, i) => ({
      name, rating: +(4.3 + Math.random() * 0.6).toFixed(1),
      text: reviewTexts[i], date: `${['Jan', 'Feb', 'Mar', 'Apr'][i]} 2026`,
    }));
  }, [selectedArtist?.id]);

  // Generate packages for selected artist
  const mockPackages = useMemo(() => {
    if (!selectedArtist) return [];
    const base = selectedArtist.price;
    return [
      { name: 'Basic', price: base, features: ['Makeup', 'Hair Styling', 'Touch-up Kit'] },
      { name: 'Premium', price: Math.round(base * 1.6), features: ['HD Makeup', 'Hair Styling', 'Draping', 'Pre-bridal Facial', 'Touch-up Kit'] },
      { name: 'Royal', price: Math.round(base * 2.3), features: ['Airbrush Makeup', 'Hair Design', 'Draping', 'Pre-bridal Package', 'Touch-up Kit', 'Trial Session', 'Family Makeup (2)'] },
    ];
  }, [selectedArtist?.id]);

  const daysInMonth = 31;
  const firstDay = 5; // May 2026 starts on Friday
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  const selectStyle = {
    padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600,
    border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
    fontFamily: 'var(--font-body)', cursor: 'pointer',
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb"><a href="/">Home</a> / <span>Makeup Artists</span></div>
          <h1>💄 Makeup Artists</h1>
          <p>Book expert makeup artists for bridal, groom, and party looks.</p>
        </div>
      </div>
      <div className="container" style={{ paddingBottom: '80px' }}>
        {/* Existing Specialty Filter — PRESERVED */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px', display: 'block' }}>Specialty</label>
            <div className="tabs" style={{ marginBottom: 0 }}>
              {makeupSpecialties.map(s => (
                <button key={s} className={`tab ${specialty === s ? 'active' : ''}`} onClick={() => setSpecialty(s)}>{s}</button>
              ))}
            </div>
          </div>
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px', display: 'block' }}>Location</label>
            <select value={location} onChange={e => setLocation(e.target.value)} style={{
              padding: '10px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)',
              background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)'
            }}>
              {makeupLocations.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </div>

        {/* NEW: Advanced Filters Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Experience Filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Experience:</label>
              <select value={experienceFilter} onChange={e => setExperienceFilter(e.target.value)}
                style={{ ...selectStyle, borderColor: experienceFilter !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                <option value="All">All</option>
                <option value="0-3">0–3 Years</option>
                <option value="3-5">3–5 Years</option>
                <option value="5-10">5–10 Years</option>
                <option value="10+">10+ Years</option>
              </select>
            </div>
            {/* Price Filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Price:</label>
              <select value={priceFilter} onChange={e => setPriceFilter(e.target.value)}
                style={{ ...selectStyle, borderColor: priceFilter !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                <option value="All">All</option>
                <option value="under10k">Under ₹10,000</option>
                <option value="10k-25k">₹10,000 – ₹25,000</option>
                <option value="25k-50k">₹25,000 – ₹50,000</option>
                <option value="50k+">₹50,000+</option>
              </select>
            </div>
          </div>
          {/* Sort Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Sort:</label>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={selectStyle}>
              <option value="recommended">Recommended</option>
              <option value="rating">Top Rated</option>
              <option value="experience">Most Experienced</option>
              <option value="price-low">Lowest Price</option>
              <option value="price-high">Highest Price</option>
              <option value="booked">Most Booked</option>
            </select>
          </div>
        </div>

        {/* Count */}
        <p style={{ color: 'var(--text-muted)', marginBottom: '16px', fontSize: '0.9rem' }}>
          {filtered.length} artists found
          {totalPages > 1 && <span style={{ fontSize: '0.85rem', marginLeft: '8px' }}>(Page {currentPage} of {totalPages})</span>}
        </p>

        <div className="grid-2" style={{ gap: '32px' }}>
          {/* Left — Artist Cards — PRESERVED layout with enhancements */}
          <div>
            {paginatedArtists.map(artist => (
              <div key={artist.id} className="card" style={{
                marginBottom: '16px', cursor: 'pointer', padding: '20px',
                border: selectedArtist?.id === artist.id ? '2px solid var(--primary)' : undefined
              }} onClick={() => { setSelectedArtist(artist); setSelectedDate(null); setActiveTab('services'); }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <img src={artist.image} alt={artist.name} style={{
                    width: '72px', height: '72px', borderRadius: '50%', flexShrink: 0,
                    objectFit: 'cover', border: '3px solid var(--primary)',
                  }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div>
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          {artist.name}
                          {/* Verified badge for experienced artists */}
                          {getExpYears(artist.experience) >= 10 && (
                            <BadgeCheck size={16} style={{ color: '#059669' }} title="Verified Artist" />
                          )}
                        </h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{artist.specialty} Specialist</p>
                      </div>
                      {/* Artist Badges — enhanced */}
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {renderBadge(artist.badge)}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Star size={14} fill="var(--accent)" stroke="var(--accent)" /> {artist.rating} ({artist.reviews})
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                        <MapPin size={14} /> {artist.location}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                        <Clock size={14} /> {artist.experience}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                      <p style={{ fontWeight: 700, color: 'var(--primary)' }}>From ₹{artist.price.toLocaleString()}</p>
                      {/* Quick action buttons */}
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button onClick={(e) => { e.stopPropagation(); setSelectedArtist(artist); setActiveTab('services'); }}
                          style={{ display: 'flex', alignItems: 'center', gap: '3px', padding: '4px 10px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer' }}>
                          <Eye size={12} /> View
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); window.open(`tel:+919876543210`); }}
                          style={{ display: 'flex', alignItems: 'center', gap: '3px', padding: '4px 10px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer' }}>
                          <Phone size={12} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); window.open(`https://wa.me/919876543210?text=Hi ${artist.name}, I'm interested in booking for my wedding.`); }}
                          style={{ display: 'flex', alignItems: 'center', gap: '3px', padding: '4px 10px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 600, border: '1px solid #25D366', background: 'rgba(37,211,102,0.1)', color: '#25D366', cursor: 'pointer' }}>
                          <MessageCircle size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '24px', flexWrap: 'wrap' }}>
                <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 14px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', opacity: currentPage === 1 ? 0.4 : 1 }}>
                  <ChevronLeft size={16} /> Prev
                </button>
                {getPageNumbers().map(page => (
                  <button key={page} onClick={() => goToPage(page)} style={{
                    width: '36px', height: '36px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 700,
                    border: currentPage === page ? '2px solid var(--primary)' : '1px solid var(--border)',
                    background: currentPage === page ? 'var(--primary)' : 'var(--surface)',
                    color: currentPage === page ? 'white' : 'var(--text)', cursor: 'pointer',
                    boxShadow: currentPage === page ? '0 4px 12px rgba(139,26,43,0.3)' : 'none',
                  }}>{page}</button>
                ))}
                <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 14px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', opacity: currentPage === totalPages ? 0.4 : 1 }}>
                  Next <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Right — Detail Panel — PRESERVED with Profile Tabs added */}
          <div>
            {selectedArtist ? (
              <div className="card" style={{ padding: '24px', position: 'sticky', top: 'calc(var(--nav-height) + 24px)' }}>
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <img src={selectedArtist.image} alt={selectedArtist.name} style={{
                    width: '96px', height: '96px', borderRadius: '50%', margin: '0 auto 12px',
                    objectFit: 'cover', border: '3px solid var(--primary)',
                  }} />
                  <h3 style={{ fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                    {selectedArtist.name}
                    {getExpYears(selectedArtist.experience) >= 10 && <BadgeCheck size={18} style={{ color: '#059669' }} />}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{selectedArtist.bio}</p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
                    {renderBadge(selectedArtist.badge)}
                    {getExpYears(selectedArtist.experience) >= 10 && renderBadge('verified')}
                  </div>
                </div>

                {/* Profile Tabs */}
                <div style={{ display: 'flex', gap: '0', marginBottom: '20px', borderBottom: '2px solid var(--border)' }}>
                  {[
                    { key: 'services', label: 'Portfolio' },
                    { key: 'reviews', label: 'Reviews' },
                    { key: 'packages', label: 'Packages' },
                    { key: 'availability', label: 'Availability' },
                  ].map(tab => (
                    <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
                      flex: 1, padding: '10px 8px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                      border: 'none', background: 'transparent',
                      color: activeTab === tab.key ? 'var(--primary)' : 'var(--text-muted)',
                      borderBottom: activeTab === tab.key ? '2px solid var(--primary)' : '2px solid transparent',
                      marginBottom: '-2px', transition: 'all 0.2s',
                    }}>{tab.label}</button>
                  ))}
                </div>

                {/* Tab: Portfolio / Services */}
                {activeTab === 'services' && (
                  <>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', marginBottom: '12px' }}>Services</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                      {selectedArtist.services.map(s => (
                        <span key={s} style={{
                          padding: '6px 14px', background: 'var(--bg-alt)', borderRadius: '20px',
                          fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px'
                        }}><Check size={14} color="var(--success)" /> {s}</span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={14} fill="var(--accent)" stroke="var(--accent)" /> {selectedArtist.rating} ({selectedArtist.reviews} reviews)</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {selectedArtist.experience}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} /> {selectedArtist.location}</span>
                    </div>
                  </>
                )}

                {/* Tab: Reviews */}
                {activeTab === 'reviews' && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                      <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>{selectedArtist.rating}</div>
                      <div>
                        <div style={{ display: 'flex', gap: '2px' }}>
                          {[1,2,3,4,5].map(i => <Star key={i} size={14} fill={i <= Math.round(selectedArtist.rating) ? 'var(--accent)' : 'var(--border)'} stroke={i <= Math.round(selectedArtist.rating) ? 'var(--accent)' : 'var(--border)'} />)}
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{selectedArtist.reviews} reviews</p>
                      </div>
                    </div>
                    {mockReviews.map((r, i) => (
                      <div key={i} style={{ padding: '12px 0', borderTop: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{r.name}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.date}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '2px', marginBottom: '4px' }}>
                          {[1,2,3,4,5].map(j => <Star key={j} size={11} fill={j <= Math.round(r.rating) ? 'var(--accent)' : 'var(--border)'} stroke={j <= Math.round(r.rating) ? 'var(--accent)' : 'var(--border)'} />)}
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{r.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab: Packages */}
                {activeTab === 'packages' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {mockPackages.map((pkg, i) => (
                      <div key={pkg.name} style={{
                        padding: '16px', borderRadius: '12px',
                        border: i === 1 ? '2px solid var(--primary)' : '1px solid var(--border)',
                        background: i === 1 ? 'var(--bg-alt)' : 'transparent', position: 'relative',
                      }}>
                        {i === 1 && <span style={{ position: 'absolute', top: '-10px', right: '12px', padding: '2px 10px', borderRadius: '10px', fontSize: '0.68rem', fontWeight: 700, background: 'var(--primary)', color: 'white' }}>POPULAR</span>}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem' }}>{pkg.name}</h4>
                          <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>₹{pkg.price.toLocaleString()}</span>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {pkg.features.map(f => (
                            <span key={f} style={{ padding: '3px 10px', background: 'var(--bg-alt)', borderRadius: '12px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <Check size={11} color="var(--success)" /> {f}
                            </span>
                          ))}
                        </div>
                        <button className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: '12px', justifyContent: 'center' }}
                          onClick={() => {
                            addItem({ id: `${selectedArtist.id}-${pkg.name}`, name: `${selectedArtist.name} — ${pkg.name} Package`, price: pkg.price, image: selectedArtist.image, category: 'Makeup', selectedSize: pkg.name }, 1);
                            setBooked(true); setTimeout(() => setBooked(false), 2000);
                          }}>
                          <ShoppingBag size={14} /> {booked ? 'Added!' : `Book ${pkg.name}`}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab: Availability — PRESERVED existing calendar */}
                {activeTab === 'availability' && (
                  <>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', marginBottom: '12px' }}>
                      <Calendar size={16} style={{ display: 'inline', marginRight: '6px' }} />Availability — May 2026
                    </h4>
                    <div className="calendar-grid">
                      {dayNames.map(d => <div key={d} className="calendar-day-name">{d}</div>)}
                      {[...Array(firstDay)].map((_, i) => <div key={`e${i}`} className="calendar-day empty" />)}
                      {[...Array(daysInMonth)].map((_, i) => {
                        const day = i + 1;
                        const isAvail = selectedArtist.available.includes(day);
                        const isSel = selectedDate === day;
                        return (
                          <div key={day}
                            className={`calendar-day ${isAvail ? 'available' : 'booked'} ${isSel ? 'selected' : ''}`}
                            onClick={() => isAvail && setSelectedDate(day)}
                          >{day}</div>
                        );
                      })}
                    </div>
                    {selectedDate && (
                      <div style={{ marginTop: '16px', padding: '16px', background: 'var(--bg-alt)', borderRadius: 'var(--radius-sm)' }}>
                        <p style={{ fontWeight: 600 }}>📌 May {selectedDate}, 2026 — ₹{selectedArtist.price.toLocaleString()}</p>
                        <button className="btn btn-primary" style={{ marginTop: '12px', width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '6px' }} onClick={handleBookArtist}>
                          {booked ? (<><Check size={16} /> Added to Cart!</>) : (<><ShoppingBag size={16} /> Book {selectedArtist.name}</>)}
                        </button>
                      </div>
                    )}
                  </>
                )}

                {/* Booking Actions — always visible */}
                <div style={{ marginTop: '20px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}
                    onClick={() => setActiveTab('availability')}>
                    <Calendar size={14} /> Check Availability
                  </button>
                  <button style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', padding: '8px 16px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid #25D366', background: 'rgba(37,211,102,0.1)', color: '#25D366', cursor: 'pointer' }}
                    onClick={() => window.open(`https://wa.me/919876543210?text=Hi ${selectedArtist.name}, I'm interested in booking for my wedding.`)}>
                    <MessageCircle size={14} /> WhatsApp
                  </button>
                  <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', padding: '8px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer' }}
                    onClick={() => window.open('tel:+919876543210')}>
                    <Phone size={14} /> Call
                  </button>
                </div>
              </div>
            ) : (
              <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '16px' }}>💄</div>
                <h3 style={{ fontFamily: 'var(--font-heading)' }}>Select an Artist</h3>
                <p style={{ color: 'var(--text-muted)' }}>Click on any artist to view their profile, services, and book an appointment.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
