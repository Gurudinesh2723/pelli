import { useState, useMemo, useEffect } from 'react';
import { Plus, Trash2, DollarSign, TrendingUp, TrendingDown, PieChart, AlertTriangle, Download, FileText, Filter, ChevronDown, ChevronUp, Edit3, Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const expenseCategories = ['All', 'Venue', 'Bride', 'Groom', 'Jewellery', 'Photography', 'Decoration', 'Food', 'Transportation', 'Accommodation', 'Entertainment', 'Makeup', 'Miscellaneous'];
const paymentStatuses = ['Not Paid', 'Partially Paid', 'Fully Paid'];
const categoryColors = { Venue: '#8B1A2B', Bride: '#E91E63', Groom: '#2196F3', Jewellery: '#FF9800', Photography: '#4CAF50', Decoration: '#9C27B0', Food: '#FF5722', Transportation: '#00BCD4', Accommodation: '#607D8B', Entertainment: '#F44336', Makeup: '#E91E63', Miscellaneous: '#795548' };

const defaultItems = [
  { id: 1, name: 'Venue Booking', estimated: 300000, actual: 280000, paid: true, category: 'Venue', paymentStatus: 'Fully Paid', paidAmount: 280000, notes: '', dueDate: '', vendor: '' },
  { id: 2, name: 'Catering (500 guests)', estimated: 400000, actual: 0, paid: false, category: 'Food', paymentStatus: 'Not Paid', paidAmount: 0, notes: '', dueDate: '', vendor: '' },
  { id: 3, name: 'Decoration', estimated: 150000, actual: 0, paid: false, category: 'Decoration', paymentStatus: 'Not Paid', paidAmount: 0, notes: '', dueDate: '', vendor: '' },
  { id: 4, name: 'Photography & Video', estimated: 100000, actual: 0, paid: false, category: 'Photography', paymentStatus: 'Not Paid', paidAmount: 0, notes: '', dueDate: '', vendor: '' },
  { id: 5, name: 'Bridal Outfit', estimated: 80000, actual: 75000, paid: true, category: 'Bride', paymentStatus: 'Fully Paid', paidAmount: 75000, notes: '', dueDate: '', vendor: '' },
  { id: 6, name: 'Groom Outfit', estimated: 40000, actual: 0, paid: false, category: 'Groom', paymentStatus: 'Not Paid', paidAmount: 0, notes: '', dueDate: '', vendor: '' },
  { id: 7, name: 'Jewellery', estimated: 200000, actual: 0, paid: false, category: 'Jewellery', paymentStatus: 'Not Paid', paidAmount: 0, notes: '', dueDate: '', vendor: '' },
  { id: 8, name: 'Music & DJ', estimated: 50000, actual: 0, paid: false, category: 'Entertainment', paymentStatus: 'Not Paid', paidAmount: 0, notes: '', dueDate: '', vendor: '' },
];

export default function BudgetTracker() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('vivaha_budget');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map(i => ({ category: 'Miscellaneous', paymentStatus: i.paid ? 'Fully Paid' : 'Not Paid', paidAmount: i.paid ? (i.actual || i.estimated) : 0, notes: '', dueDate: '', vendor: '', ...i }));
      } catch { return defaultItems; }
    }
    return defaultItems;
  });
  const [newName, setNewName] = useState('');
  const [newEst, setNewEst] = useState('');
  const [newCat, setNewCat] = useState('Miscellaneous');
  const [newVendor, setNewVendor] = useState('');
  const [newDue, setNewDue] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const { cartItems } = useCart();

  const save = (updated) => { setItems(updated); localStorage.setItem('vivaha_budget', JSON.stringify(updated)); };

  // Auto-create expenses from cart
  useEffect(() => {
    if (!cartItems || cartItems.length === 0) return;
    const catMap = { Venue: 'Venue', Jewellery: 'Jewellery', Makeup: 'Makeup', Photography: 'Photography', Decoration: 'Decoration', Catering: 'Food', Entertainment: 'Entertainment', Vehicle: 'Transportation', Accommodation: 'Accommodation' };
    const newExpenses = [];
    cartItems.forEach(ci => {
      const mapped = catMap[ci.category] || 'Miscellaneous';
      const exists = items.some(i => i.name === ci.name && i.category === mapped);
      if (!exists && ci.price > 0) {
        newExpenses.push({ id: Date.now() + Math.random(), name: ci.name, estimated: ci.price * (ci.quantity || 1), actual: ci.price * (ci.quantity || 1), paid: false, category: mapped, paymentStatus: 'Not Paid', paidAmount: 0, notes: 'Auto-added from cart', dueDate: '', vendor: ci.category || '' });
      }
    });
    if (newExpenses.length > 0) save([...items, ...newExpenses]);
  }, [cartItems]);

  const addItem = () => {
    if (!newName.trim() || !newEst) return;
    save([...items, { id: Date.now(), name: newName.trim(), estimated: +newEst, actual: 0, paid: false, category: newCat, paymentStatus: 'Not Paid', paidAmount: 0, notes: newNotes, dueDate: newDue, vendor: newVendor }]);
    setNewName(''); setNewEst(''); setNewCat('Miscellaneous'); setNewVendor(''); setNewDue(''); setNewNotes(''); setShowAddForm(false);
  };

  const updateField = (id, field, val) => save(items.map(i => {
    if (i.id !== id) return i;
    const updated = { ...i, [field]: val };
    if (field === 'paymentStatus') {
      if (val === 'Fully Paid') { updated.paid = true; updated.paidAmount = updated.actual || updated.estimated; }
      else if (val === 'Not Paid') { updated.paid = false; updated.paidAmount = 0; }
    }
    if (field === 'actual' || field === 'paidAmount') updated[field] = +val;
    return updated;
  }));
  const removeItem = (id) => save(items.filter(i => i.id !== id));

  const totalEst = items.reduce((s, i) => s + i.estimated, 0);
  const totalActual = items.reduce((s, i) => s + (i.actual || 0), 0);
  const totalPaid = items.reduce((s, i) => s + (i.paidAmount || (i.paid ? (i.actual || i.estimated) : 0)), 0);
  const totalRemaining = totalEst - totalPaid;
  const diff = totalEst - totalActual;

  // Category analytics
  const catBreakdown = useMemo(() => {
    const map = {};
    items.forEach(i => {
      if (!map[i.category]) map[i.category] = { estimated: 0, actual: 0, paid: 0, count: 0 };
      map[i.category].estimated += i.estimated;
      map[i.category].actual += i.actual || 0;
      map[i.category].paid += i.paidAmount || (i.paid ? (i.actual || i.estimated) : 0);
      map[i.category].count++;
    });
    return Object.entries(map).sort((a, b) => b[1].estimated - a[1].estimated);
  }, [items]);

  // Over-budget alerts
  const overBudgetItems = items.filter(i => i.actual > 0 && i.actual > i.estimated);

  // Filter
  let filtered = items;
  if (filterCat !== 'All') filtered = filtered.filter(i => i.category === filterCat);
  if (filterStatus !== 'All') filtered = filtered.filter(i => i.paymentStatus === filterStatus);

  // Export
  const exportCSV = () => {
    const rows = [['Expense', 'Category', 'Estimated', 'Actual', 'Paid Amount', 'Status', 'Vendor', 'Due Date', 'Notes']];
    items.forEach(i => rows.push([i.name, i.category, i.estimated, i.actual, i.paidAmount || 0, i.paymentStatus, i.vendor || '', i.dueDate || '', i.notes || '']));
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'vivaha_budget.csv'; a.click();
  };

  const printSummary = () => window.print();

  const st = { card: { background: 'var(--surface)', borderRadius: 'var(--radius)', padding: '24px', border: '1px solid var(--border)' } };
  const ss = { padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', cursor: 'pointer' };
  const statusColor = (s) => s === 'Fully Paid' ? '#059669' : s === 'Partially Paid' ? '#f59e0b' : '#ef4444';

  return (
    <div className="page-container">
      <div style={{ textAlign: 'center', padding: '48px 24px 32px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem' }}>🧾 Budget Tracker</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '12px auto' }}>Track estimated vs actual costs. Stay on top of your wedding budget.</p>
      </div>

      <div className="container" style={{ maxWidth: '1000px', padding: '0 24px 60px' }}>
        {/* Summary cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', marginBottom: '24px' }}>
          {[
            { label: 'Estimated', value: totalEst, icon: <PieChart size={18} />, color: 'var(--primary)' },
            { label: 'Actual Spent', value: totalActual, icon: <DollarSign size={18} />, color: 'var(--accent)' },
            { label: 'Already Paid', value: totalPaid, icon: <TrendingUp size={18} />, color: 'var(--success, #059669)' },
            { label: 'Remaining', value: totalRemaining, icon: <TrendingDown size={18} />, color: '#f59e0b' },
            { label: diff >= 0 ? 'Under Budget' : 'Over Budget', value: Math.abs(diff), icon: <AlertTriangle size={18} />, color: diff >= 0 ? 'var(--success, #059669)' : 'var(--error, #ef4444)' },
          ].map((c, i) => (
            <div key={i} style={{ ...st.card, padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: c.color, marginBottom: '6px' }}>{c.icon}<span style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>{c.label}</span></div>
              <p style={{ fontSize: '1.3rem', fontWeight: 800 }}>₹{c.value.toLocaleString()}</p>
            </div>
          ))}
        </div>

        {/* Over-budget alerts */}
        {overBudgetItems.length > 0 && (
          <div style={{ ...st.card, padding: '14px 20px', marginBottom: '16px', borderColor: 'var(--error, #ef4444)', background: 'rgba(239,68,68,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--error, #ef4444)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '4px' }}><AlertTriangle size={16} /> Budget Exceeded</div>
            {overBudgetItems.map(i => (
              <div key={i.id} style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                ⚠ <strong>{i.name}</strong> ({i.category}): ₹{(i.actual - i.estimated).toLocaleString()} over budget
              </div>
            ))}
          </div>
        )}

        {/* Action bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Plus size={16} /> Add Expense</button>
            <button onClick={() => setShowAnalytics(!showAnalytics)} style={{ ...ss, display: 'flex', alignItems: 'center', gap: '4px', background: showAnalytics ? 'var(--primary)' : 'var(--surface)', color: showAnalytics ? 'white' : 'var(--text)' }}><PieChart size={14} /> Analytics</button>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <select value={filterCat} onChange={e => setFilterCat(e.target.value)} style={{ ...ss, borderColor: filterCat !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
              {expenseCategories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
            </select>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ ...ss, borderColor: filterStatus !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
              <option value="All">All Status</option>
              {paymentStatuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button onClick={exportCSV} style={{ ...ss, display: 'flex', alignItems: 'center', gap: '4px' }}><Download size={14} /> Export CSV</button>
            <button onClick={printSummary} style={{ ...ss, display: 'flex', alignItems: 'center', gap: '4px' }}><FileText size={14} /> Print</button>
          </div>
        </div>

        {/* Analytics panel */}
        {showAnalytics && (
          <div style={{ ...st.card, marginBottom: '24px' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginBottom: '16px' }}>📊 Category Breakdown</h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              {catBreakdown.map(([cat, data]) => {
                const pct = totalEst > 0 ? Math.round((data.estimated / totalEst) * 100) : 0;
                const spentPct = data.estimated > 0 ? Math.min(100, Math.round((data.actual / data.estimated) * 100)) : 0;
                const isOver = data.actual > data.estimated;
                return (
                  <div key={cat} style={{ padding: '10px 14px', borderRadius: '8px', background: 'var(--bg-alt)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: categoryColors[cat] || '#666', display: 'inline-block' }}></span>{cat} ({data.count})
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{pct}% of total</span>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <span>Est: ₹{data.estimated.toLocaleString()}</span>
                      <span style={{ color: isOver ? 'var(--error, #ef4444)' : 'var(--text)' }}>Spent: ₹{data.actual.toLocaleString()}</span>
                      <span style={{ color: '#059669' }}>Paid: ₹{data.paid.toLocaleString()}</span>
                    </div>
                    <div style={{ height: '6px', background: 'var(--border)', borderRadius: '3px', marginTop: '6px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${spentPct}%`, background: isOver ? 'var(--error, #ef4444)' : categoryColors[cat] || 'var(--primary)', borderRadius: '3px', transition: 'width 0.5s' }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Add new item */}
        {showAddForm && (
          <div style={{ ...st.card, marginBottom: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              <div><label style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Expense Name *</label><input value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. Flowers" style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', marginTop: '4px' }} /></div>
              <div><label style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Estimated ₹ *</label><input type="number" value={newEst} onChange={e => setNewEst(e.target.value)} placeholder="50000" style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', marginTop: '4px' }} /></div>
              <div><label style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Category</label><select value={newCat} onChange={e => setNewCat(e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', marginTop: '4px' }}>{expenseCategories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}</select></div>
              <div><label style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Vendor</label><input value={newVendor} onChange={e => setNewVendor(e.target.value)} placeholder="Vendor name" style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', marginTop: '4px' }} /></div>
              <div><label style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Due Date</label><input type="date" value={newDue} onChange={e => setNewDue(e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', marginTop: '4px' }} /></div>
              <div><label style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Notes</label><input value={newNotes} onChange={e => setNewNotes(e.target.value)} placeholder="Optional notes" style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', marginTop: '4px' }} /></div>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
              <button className="btn btn-primary" onClick={addItem}><Plus size={16} /> Add Expense</button>
              <button className="btn" style={{ border: '1px solid var(--border)' }} onClick={() => setShowAddForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Expense table */}
        <div style={{ ...st.card, padding: 0, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
            <thead>
              <tr style={{ background: 'var(--bg-alt)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>
                <th style={{ padding: '12px 14px', textAlign: 'left' }}>Expense</th>
                <th style={{ padding: '12px 14px', textAlign: 'left' }}>Category</th>
                <th style={{ padding: '12px 14px', textAlign: 'right' }}>Estimated</th>
                <th style={{ padding: '12px 14px', textAlign: 'right' }}>Actual</th>
                <th style={{ padding: '12px 14px', textAlign: 'right' }}>Paid</th>
                <th style={{ padding: '12px 14px', textAlign: 'center' }}>Status</th>
                <th style={{ padding: '12px 14px', textAlign: 'left' }}>Vendor</th>
                <th style={{ padding: '12px 14px' }}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => {
                const isOver = item.actual > 0 && item.actual > item.estimated;
                return (
                  <tr key={item.id} style={{ borderTop: '1px solid var(--border)', background: isOver ? 'rgba(239,68,68,0.03)' : 'transparent' }}>
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                      {item.notes && <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>{item.notes}</div>}
                      {item.dueDate && <div style={{ fontSize: '0.68rem', color: new Date(item.dueDate) < new Date() ? 'var(--error, #ef4444)' : 'var(--text-muted)', marginTop: '2px' }}>Due: {new Date(item.dueDate).toLocaleDateString('en-IN')}</div>}
                    </td>
                    <td style={{ padding: '12px 14px' }}><span style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: '10px', background: (categoryColors[item.category] || '#666') + '18', color: categoryColors[item.category] || '#666', fontWeight: 700 }}>{item.category}</span></td>
                    <td style={{ padding: '12px 14px', textAlign: 'right', color: 'var(--text-muted)', fontSize: '0.9rem' }}>₹{item.estimated.toLocaleString()}</td>
                    <td style={{ padding: '12px 14px', textAlign: 'right' }}>
                      <input type="number" value={item.actual || ''} onChange={e => updateField(item.id, 'actual', e.target.value)} placeholder="0" style={{ width: '90px', padding: '6px 8px', borderRadius: '6px', border: `1px solid ${isOver ? 'var(--error, #ef4444)' : 'var(--border)'}`, background: 'var(--bg)', color: isOver ? 'var(--error, #ef4444)' : 'var(--text)', textAlign: 'right', fontSize: '0.85rem' }} />
                    </td>
                    <td style={{ padding: '12px 14px', textAlign: 'right' }}>
                      <input type="number" value={item.paidAmount || ''} onChange={e => updateField(item.id, 'paidAmount', e.target.value)} placeholder="0" style={{ width: '90px', padding: '6px 8px', borderRadius: '6px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', textAlign: 'right', fontSize: '0.85rem' }} />
                    </td>
                    <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                      <select value={item.paymentStatus || 'Not Paid'} onChange={e => updateField(item.id, 'paymentStatus', e.target.value)}
                        style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, border: 'none', background: statusColor(item.paymentStatus) + '18', color: statusColor(item.paymentStatus), cursor: 'pointer' }}>
                        {paymentStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td style={{ padding: '12px 14px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.vendor || '—'}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <button onClick={() => removeItem(item.id)} style={{ color: 'var(--error, #ef4444)', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={15} /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No expenses found for this filter.</div>}
        </div>

        {/* Total row */}
        <div style={{ ...st.card, marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{filtered.length} expenses • {items.filter(i => i.paymentStatus === 'Fully Paid').length} paid • {items.filter(i => i.paymentStatus === 'Partially Paid').length} partial</span>
          <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', fontWeight: 700 }}>
            <span>Est: ₹{totalEst.toLocaleString()}</span>
            <span style={{ color: diff >= 0 ? '#059669' : 'var(--error, #ef4444)' }}>{diff >= 0 ? 'Saving' : 'Over'}: ₹{Math.abs(diff).toLocaleString()}</span>
            <span style={{ color: '#f59e0b' }}>Remaining: ₹{Math.max(0, totalRemaining).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
