import { useState, useEffect } from 'react';
import { makeupArtists as staticArtists, makeupSpecialties as staticSpecialties, makeupLocations as staticMakeupLocations } from '../data/makeupArtists';
import { Star, MapPin, Clock, Calendar, Check, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dataRes, filterRes] = await Promise.all([
          fetch('/api/makeup-artists'),
          fetch('/api/makeup-artists/filters'),
        ]);
        const dataJson = await dataRes.json();
        const filterJson = await filterRes.json();
        if (dataJson.success && dataJson.makeupArtists?.length) setMakeupArtists(dataJson.makeupArtists);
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

  let filtered = makeupArtists;
  if (specialty !== 'All') filtered = filtered.filter(a => a.specialty === specialty);
  if (location !== 'All') filtered = filtered.filter(a => a.location === location);

  const daysInMonth = 31;
  const firstDay = 5; // May 2026 starts on Friday
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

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
        {/* Filters */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}>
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

        <div className="grid-2" style={{ gap: '32px' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>{filtered.length} artists found</p>
            {filtered.map(artist => (
              <div key={artist.id} className="card" style={{
                marginBottom: '16px', cursor: 'pointer', padding: '20px',
                border: selectedArtist?.id === artist.id ? '2px solid var(--primary)' : undefined
              }} onClick={() => { setSelectedArtist(artist); setSelectedDate(null); }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <img src={artist.image} alt={artist.name} style={{
                    width: '72px', height: '72px', borderRadius: '50%', flexShrink: 0,
                    objectFit: 'cover', border: '3px solid var(--primary)',
                  }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div>
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>{artist.name}</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{artist.specialty} Specialist</p>
                      </div>
                      {artist.badge && <span className="badge-tag badge-trending" style={{ position: 'static' }}>⭐ Top Rated</span>}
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
                    <p style={{ fontWeight: 700, color: 'var(--primary)', marginTop: '8px' }}>From ₹{artist.price.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right - Detail */}
          <div>
            {selectedArtist ? (
              <div className="card" style={{ padding: '24px', position: 'sticky', top: 'calc(var(--nav-height) + 24px)' }}>
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <img src={selectedArtist.image} alt={selectedArtist.name} style={{
                    width: '96px', height: '96px', borderRadius: '50%', margin: '0 auto 12px',
                    objectFit: 'cover', border: '3px solid var(--primary)',
                  }} />
                  <h3 style={{ fontFamily: 'var(--font-heading)' }}>{selectedArtist.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{selectedArtist.bio}</p>
                </div>

                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', marginBottom: '12px' }}>Services</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                  {selectedArtist.services.map(s => (
                    <span key={s} style={{
                      padding: '6px 14px', background: 'var(--bg-alt)', borderRadius: '20px',
                      fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px'
                    }}><Check size={14} color="var(--success)" /> {s}</span>
                  ))}
                </div>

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
