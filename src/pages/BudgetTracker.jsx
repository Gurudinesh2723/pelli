import { useState } from 'react';
import { Plus, Trash2, DollarSign, TrendingUp, TrendingDown, PieChart } from 'lucide-react';

const defaultItems = [
  { id: 1, name: 'Venue Booking', estimated: 300000, actual: 280000, paid: true },
  { id: 2, name: 'Catering (500 guests)', estimated: 400000, actual: 0, paid: false },
  { id: 3, name: 'Decoration', estimated: 150000, actual: 0, paid: false },
  { id: 4, name: 'Photography & Video', estimated: 100000, actual: 0, paid: false },
  { id: 5, name: 'Bridal Outfit', estimated: 80000, actual: 75000, paid: true },
  { id: 6, name: 'Groom Outfit', estimated: 40000, actual: 0, paid: false },
  { id: 7, name: 'Jewellery', estimated: 200000, actual: 0, paid: false },
  { id: 8, name: 'Music & DJ', estimated: 50000, actual: 0, paid: false },
];

export default function BudgetTracker() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('vivaha_budget');
    return saved ? JSON.parse(saved) : defaultItems;
  });
  const [newName, setNewName] = useState('');
  const [newEst, setNewEst] = useState('');

  const save = (updated) => { setItems(updated); localStorage.setItem('vivaha_budget', JSON.stringify(updated)); };

  const addItem = () => {
    if (!newName.trim() || !newEst) return;
    save([...items, { id: Date.now(), name: newName.trim(), estimated: +newEst, actual: 0, paid: false }]);
    setNewName(''); setNewEst('');
  };

  const updateActual = (id, val) => save(items.map(i => i.id === id ? { ...i, actual: +val } : i));
  const togglePaid = (id) => save(items.map(i => i.id === id ? { ...i, paid: !i.paid } : i));
  const removeItem = (id) => save(items.filter(i => i.id !== id));

  const totalEst = items.reduce((s, i) => s + i.estimated, 0);
  const totalActual = items.reduce((s, i) => s + i.actual, 0);
  const totalPaid = items.filter(i => i.paid).reduce((s, i) => s + (i.actual || i.estimated), 0);
  const diff = totalEst - totalActual;

  const st = { card: { background: 'var(--surface)', borderRadius: 'var(--radius)', padding: '24px', border: '1px solid var(--border)' } };

  return (
    <div className="page-container">
      <div style={{ textAlign: 'center', padding: '48px 24px 32px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem' }}>🧾 Budget Tracker</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '12px auto' }}>Track estimated vs actual costs. Stay on top of your wedding budget.</p>
      </div>

      <div className="container" style={{ maxWidth: '900px', padding: '0 24px 60px' }}>
        {/* Summary cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'Estimated', value: totalEst, icon: <PieChart size={20} />, color: 'var(--primary)' },
            { label: 'Actual Spent', value: totalActual, icon: <DollarSign size={20} />, color: 'var(--accent)' },
            { label: 'Already Paid', value: totalPaid, icon: <TrendingUp size={20} />, color: 'var(--success)' },
            { label: diff >= 0 ? 'Under Budget' : 'Over Budget', value: Math.abs(diff), icon: <TrendingDown size={20} />, color: diff >= 0 ? 'var(--success)' : 'var(--error)' },
          ].map((c, i) => (
            <div key={i} style={st.card}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: c.color, marginBottom: '8px' }}>{c.icon}<span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>{c.label}</span></div>
              <p style={{ fontSize: '1.5rem', fontWeight: 800 }}>₹{c.value.toLocaleString()}</p>
            </div>
          ))}
        </div>

        {/* Add new item */}
        <div style={{ ...st.card, display: 'flex', gap: '12px', marginBottom: '24px', alignItems: 'end' }}>
          <div style={{ flex: 2 }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Expense Name</label>
            <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. Flowers" style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', marginTop: '4px' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Estimated ₹</label>
            <input type="number" value={newEst} onChange={e => setNewEst(e.target.value)} placeholder="50000" style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', marginTop: '4px' }} />
          </div>
          <button className="btn btn-primary" onClick={addItem} style={{ height: '42px' }}><Plus size={18} /> Add</button>
        </div>

        {/* Item list */}
        <div style={{ ...st.card, padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--bg-alt)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>
                <th style={{ padding: '14px 16px', textAlign: 'left' }}>Expense</th>
                <th style={{ padding: '14px 16px', textAlign: 'right' }}>Estimated</th>
                <th style={{ padding: '14px 16px', textAlign: 'right' }}>Actual</th>
                <th style={{ padding: '14px 16px', textAlign: 'center' }}>Paid</th>
                <th style={{ padding: '14px 16px' }}></th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} style={{ borderTop: '1px solid var(--border)' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 600 }}>{item.name}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'right', color: 'var(--text-muted)' }}>₹{item.estimated.toLocaleString()}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <input type="number" value={item.actual || ''} onChange={e => updateActual(item.id, e.target.value)} placeholder="0" style={{ width: '100px', padding: '6px 10px', borderRadius: '6px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', textAlign: 'right' }} />
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                    <input type="checkbox" checked={item.paid} onChange={() => togglePaid(item.id)} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <button onClick={() => removeItem(item.id)} style={{ color: 'var(--error)', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
