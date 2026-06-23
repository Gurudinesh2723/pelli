import { useState } from 'react';
import { Plus, Trash2, Clock, MapPin, Bell, Calendar } from 'lucide-react';

const defaultEvents = [
  { id: 1, name: 'Haldi Ceremony', date: '2026-06-10', time: '10:00 AM', location: 'Home', color: '#F1C40F', notify: true },
  { id: 2, name: 'Mehendi Night', date: '2026-06-11', time: '06:00 PM', location: 'Garden Hall', color: '#27AE60', notify: true },
  { id: 3, name: 'Sangeet & Cocktail', date: '2026-06-12', time: '07:00 PM', location: 'Grand Ballroom', color: '#E74C3C', notify: true },
  { id: 4, name: 'Wedding Ceremony', date: '2026-06-13', time: '09:00 AM', location: 'Temple Grounds', color: '#8B1A2B', notify: true },
  { id: 5, name: 'Reception', date: '2026-06-13', time: '07:00 PM', location: 'Royal Palace Hall', color: '#D4A853', notify: true },
];

export default function WeddingCalendar() {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('vivaha_calendar');
    return saved ? JSON.parse(saved) : defaultEvents;
  });
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', date: '', time: '', location: '', color: '#8B1A2B', notify: true });

  const save = (updated) => { setEvents(updated); localStorage.setItem('vivaha_calendar', JSON.stringify(updated)); };

  const addEvent = () => {
    if (!form.name || !form.date) return;
    save([...events, { ...form, id: Date.now() }].sort((a, b) => new Date(a.date) - new Date(b.date)));
    setForm({ name: '', date: '', time: '', location: '', color: '#8B1A2B', notify: true });
    setShowAdd(false);
  };

  const removeEvent = (id) => save(events.filter(e => e.id !== id));
  const toggleNotify = (id) => save(events.map(e => e.id === id ? { ...e, notify: !e.notify } : e));

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const daysUntil = (d) => { const diff = Math.ceil((new Date(d) - new Date()) / 86400000); return diff > 0 ? `${diff} days away` : diff === 0 ? 'Today!' : 'Passed'; };

  const inp = { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', marginTop: '4px' };

  return (
    <div className="page-container">
      <div style={{ textAlign: 'center', padding: '48px 24px 32px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem' }}>🗓️ Wedding Calendar</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '12px auto' }}>Plan every event — haldi, sangeet, mehendi, wedding, reception. Never miss a moment.</p>
      </div>

      <div className="container" style={{ maxWidth: '800px', padding: '0 24px 60px' }}>
        <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)} style={{ marginBottom: '24px' }}>
          <Plus size={18} /> Add Event
        </button>

        {showAdd && (
          <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '24px', marginBottom: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div><label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Event Name</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Sangeet" style={inp} /></div>
              <div><label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Date</label><input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={inp} /></div>
              <div><label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Time</label><input value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} placeholder="7:00 PM" style={inp} /></div>
              <div><label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Location</label><input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="Venue name" style={inp} /></div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px', alignItems: 'center' }}>
              <input type="color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} style={{ width: '40px', height: '40px', border: 'none', cursor: 'pointer' }} />
              <button className="btn btn-primary" onClick={addEvent}>Save Event</button>
              <button className="btn" style={{ border: '1px solid var(--border)' }} onClick={() => setShowAdd(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Event timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {events.map(event => (
            <div key={event.id} style={{
              background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '20px 24px',
              borderLeft: `5px solid ${event.color}`, display: 'flex', alignItems: 'center', gap: '20px',
              transition: 'transform 0.2s', cursor: 'default',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateX(8px)'}
              onMouseLeave={e => e.currentTarget.style.transform = ''}
            >
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: event.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Calendar size={24} style={{ color: event.color }} />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem' }}>{event.name}</h3>
                <div style={{ display: 'flex', gap: '16px', marginTop: '4px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={13} /> {formatDate(event.date)}</span>
                  {event.time && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={13} /> {event.time}</span>}
                  {event.location && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={13} /> {event.location}</span>}
                </div>
              </div>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: event.color, whiteSpace: 'nowrap' }}>{daysUntil(event.date)}</span>
              <button onClick={() => toggleNotify(event.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: event.notify ? 'var(--accent)' : 'var(--text-muted)' }} title="Toggle notification">
                <Bell size={18} fill={event.notify ? 'var(--accent)' : 'none'} />
              </button>
              <button onClick={() => removeEvent(event.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--error)' }}><Trash2 size={16} /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
