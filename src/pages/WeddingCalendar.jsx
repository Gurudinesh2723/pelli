import { useState, useMemo } from 'react';
import { Plus, Trash2, Clock, MapPin, Bell, Calendar, ChevronDown, ChevronUp, Download, Eye, List, Grid, BarChart3 } from 'lucide-react';

const eventCategories = ['All', 'Wedding', 'Reception', 'Haldi', 'Mehendi', 'Sangeet', 'Engagement', 'Bachelor Party', 'Bridal Shower', 'Custom Event'];
const categoryEmojis = { Wedding: '💍', Reception: '🎉', Haldi: '💛', Mehendi: '🌿', Sangeet: '🎵', Engagement: '💎', 'Bachelor Party': '🥳', 'Bridal Shower': '🌸', 'Custom Event': '📌' };
const categoryColors = { Wedding: '#8B1A2B', Reception: '#D4A853', Haldi: '#F1C40F', Mehendi: '#27AE60', Sangeet: '#E74C3C', Engagement: '#9B59B6', 'Bachelor Party': '#3498DB', 'Bridal Shower': '#E91E63', 'Custom Event': '#607D8B' };

const defaultEvents = [
  { id: 1, name: 'Haldi Ceremony', date: '2026-06-10', time: '10:00 AM', location: 'Home', color: '#F1C40F', notify: true, category: 'Haldi', vendors: [], budget: 50000, spent: 0, tasks: [], notes: '' },
  { id: 2, name: 'Mehendi Night', date: '2026-06-11', time: '06:00 PM', location: 'Garden Hall', color: '#27AE60', notify: true, category: 'Mehendi', vendors: [], budget: 75000, spent: 0, tasks: [], notes: '' },
  { id: 3, name: 'Sangeet & Cocktail', date: '2026-06-12', time: '07:00 PM', location: 'Grand Ballroom', color: '#E74C3C', notify: true, category: 'Sangeet', vendors: [], budget: 150000, spent: 0, tasks: [], notes: '' },
  { id: 4, name: 'Wedding Ceremony', date: '2026-06-13', time: '09:00 AM', location: 'Temple Grounds', color: '#8B1A2B', notify: true, category: 'Wedding', vendors: [], budget: 500000, spent: 0, tasks: [], notes: '' },
  { id: 5, name: 'Reception', date: '2026-06-13', time: '07:00 PM', location: 'Royal Palace Hall', color: '#D4A853', notify: true, category: 'Reception', vendors: [], budget: 300000, spent: 0, tasks: [], notes: '' },
];

const autoTemplates = [
  { name: 'Haldi Ceremony', category: 'Haldi', color: '#F1C40F', daysBefore: 3, time: '10:00 AM' },
  { name: 'Mehendi Night', category: 'Mehendi', color: '#27AE60', daysBefore: 2, time: '06:00 PM' },
  { name: 'Sangeet & Cocktail', category: 'Sangeet', color: '#E74C3C', daysBefore: 1, time: '07:00 PM' },
  { name: 'Wedding Ceremony', category: 'Wedding', color: '#8B1A2B', daysBefore: 0, time: '09:00 AM' },
  { name: 'Reception', category: 'Reception', color: '#D4A853', daysBefore: 0, time: '07:00 PM' },
];

export default function WeddingCalendar() {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('vivaha_calendar');
    if (saved) {
      try {
        return JSON.parse(saved).map(e => ({ category: 'Custom Event', vendors: [], budget: 0, spent: 0, tasks: [], notes: '', ...e }));
      } catch { return defaultEvents; }
    }
    return defaultEvents;
  });
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', date: '', time: '', location: '', color: '#8B1A2B', notify: true, category: 'Custom Event', budget: '', notes: '' });
  const [weddingDate, setWeddingDate] = useState(() => localStorage.getItem('vivaha_wedding_date') || '');
  const [viewMode, setViewMode] = useState('list');
  const [filterCat, setFilterCat] = useState('All');
  const [expandedId, setExpandedId] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(!localStorage.getItem('vivaha_wedding_date'));

  const save = (updated) => { setEvents(updated); localStorage.setItem('vivaha_calendar', JSON.stringify(updated)); };

  const setWedDate = (d) => { setWeddingDate(d); localStorage.setItem('vivaha_wedding_date', d); setShowDatePicker(false); };

  // Auto generate template events
  const generateTemplates = () => {
    if (!weddingDate) return;
    const wd = new Date(weddingDate);
    const newEvents = autoTemplates.map((t, i) => {
      const ed = new Date(wd);
      ed.setDate(ed.getDate() - t.daysBefore);
      return { id: Date.now() + i, name: t.name, date: ed.toISOString().split('T')[0], time: t.time, location: '', color: t.color, notify: true, category: t.category, vendors: [], budget: 0, spent: 0, tasks: [], notes: '' };
    });
    save([...events.filter(e => !autoTemplates.some(t => t.name === e.name)), ...newEvents].sort((a, b) => new Date(a.date) - new Date(b.date)));
  };

  const addEvent = () => {
    if (!form.name || !form.date) return;
    save([...events, { ...form, id: Date.now(), budget: +form.budget || 0, vendors: [], spent: 0, tasks: [] }].sort((a, b) => new Date(a.date) - new Date(b.date)));
    setForm({ name: '', date: '', time: '', location: '', color: '#8B1A2B', notify: true, category: 'Custom Event', budget: '', notes: '' });
    setShowAdd(false);
  };

  const removeEvent = (id) => save(events.filter(e => e.id !== id));
  const toggleNotify = (id) => save(events.map(e => e.id === id ? { ...e, notify: !e.notify } : e));
  const updateEvent = (id, field, val) => save(events.map(e => e.id === id ? { ...e, [field]: val } : e));

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const daysUntil = (d) => { const diff = Math.ceil((new Date(d) - new Date()) / 86400000); return diff > 0 ? `${diff} days away` : diff === 0 ? 'Today!' : 'Passed'; };
  const daysUntilWedding = weddingDate ? Math.ceil((new Date(weddingDate) - new Date()) / 86400000) : null;
  const weeksUntil = daysUntilWedding ? Math.floor(daysUntilWedding / 7) : null;
  const monthsUntil = daysUntilWedding ? Math.floor(daysUntilWedding / 30) : null;

  const filtered = filterCat === 'All' ? events : events.filter(e => e.category === filterCat);

  // Month view grouping
  const monthGroups = useMemo(() => {
    const groups = {};
    filtered.forEach(e => {
      const key = new Date(e.date).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
      if (!groups[key]) groups[key] = [];
      groups[key].push(e);
    });
    return Object.entries(groups);
  }, [filtered]);

  // Export ICS
  const exportICS = () => {
    let ics = 'BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Vivaha//Calendar//EN\n';
    events.forEach(e => {
      const d = e.date.replace(/-/g, '');
      ics += `BEGIN:VEVENT\nDTSTART:${d}T090000\nSUMMARY:${e.name}\nLOCATION:${e.location || ''}\nDESCRIPTION:${e.notes || e.category}\nEND:VEVENT\n`;
    });
    ics += 'END:VCALENDAR';
    const blob = new Blob([ics], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'vivaha_wedding.ics'; a.click();
  };

  const inp = { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', marginTop: '4px' };
  const lbl = { fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' };

  return (
    <div className="page-container">
      <div style={{ textAlign: 'center', padding: '48px 24px 32px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem' }}>🗓️ Wedding Calendar</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '12px auto' }}>Plan every event — haldi, sangeet, mehendi, wedding, reception. Never miss a moment.</p>
      </div>

      <div className="container" style={{ maxWidth: '900px', padding: '0 24px 60px' }}>
        {/* Wedding Countdown */}
        {weddingDate && daysUntilWedding > 0 ? (
          <div style={{ background: 'linear-gradient(135deg, var(--primary), #d4a853)', borderRadius: 'var(--radius)', padding: '24px', marginBottom: '24px', color: 'white', textAlign: 'center' }}>
            <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>Wedding Date: {new Date(weddingDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '12px' }}>
              <div><p style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}>{daysUntilWedding}</p><p style={{ fontSize: '0.75rem', opacity: 0.8 }}>Days</p></div>
              <div><p style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}>{weeksUntil}</p><p style={{ fontSize: '0.75rem', opacity: 0.8 }}>Weeks</p></div>
              <div><p style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}>{monthsUntil}</p><p style={{ fontSize: '0.75rem', opacity: 0.8 }}>Months</p></div>
            </div>
            <button onClick={() => setShowDatePicker(true)} style={{ marginTop: '12px', padding: '6px 14px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '0.78rem', cursor: 'pointer' }}>Change Date</button>
          </div>
        ) : (
          <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '24px', marginBottom: '24px', textAlign: 'center' }}>
            <p style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '12px' }}>💍 Set Your Wedding Date</p>
            <input type="date" value={weddingDate} onChange={e => setWedDate(e.target.value)} style={{ ...inp, maxWidth: '250px', margin: '0 auto', display: 'block' }} />
            {weddingDate && <button onClick={generateTemplates} className="btn btn-primary btn-sm" style={{ marginTop: '12px' }}>✨ Auto-Generate Events</button>}
          </div>
        )}

        {showDatePicker && weddingDate && (
          <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '20px', marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'center' }}>
            <input type="date" value={weddingDate} onChange={e => setWedDate(e.target.value)} style={inp} />
            <button onClick={generateTemplates} className="btn btn-primary btn-sm">✨ Auto-Generate</button>
            <button onClick={() => setShowDatePicker(false)} style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px 14px', cursor: 'pointer', color: 'var(--text)' }}>Close</button>
          </div>
        )}

        {/* Action Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Plus size={16} /> Add Event</button>
            <select value={filterCat} onChange={e => setFilterCat(e.target.value)} style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', borderColor: filterCat !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
              {eventCategories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Events' : `${categoryEmojis[c] || ''} ${c}`}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            {[{ mode: 'list', icon: <List size={16} />, label: 'List' }, { mode: 'month', icon: <Grid size={16} />, label: 'Month' }, { mode: 'timeline', icon: <BarChart3 size={16} />, label: 'Timeline' }].map(v => (
              <button key={v.mode} onClick={() => setViewMode(v.mode)} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '7px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, border: '1px solid var(--border)', background: viewMode === v.mode ? 'var(--primary)' : 'var(--surface)', color: viewMode === v.mode ? 'white' : 'var(--text)', cursor: 'pointer' }}>{v.icon} {v.label}</button>
            ))}
            <button onClick={exportICS} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '7px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer' }}><Download size={14} /> Export</button>
          </div>
        </div>

        {/* Add form */}
        {showAdd && (
          <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '24px', marginBottom: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
              <div><label style={lbl}>Event Name *</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Sangeet" style={inp} /></div>
              <div><label style={lbl}>Date *</label><input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={inp} /></div>
              <div><label style={lbl}>Category</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value, color: categoryColors[e.target.value] || '#8B1A2B' })} style={inp}>{eventCategories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}</select></div>
              <div><label style={lbl}>Time</label><input value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} placeholder="7:00 PM" style={inp} /></div>
              <div><label style={lbl}>Location</label><input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="Venue name" style={inp} /></div>
              <div><label style={lbl}>Budget ₹</label><input type="number" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} placeholder="100000" style={inp} /></div>
            </div>
            <div style={{ marginTop: '12px' }}><label style={lbl}>Notes</label><input value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Optional notes..." style={inp} /></div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px', alignItems: 'center' }}>
              <input type="color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} style={{ width: '40px', height: '40px', border: 'none', cursor: 'pointer', borderRadius: '8px' }} />
              <button className="btn btn-primary" onClick={addEvent}>Save Event</button>
              <button className="btn" style={{ border: '1px solid var(--border)' }} onClick={() => setShowAdd(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Event views */}
        {viewMode === 'month' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {monthGroups.map(([month, evts]) => (
              <div key={month}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '12px', color: 'var(--primary)' }}>📅 {month}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px' }}>
                  {evts.map(event => (
                    <div key={event.id} style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '16px', borderLeft: `4px solid ${event.color}` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <div>
                          <span style={{ fontSize: '0.68rem', padding: '2px 8px', borderRadius: '6px', background: event.color + '18', color: event.color, fontWeight: 700 }}>{categoryEmojis[event.category] || '📌'} {event.category}</span>
                          <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', marginTop: '6px' }}>{event.name}</h4>
                        </div>
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: event.color }}>{daysUntil(event.date)}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '12px', marginTop: '8px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        <span><Calendar size={12} /> {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                        {event.time && <span><Clock size={12} /> {event.time}</span>}
                      </div>
                      {event.location && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}><MapPin size={12} /> {event.location}</div>}
                      {event.budget > 0 && <div style={{ fontSize: '0.72rem', marginTop: '6px', color: '#059669', fontWeight: 600 }}>Budget: ₹{event.budget.toLocaleString()}</div>}
                      <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                        <button onClick={() => toggleNotify(event.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: event.notify ? 'var(--accent)' : 'var(--text-muted)' }}><Bell size={14} fill={event.notify ? 'var(--accent)' : 'none'} /></button>
                        <button onClick={() => removeEvent(event.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--error, #ef4444)' }}><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : viewMode === 'timeline' ? (
          <div style={{ position: 'relative', paddingLeft: '40px' }}>
            <div style={{ position: 'absolute', left: '18px', top: '0', bottom: '0', width: '3px', background: 'var(--border)', borderRadius: '2px' }}></div>
            {filtered.map((event, i) => (
              <div key={event.id} style={{ position: 'relative', marginBottom: '24px' }}>
                <div style={{ position: 'absolute', left: '-31px', top: '12px', width: '24px', height: '24px', borderRadius: '50%', background: event.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: 'white', fontWeight: 700, zIndex: 1, border: '3px solid var(--bg)' }}>{i + 1}</div>
                <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '16px 20px', borderLeft: `4px solid ${event.color}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: '0.68rem', padding: '2px 8px', borderRadius: '6px', background: event.color + '18', color: event.color, fontWeight: 700 }}>{categoryEmojis[event.category] || '📌'} {event.category}</span>
                      <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', marginTop: '4px' }}>{event.name}</h4>
                    </div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: event.color }}>{daysUntil(event.date)}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', marginTop: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <span><Calendar size={13} /> {formatDate(event.date)}</span>
                    {event.time && <span><Clock size={13} /> {event.time}</span>}
                    {event.location && <span><MapPin size={13} /> {event.location}</span>}
                  </div>
                  {event.budget > 0 && <div style={{ fontSize: '0.75rem', marginTop: '6px', fontWeight: 600, color: '#059669' }}>💰 Budget: ₹{event.budget.toLocaleString()}</div>}
                  <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                    <button onClick={() => toggleNotify(event.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: event.notify ? 'var(--accent)' : 'var(--text-muted)' }}><Bell size={14} fill={event.notify ? 'var(--accent)' : 'none'} /></button>
                    <button onClick={() => removeEvent(event.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--error, #ef4444)' }}><Trash2 size={14} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List View — PRESERVED original design */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filtered.map(event => (
              <div key={event.id}>
                <div style={{
                  background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '20px 24px',
                  borderLeft: `5px solid ${event.color}`, display: 'flex', alignItems: 'center', gap: '20px',
                  transition: 'transform 0.2s', cursor: 'default',
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateX(8px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = ''}
                >
                  <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: event.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '1.3rem' }}>{categoryEmojis[event.category] || '📌'}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem' }}>{event.name}</h3>
                      <span style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '6px', background: event.color + '18', color: event.color, fontWeight: 700 }}>{event.category}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', marginTop: '4px', fontSize: '0.82rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={13} /> {formatDate(event.date)}</span>
                      {event.time && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={13} /> {event.time}</span>}
                      {event.location && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={13} /> {event.location}</span>}
                      {event.budget > 0 && <span style={{ color: '#059669', fontWeight: 600 }}>💰 ₹{event.budget.toLocaleString()}</span>}
                    </div>
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: event.color, whiteSpace: 'nowrap' }}>{daysUntil(event.date)}</span>
                  <button onClick={() => setExpandedId(expandedId === event.id ? null : event.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>{expandedId === event.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</button>
                  <button onClick={() => toggleNotify(event.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: event.notify ? 'var(--accent)' : 'var(--text-muted)' }} title="Toggle notification">
                    <Bell size={18} fill={event.notify ? 'var(--accent)' : 'none'} />
                  </button>
                  <button onClick={() => removeEvent(event.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--error, #ef4444)' }}><Trash2 size={16} /></button>
                </div>

                {/* Expanded details */}
                {expandedId === event.id && (
                  <div style={{ background: 'var(--bg-alt)', borderRadius: '0 0 var(--radius) var(--radius)', border: '1px solid var(--border)', borderTop: 'none', padding: '16px 24px', marginTop: '-4px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', fontSize: '0.82rem' }}>
                      <div><label style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Venue</label><input value={event.location || ''} onChange={e => updateEvent(event.id, 'location', e.target.value)} placeholder="Venue" style={{ ...inp, fontSize: '0.82rem', padding: '8px 12px' }} /></div>
                      <div><label style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Budget ₹</label><input type="number" value={event.budget || ''} onChange={e => updateEvent(event.id, 'budget', +e.target.value)} placeholder="0" style={{ ...inp, fontSize: '0.82rem', padding: '8px 12px' }} /></div>
                      <div><label style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Spent ₹</label><input type="number" value={event.spent || ''} onChange={e => updateEvent(event.id, 'spent', +e.target.value)} placeholder="0" style={{ ...inp, fontSize: '0.82rem', padding: '8px 12px' }} /></div>
                    </div>
                    {event.budget > 0 && (
                      <div style={{ marginTop: '10px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                          <span>Spent: ₹{(event.spent || 0).toLocaleString()}</span>
                          <span>Remaining: ₹{Math.max(0, event.budget - (event.spent || 0)).toLocaleString()}</span>
                        </div>
                        <div style={{ height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${Math.min(100, ((event.spent || 0) / event.budget) * 100)}%`, background: (event.spent || 0) > event.budget ? 'var(--error, #ef4444)' : event.color, borderRadius: '3px' }}></div>
                        </div>
                      </div>
                    )}
                    <div style={{ marginTop: '10px' }}><label style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Notes</label><input value={event.notes || ''} onChange={e => updateEvent(event.id, 'notes', e.target.value)} placeholder="Add notes..." style={{ ...inp, fontSize: '0.82rem', padding: '8px 12px' }} /></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>🗓️</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>No events found</h3>
            <p style={{ color: 'var(--text-muted)' }}>Add your first wedding event!</p>
          </div>
        )}

        {/* Summary */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '16px 20px', marginTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{filtered.length} events planned</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            {Object.entries(categoryEmojis).slice(0, 6).map(([cat, emoji]) => {
              const count = events.filter(e => e.category === cat).length;
              if (count === 0) return null;
              return <span key={cat} style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: '10px', background: (categoryColors[cat] || '#666') + '18', color: categoryColors[cat] || '#666', fontWeight: 700 }}>{emoji} {count}</span>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
