import { useState, useRef, useEffect } from 'react';
import { venues as staticVenues, venueLocations as staticLocations } from '../data/venues';
import { Star, MapPin, Users, Check, ChevronDown, ChevronUp, ShoppingBag, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import indiaMap from '@svg-maps/india';

// Pin positions as % of SVG viewBox (0 0 612 696)
// Tuned for clear label visibility and no overlapping
const indiaRegions = [
  { name: 'Delhi', x: 31, y: 29.5, color: '#E74C3C' },
  { name: 'Mumbai', x: 16, y: 57, color: '#9B59B6' },
  { name: 'Bangalore', x: 28, y: 73, color: '#3498DB' },
  { name: 'Chennai', x: 44, y: 80, color: '#1ABC9C' },
  { name: 'Hyderabad', x: 38, y: 64, color: '#F39C12' },
  { name: 'Jaipur', x: 25, y: 34, color: '#E67E22' },
  { name: 'Kolkata', x: 64, y: 44, color: '#2ECC71' },
  { name: 'Goa', x: 18, y: 72, color: '#E91E63' },
  { name: 'Kerala', x: 24, y: 88, color: '#00BCD4' },
  { name: 'Udaipur', x: 18, y: 43, color: '#FF5722' },
  { name: 'Pune', x: 20, y: 62, color: '#673AB7' },
  { name: 'Chandigarh', x: 29, y: 22.5, color: '#4CAF50' },
  { name: 'Lucknow', x: 44, y: 36, color: '#FF9800' },
  { name: 'Agra', x: 35, y: 33, color: '#795548' },
  { name: 'Shimla', x: 30, y: 17, color: '#607D8B' },
  { name: 'Ooty', x: 32, y: 81, color: '#8BC34A' },
  { name: 'Coimbatore', x: 26, y: 79, color: '#CDDC39' },
  { name: 'Jodhpur', x: 15, y: 37, color: '#03A9F4' },
];

export default function Venues() {
  const [activeLocation, setActiveLocation] = useState('All');
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showAllVenues, setShowAllVenues] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentMonth] = useState(new Date(2026, 4));
  const listRef = useRef(null);
  const { addItem } = useCart();
  const [venueBooked, setVenueBooked] = useState(false);
  const [venues, setVenues] = useState(staticVenues);
  const [venueLocations, setVenueLocations] = useState(staticLocations);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dataRes, locRes] = await Promise.all([
          fetch('/api/venues'),
          fetch('/api/venues/locations'),
        ]);
        const dataJson = await dataRes.json();
        const locJson = await locRes.json();
        if (dataJson.success && dataJson.venues?.length) setVenues(dataJson.venues);
        if (locJson.success && locJson.locations?.length) setVenueLocations(locJson.locations);
      } catch (err) {
        console.error('Failed to fetch venues:', err);
      }
    };
    fetchData();
  }, []);

  const filteredLocations = venueLocations.filter(loc =>
    loc.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filtered = activeLocation === 'All' ? venues : venues.filter(v => v.location === activeLocation);
  const displayVenues = showAllVenues ? filtered : filtered.slice(0, 10);
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthName = currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });

  const handleRegionClick = (region) => {
    setActiveLocation(region);
    setSelectedVenue(null);
    setSelectedDate(null);
    setShowAllVenues(false);
    listRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb"><a href="/">Home</a> / <span>Venues</span></div>
          <h1>🏛️ Wedding Venues</h1>
          <p>Discover and book the perfect venue for your dream wedding celebration.</p>
        </div>
      </div>
      <div className="container" style={{ paddingBottom: '80px' }}>
        {/* India Map Section — Side-by-Side */}
        <div className="india-map-section">
          <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '4px', fontSize: '1.3rem' }}>
            🏛️ Explore Venues Across India
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Click on any city or select from the dropdown to browse wedding venues
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px', alignItems: 'start' }}>
            {/* Map (left) */}
            <div className="india-map-container">
              <svg
                viewBox={indiaMap.viewBox}
                className="india-map-svg"
                style={{ width: '100%', height: '100%' }}
              >
                {indiaMap.locations.map((location) => (
                  <path
                    key={location.id}
                    d={location.path}
                    fill="rgba(139,26,43,0.12)"
                    stroke="var(--primary)"
                    strokeWidth="0.8"
                    style={{ transition: 'fill 0.2s, stroke 0.2s', cursor: 'default' }}
                    onMouseEnter={(e) => { e.target.style.fill = 'rgba(139,26,43,0.35)'; }}
                    onMouseLeave={(e) => { e.target.style.fill = 'rgba(139,26,43,0.12)'; }}
                  >
                    <title>{location.name}</title>
                  </path>
                ))}
              </svg>
              {indiaRegions.map(r => {
                const count = venues.filter(v => v.location === r.name).length;
                const isActive = activeLocation === r.name;
                return (
                  <button key={r.name}
                    className={`map-pin ${isActive ? 'active' : ''} ${activeLocation !== 'All' && !isActive ? 'dim' : ''}`}
                    style={{ left: `${r.x}%`, top: `${r.y}%`, '--pin-color': r.color }}
                    onClick={() => handleRegionClick(r.name)}
                    title={`${r.name} — ${count} venues`}
                  >
                    <span className="map-pin-dot" />
                    <span className="map-pin-label">{r.name}</span>
                    {count > 0 && <span className="map-pin-count">{count}</span>}
                    {isActive && <span className="map-pin-pulse" />}
                  </button>
                );
              })}
            </div>

            {/* Dropdown Panel (right) */}
            <div style={{ position: 'relative', zIndex: 50 }}>
              {/* Dropdown toggle button */}
              <div
                onClick={() => setShowDropdown(!showDropdown)}
                style={{
                  padding: '14px 18px', borderRadius: 'var(--radius)',
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  fontSize: '0.95rem', fontWeight: 600, boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={16} color="var(--primary)" />
                  {activeLocation === 'All' ? 'All Locations' : activeLocation}
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, background: 'var(--primary)', color: '#fff', padding: '2px 8px', borderRadius: '10px' }}>
                    {filtered.length}
                  </span>
                </span>
                <ChevronDown size={18} style={{ transform: showDropdown ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </div>

              {/* Dropdown content */}
              {showDropdown && (
                <div style={{
                  position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 200,
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)', boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
                  marginTop: '4px', overflow: 'hidden',
                }}>
                  <div style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)' }}>
                    <input
                      type="text" placeholder="🔍 Search city or state..."
                      value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                      style={{
                        width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border)', background: 'var(--bg-alt)',
                        color: 'var(--text-primary)', fontSize: '0.85rem', outline: 'none',
                        boxSizing: 'border-box',
                      }}
                      autoFocus
                    />
                  </div>
                  <div style={{ maxHeight: '350px', overflowY: 'auto', padding: '6px 8px' }}>
                    {filteredLocations.map(loc => {
                      const locCount = loc === 'All' ? venues.length : venues.filter(v => v.location === loc).length;
                      return (
                        <button key={loc}
                          onClick={() => { setActiveLocation(loc); setShowDropdown(false); setSearchQuery(''); setSelectedVenue(null); setShowAllVenues(false); listRef.current?.scrollIntoView({ behavior: 'smooth' }); }}
                          style={{
                            width: '100%', padding: '10px 14px', borderRadius: 'var(--radius-sm)',
                            border: 'none', cursor: 'pointer', textAlign: 'left',
                            background: activeLocation === loc ? 'var(--primary)' : 'transparent',
                            color: activeLocation === loc ? 'white' : 'var(--text-primary)',
                            fontWeight: activeLocation === loc ? 700 : 500,
                            fontSize: '0.88rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            transition: 'background 0.15s', marginBottom: '2px',
                          }}
                          onMouseEnter={e => { if (activeLocation !== loc) e.target.style.background = 'var(--bg-alt)'; }}
                          onMouseLeave={e => { if (activeLocation !== loc) e.target.style.background = 'transparent'; }}
                        >
                          <span>{loc === 'All' ? '🌍 All Locations' : `📍 ${loc}`}</span>
                          <span style={{
                            fontSize: '0.72rem', fontWeight: 700,
                            background: activeLocation === loc ? 'rgba(255,255,255,0.25)' : 'var(--bg-alt)',
                            padding: '2px 10px', borderRadius: '10px',
                          }}>
                            {locCount}
                          </span>
                        </button>
                      );
                    })}
                    {filteredLocations.length === 0 && (
                      <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        No locations match "{searchQuery}"
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Clear filter button */}
              {activeLocation !== 'All' && (
                <button onClick={() => { setActiveLocation('All'); setSelectedVenue(null); }}
                  style={{ marginTop: '10px', width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600 }}>
                  ✕ Clear Filter
                </button>
              )}
            </div>
          </div>
        </div>

        <div ref={listRef} className="grid-2" style={{ gap: '32px' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '20px' }}>
              {filtered.length} Venues {activeLocation !== 'All' ? `in ${activeLocation}` : 'Available'}
            </h3>
            {displayVenues.map(v => (
              <div key={v.id} className="card venue-list-card" style={{
                marginBottom: '16px', cursor: 'pointer',
                border: selectedVenue?.id === v.id ? '2px solid var(--primary)' : undefined
              }} onClick={() => { setSelectedVenue(v); setSelectedDate(null); }}>
                <div style={{ display: 'flex', gap: '16px', padding: '16px' }}>
                  <div style={{
                    width: '120px', height: '90px', borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden', background: 'var(--bg-alt)', flexShrink: 0
                  }}>
                    {v.image && v.image.startsWith('http') ? (
                      <img src={v.image} alt={v.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', height: '100%' }}>{v.image}</div>
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', margin: 0 }}>{v.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', margin: '4px 0' }}>
                      <MapPin size={13} /> {v.location}
                    </p>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <Star size={13} fill="var(--accent)" stroke="var(--accent)" /> {v.rating}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '3px', color: 'var(--text-muted)' }}>
                        <Users size={13} /> {v.capacity}
                      </span>
                    </div>
                    <p style={{ fontWeight: 700, color: 'var(--primary)', marginTop: '4px', fontSize: '0.95rem' }}>₹{(v.pricePerDay / 1000).toFixed(0)}K/day</p>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length > 10 && (
              <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setShowAllVenues(!showAllVenues)}>
                {showAllVenues ? <><ChevronUp size={16} /> Show Less</> : <><ChevronDown size={16} /> Show All {filtered.length} Venues</>}
              </button>
            )}
          </div>

          {/* Right Side - Calendar & Details */}
          <div>
            {selectedVenue ? (
              <div>
                <div className="card" style={{ padding: '24px', marginBottom: '20px' }}>
                  {selectedVenue.image && selectedVenue.image.startsWith('http') && (
                    <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', marginBottom: '16px', aspectRatio: '16/9' }}>
                      <img src={selectedVenue.image} alt={selectedVenue.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                  <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>{selectedVenue.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>{selectedVenue.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                    {selectedVenue.amenities.map(a => (
                      <span key={a} style={{ padding: '4px 12px', background: 'var(--bg-alt)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 500 }}>{a}</span>
                    ))}
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: '12px' }}>📅 Select Date — {monthName}</h4>
                  <div className="calendar-grid">
                    {dayNames.map(d => <div key={d} className="calendar-day-name">{d}</div>)}
                    {[...Array(firstDay)].map((_, i) => <div key={`e${i}`} className="calendar-day empty" />)}
                    {[...Array(daysInMonth)].map((_, i) => {
                      const day = i + 1;
                      const isAvail = selectedVenue.available.includes(day);
                      return (
                        <div key={day}
                          className={`calendar-day ${isAvail ? 'available' : 'booked'} ${selectedDate === day ? 'selected' : ''} ${day === 7 ? 'today' : ''}`}
                          onClick={() => isAvail && setSelectedDate(day)}
                        >{day}</div>
                      );
                    })}
                  </div>
                  {selectedDate && (
                    <div style={{ marginTop: '16px', padding: '16px', background: 'var(--bg-alt)', borderRadius: 'var(--radius-sm)' }}>
                      <p style={{ fontWeight: 600 }}>📌 Selected: May {selectedDate}, 2026</p>
                      <button className="btn btn-primary" style={{ marginTop: '12px', width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '6px' }}
                        onClick={() => {
                          addItem({ id: `${selectedVenue.id}-${selectedDate}`, name: `${selectedVenue.name} — May ${selectedDate}, 2026`, price: selectedVenue.price, image: selectedVenue.image, category: 'Venue Booking', selectedSize: `Capacity: ${selectedVenue.capacity}` }, 1);
                          setVenueBooked(true); setTimeout(() => setVenueBooked(false), 2000);
                        }}
                      >
                        {venueBooked ? (<><Check size={16} /> Added to Cart!</>) : (<><ShoppingBag size={16} /> Book This Venue</>)}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🏛️</div>
                <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>Select a Venue</h3>
                <p style={{ color: 'var(--text-muted)' }}>Click on any venue or map pin to view details, availability, and packages.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
