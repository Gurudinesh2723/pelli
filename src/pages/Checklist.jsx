import { useState, useEffect } from 'react';
import { CheckCircle, Circle, Plus, Trash2, DollarSign } from 'lucide-react';

const defaultChecklist = [
  { id: 1, text: 'Book wedding venue', category: 'Venue', done: false },
  { id: 2, text: 'Select wedding date', category: 'Planning', done: false },
  { id: 3, text: 'Buy/rent bridal outfit', category: 'Clothing', done: false },
  { id: 4, text: 'Buy/rent groom outfit', category: 'Clothing', done: false },
  { id: 5, text: 'Book makeup artist', category: 'Services', done: false },
  { id: 6, text: 'Order wedding jewellery', category: 'Jewellery', done: false },
  { id: 7, text: 'Book photographer', category: 'Services', done: false },
  { id: 8, text: 'Finalize catering menu', category: 'Catering', done: false },
  { id: 9, text: 'Book decorators', category: 'Decor', done: false },
  { id: 10, text: 'Send invitations', category: 'Planning', done: false },
  { id: 11, text: 'Book DJ/Music', category: 'Entertainment', done: false },
  { id: 12, text: 'Arrange guest accommodation', category: 'Logistics', done: false },
  { id: 13, text: 'Book wedding transport', category: 'Logistics', done: false },
  { id: 14, text: 'Order return gifts', category: 'Gifts', done: false },
  { id: 15, text: 'Pre-wedding spa booking', category: 'Self-care', done: false },
];

const defaultBudget = [
  { id: 1, category: 'Venue', estimated: 300000, actual: 0 },
  { id: 2, category: 'Clothing', estimated: 150000, actual: 0 },
  { id: 3, category: 'Jewellery', estimated: 500000, actual: 0 },
  { id: 4, category: 'Makeup', estimated: 50000, actual: 0 },
  { id: 5, category: 'Catering', estimated: 200000, actual: 0 },
  { id: 6, category: 'Photography', estimated: 80000, actual: 0 },
  { id: 7, category: 'Decoration', estimated: 100000, actual: 0 },
  { id: 8, category: 'Entertainment', estimated: 50000, actual: 0 },
  { id: 9, category: 'Transport', estimated: 30000, actual: 0 },
  { id: 10, category: 'Gifts', estimated: 40000, actual: 0 },
];

export default function Checklist() {
  const [activeTab, setActiveTab] = useState('checklist');
  const [items, setItems] = useState(() => {
    try { const s = localStorage.getItem('vivaha_checklist'); return s ? JSON.parse(s) : defaultChecklist; }
    catch { return defaultChecklist; }
  });
  const [budget, setBudget] = useState(() => {
    try { const s = localStorage.getItem('vivaha_budget'); return s ? JSON.parse(s) : defaultBudget; }
    catch { return defaultBudget; }
  });
  const [newTask, setNewTask] = useState('');

  useEffect(() => { localStorage.setItem('vivaha_checklist', JSON.stringify(items)); }, [items]);
  useEffect(() => { localStorage.setItem('vivaha_budget', JSON.stringify(budget)); }, [budget]);

  const toggleItem = (id) => setItems(prev => prev.map(i => i.id === id ? { ...i, done: !i.done } : i));
  const deleteItem = (id) => setItems(prev => prev.filter(i => i.id !== id));
  const addItem = () => {
    if (!newTask.trim()) return;
    setItems(prev => [...prev, { id: Date.now(), text: newTask.trim(), category: 'Custom', done: false }]);
    setNewTask('');
  };
  const updateActual = (id, val) => {
    setBudget(prev => prev.map(b => b.id === id ? { ...b, actual: Number(val) || 0 } : b));
  };

  const completed = items.filter(i => i.done).length;
  const progress = items.length ? Math.round((completed / items.length) * 100) : 0;
  const totalEstimated = budget.reduce((s, b) => s + b.estimated, 0);
  const totalActual = budget.reduce((s, b) => s + b.actual, 0);

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb"><a href="/">Home</a> / <span>Wedding Planner</span></div>
          <h1>📋 Wedding Planner</h1>
          <p>Track your wedding tasks and budget in one place.</p>
        </div>
      </div>
      <div className="container" style={{ paddingBottom: '80px', maxWidth: '900px' }}>
        <div className="tabs">
          <button className={`tab ${activeTab === 'checklist' ? 'active' : ''}`} onClick={() => setActiveTab('checklist')}>✅ Checklist</button>
          <button className={`tab ${activeTab === 'budget' ? 'active' : ''}`} onClick={() => setActiveTab('budget')}>💰 Budget Tracker</button>
        </div>

        {activeTab === 'checklist' ? (
          <div>
            {/* Progress */}
            <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontWeight: 600 }}>Progress</span>
                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{completed}/{items.length} completed ({progress}%)</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
            </div>

            {/* Add Task */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Add a new task..."
                onKeyDown={e => e.key === 'Enter' && addItem()}
                style={{
                  flex: 1, padding: '12px 16px', borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)', background: 'var(--surface)',
                  color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.95rem'
                }} />
              <button className="btn btn-primary" onClick={addItem}><Plus size={18} /> Add</button>
            </div>

            {/* Tasks */}
            {items.map(item => (
              <div key={item.id} className={`checklist-item ${item.done ? 'completed' : ''}`}>
                <input type="checkbox" className="checklist-checkbox" checked={item.done} onChange={() => toggleItem(item.id)} />
                <span className="checklist-text">{item.text}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '2px 10px', background: 'var(--bg-alt)', borderRadius: '12px' }}>
                  {item.category}
                </span>
                <button onClick={() => deleteItem(item.id)} style={{ color: 'var(--text-muted)' }}>
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div>
            {/* Budget Summary */}
            <div className="grid-3" style={{ marginBottom: '32px', gap: '16px' }}>
              <div className="card" style={{ padding: '24px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Estimated Total</p>
                <p style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>
                  ₹{(totalEstimated / 100000).toFixed(1)}L
                </p>
              </div>
              <div className="card" style={{ padding: '24px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Actual Spent</p>
                <p style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: totalActual > totalEstimated ? 'var(--error)' : 'var(--success)' }}>
                  ₹{(totalActual / 100000).toFixed(1)}L
                </p>
              </div>
              <div className="card" style={{ padding: '24px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Remaining</p>
                <p style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: totalEstimated - totalActual >= 0 ? 'var(--success)' : 'var(--error)' }}>
                  ₹{((totalEstimated - totalActual) / 100000).toFixed(1)}L
                </p>
              </div>
            </div>

            {/* Budget Table */}
            <div className="card" style={{ overflow: 'auto' }}>
              <table className="budget-table">
                <thead>
                  <tr><th>Category</th><th>Estimated (₹)</th><th>Actual (₹)</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {budget.map(b => {
                    const diff = b.estimated - b.actual;
                    return (
                      <tr key={b.id}>
                        <td style={{ fontWeight: 600 }}>{b.category}</td>
                        <td>₹{b.estimated.toLocaleString()}</td>
                        <td>
                          <input type="number" value={b.actual || ''} onChange={e => updateActual(b.id, e.target.value)}
                            placeholder="Enter amount"
                            style={{
                              padding: '6px 12px', borderRadius: 'var(--radius-sm)',
                              border: '1px solid var(--border)', width: '140px',
                              background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)'
                            }} />
                        </td>
                        <td className={diff >= 0 ? 'budget-under' : 'budget-over'}>
                          {b.actual > 0 ? (diff >= 0 ? `₹${diff.toLocaleString()} under` : `₹${Math.abs(diff).toLocaleString()} over`) : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
