import { useState, useEffect, useMemo } from 'react';
import { CheckCircle, Circle, Plus, Trash2, DollarSign, Clock, AlertTriangle, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { useCart } from '../context/CartContext';

const defaultChecklist = [
  { id: 1, text: 'Book wedding venue', category: 'Venue', done: false, status: 'pending', dueDate: '' },
  { id: 2, text: 'Select wedding date', category: 'Planning', done: false, status: 'pending', dueDate: '' },
  { id: 3, text: 'Buy/rent bridal outfit', category: 'Clothing', done: false, status: 'pending', dueDate: '' },
  { id: 4, text: 'Buy/rent groom outfit', category: 'Clothing', done: false, status: 'pending', dueDate: '' },
  { id: 5, text: 'Book makeup artist', category: 'Services', done: false, status: 'pending', dueDate: '' },
  { id: 6, text: 'Order wedding jewellery', category: 'Jewellery', done: false, status: 'pending', dueDate: '' },
  { id: 7, text: 'Book photographer', category: 'Services', done: false, status: 'pending', dueDate: '' },
  { id: 8, text: 'Finalize catering menu', category: 'Catering', done: false, status: 'pending', dueDate: '' },
  { id: 9, text: 'Book decorators', category: 'Decor', done: false, status: 'pending', dueDate: '' },
  { id: 10, text: 'Send invitations', category: 'Planning', done: false, status: 'pending', dueDate: '' },
  { id: 11, text: 'Book DJ/Music', category: 'Entertainment', done: false, status: 'pending', dueDate: '' },
  { id: 12, text: 'Arrange guest accommodation', category: 'Logistics', done: false, status: 'pending', dueDate: '' },
  { id: 13, text: 'Book wedding transport', category: 'Logistics', done: false, status: 'pending', dueDate: '' },
  { id: 14, text: 'Order return gifts', category: 'Gifts', done: false, status: 'pending', dueDate: '' },
  { id: 15, text: 'Pre-wedding spa booking', category: 'Self-care', done: false, status: 'pending', dueDate: '' },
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

const defaultVendors = [
  { id: 1, type: 'Venue', name: '', status: 'pending' },
  { id: 2, type: 'Photographer', name: '', status: 'pending' },
  { id: 3, type: 'Decorator', name: '', status: 'pending' },
  { id: 4, type: 'Makeup Artist', name: '', status: 'pending' },
  { id: 5, type: 'Catering', name: '', status: 'pending' },
  { id: 6, type: 'Entertainment', name: '', status: 'pending' },
];

const vendorStatusColors = {
  pending: { bg: 'var(--bg-alt)', color: 'var(--text-muted)', label: 'Pending' },
  shortlisted: { bg: 'rgba(99,102,241,0.15)', color: '#6366f1', label: 'Shortlisted' },
  contacted: { bg: 'rgba(245,158,11,0.15)', color: '#f59e0b', label: 'Contacted' },
  booked: { bg: 'rgba(5,150,105,0.15)', color: '#059669', label: 'Booked' },
  completed: { bg: 'rgba(139,26,43,0.15)', color: 'var(--primary)', label: 'Completed' },
};

// Map cart categories to checklist tasks for smart completion
const cartToTaskMap = {
  'Venue': 'Book wedding venue',
  'Jewellery': 'Order wedding jewellery',
  'Makeup': 'Book makeup artist',
  'Men': 'Buy/rent groom outfit',
  'Women': 'Buy/rent bridal outfit',
  'Photography': 'Book photographer',
  'Catering': 'Finalize catering menu',
  'Decoration': 'Book decorators',
  'Entertainment': 'Book DJ/Music',
  'Gifts': 'Order return gifts',
};

const categoryIcons = {
  Venue: '🏛️', Planning: '📝', Clothing: '👗', Services: '💄',
  Jewellery: '💍', Catering: '🍽️', Decor: '🎨', Entertainment: '🎵',
  Logistics: '🚗', Gifts: '🎁', 'Self-care': '💆', Custom: '📌',
};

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

  // NEW states
  const [weddingDate, setWeddingDate] = useState(() => localStorage.getItem('vivaha_wedding_date') || '');
  const [vendors, setVendors] = useState(() => {
    try { const s = localStorage.getItem('vivaha_vendors'); return s ? JSON.parse(s) : defaultVendors; }
    catch { return defaultVendors; }
  });
  const [newTaskCategory, setNewTaskCategory] = useState('Custom');
  const [showVendors, setShowVendors] = useState(false);
  const [showCategoryProgress, setShowCategoryProgress] = useState(false);

  const { cart } = useCart();

  // PRESERVED: localStorage persistence
  useEffect(() => { localStorage.setItem('vivaha_checklist', JSON.stringify(items)); }, [items]);
  useEffect(() => { localStorage.setItem('vivaha_budget', JSON.stringify(budget)); }, [budget]);
  useEffect(() => { localStorage.setItem('vivaha_vendors', JSON.stringify(vendors)); }, [vendors]);
  useEffect(() => { if (weddingDate) localStorage.setItem('vivaha_wedding_date', weddingDate); }, [weddingDate]);

  // Smart Task Completion: listen to cart for auto-marking tasks
  useEffect(() => {
    if (!cart || cart.length === 0) return;
    const cartCategories = new Set(cart.map(c => c.category));
    setItems(prev => prev.map(item => {
      if (item.done) return item;
      for (const [cartCat, taskText] of Object.entries(cartToTaskMap)) {
        if (cartCategories.has(cartCat) && item.text === taskText) {
          return { ...item, done: true, status: 'completed' };
        }
      }
      return item;
    }));
  }, [cart]);

  // PRESERVED: existing functions
  const toggleItem = (id) => setItems(prev => prev.map(i => {
    if (i.id !== id) return i;
    const newDone = !i.done;
    return { ...i, done: newDone, status: newDone ? 'completed' : 'pending' };
  }));
  const deleteItem = (id) => setItems(prev => prev.filter(i => i.id !== id));
  const addItem = () => {
    if (!newTask.trim()) return;
    setItems(prev => [...prev, { id: Date.now(), text: newTask.trim(), category: newTaskCategory, done: false, status: 'pending', dueDate: '' }]);
    setNewTask('');
  };
  const updateActual = (id, val) => {
    setBudget(prev => prev.map(b => b.id === id ? { ...b, actual: Number(val) || 0 } : b));
  };

  // NEW: task status and due date
  const setTaskStatus = (id, status) => {
    setItems(prev => prev.map(i => {
      if (i.id !== id) return i;
      const done = status === 'completed';
      return { ...i, status, done };
    }));
  };
  const setTaskDueDate = (id, date) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, dueDate: date } : i));
  };

  // Vendor tracking
  const updateVendorName = (id, name) => setVendors(prev => prev.map(v => v.id === id ? { ...v, name } : v));
  const updateVendorStatus = (id, status) => setVendors(prev => prev.map(v => v.id === id ? { ...v, status } : v));

  // PRESERVED: computed values
  const completed = items.filter(i => i.done).length;
  const progress = items.length ? Math.round((completed / items.length) * 100) : 0;
  const totalEstimated = budget.reduce((s, b) => s + b.estimated, 0);
  const totalActual = budget.reduce((s, b) => s + b.actual, 0);

  // NEW: category progress
  const categoryProgress = useMemo(() => {
    const cats = {};
    items.forEach(i => {
      if (!cats[i.category]) cats[i.category] = { total: 0, done: 0 };
      cats[i.category].total++;
      if (i.done) cats[i.category].done++;
    });
    return Object.entries(cats).map(([cat, data]) => ({
      category: cat, total: data.total, done: data.done,
      percent: data.total ? Math.round((data.done / data.total) * 100) : 0,
    }));
  }, [items]);

  // Wedding countdown
  const countdown = useMemo(() => {
    if (!weddingDate) return null;
    const wedding = new Date(weddingDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    wedding.setHours(0, 0, 0, 0);
    const diffMs = wedding - today;
    if (diffMs < 0) return { days: 0, weeks: 0, months: 0, passed: true };
    const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    return { days, weeks, months, passed: false };
  }, [weddingDate]);

  // Check if a task is overdue
  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    const due = new Date(dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return due < today;
  };

  const pendingCount = items.filter(i => !i.done).length;
  const inProgressCount = items.filter(i => i.status === 'in-progress').length;

  const statusBadge = (status) => {
    const cfg = {
      'pending': { bg: 'var(--bg-alt)', color: 'var(--text-muted)', label: 'Pending' },
      'in-progress': { bg: 'rgba(245,158,11,0.15)', color: '#f59e0b', label: 'In Progress' },
      'completed': { bg: 'rgba(5,150,105,0.15)', color: '#059669', label: 'Done' },
    };
    const c = cfg[status] || cfg.pending;
    return (
      <span style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '8px', fontWeight: 700, background: c.bg, color: c.color }}>{c.label}</span>
    );
  };

  const allCategories = ['Custom', 'Venue', 'Planning', 'Clothing', 'Services', 'Jewellery', 'Catering', 'Decor', 'Entertainment', 'Logistics', 'Gifts', 'Self-care'];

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

        {/* Wedding Countdown — NEW */}
        <div className="card" style={{ padding: '20px', marginBottom: '24px', background: 'linear-gradient(135deg, var(--surface), var(--bg-alt))' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={16} /> Wedding Date:
              </span>
              <input type="date" value={weddingDate} onChange={e => setWeddingDate(e.target.value)}
                style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
            </div>
            {countdown && (
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
                {countdown.passed ? (
                  <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.95rem' }}>🎉 Wedding day has passed!</span>
                ) : (
                  <>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>{countdown.days}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>Days</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>{countdown.weeks}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>Weeks</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>{countdown.months}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>Months</div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Quick Statistics — NEW */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '24px' }}>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text)' }}>{items.length}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Tasks</div>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--success, #059669)' }}>{completed}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Completed</div>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#f59e0b' }}>{inProgressCount}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>In Progress</div>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>{pendingCount}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Pending</div>
          </div>
        </div>

        {/* PRESERVED: Tabs */}
        <div className="tabs">
          <button className={`tab ${activeTab === 'checklist' ? 'active' : ''}`} onClick={() => setActiveTab('checklist')}>✅ Checklist</button>
          <button className={`tab ${activeTab === 'budget' ? 'active' : ''}`} onClick={() => setActiveTab('budget')}>💰 Budget Tracker</button>
        </div>

        {activeTab === 'checklist' ? (
          <div>
            {/* PRESERVED: Progress */}
            <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontWeight: 600 }}>Progress</span>
                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{completed}/{items.length} completed ({progress}%)</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
            </div>

            {/* Category Progress — NEW (collapsible) */}
            <div className="card" style={{ padding: '16px', marginBottom: '24px' }}>
              <button onClick={() => setShowCategoryProgress(!showCategoryProgress)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'transparent', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, fontFamily: 'var(--font-body)', padding: 0 }}>
                <span>📊 Category Progress</span>
                {showCategoryProgress ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {showCategoryProgress && (
                <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
                  {categoryProgress.map(cp => (
                    <div key={cp.category} style={{ padding: '10px', background: 'var(--bg-alt)', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                          {categoryIcons[cp.category] || '📌'} {cp.category}
                        </span>
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cp.percent === 100 ? '#059669' : 'var(--text-muted)' }}>{cp.percent}%</span>
                      </div>
                      <div style={{ height: '4px', background: 'var(--border)', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${cp.percent}%`, background: cp.percent === 100 ? '#059669' : 'var(--primary)', borderRadius: '2px', transition: 'width 0.3s' }} />
                      </div>
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '4px' }}>{cp.done}/{cp.total} tasks</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* PRESERVED: Add Task — Enhanced with category selector */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
              <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Add a new task..."
                onKeyDown={e => e.key === 'Enter' && addItem()}
                style={{
                  flex: 1, padding: '12px 16px', borderRadius: 'var(--radius-sm)', minWidth: '200px',
                  border: '1px solid var(--border)', background: 'var(--surface)',
                  color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.95rem'
                }} />
              <select value={newTaskCategory} onChange={e => setNewTaskCategory(e.target.value)}
                style={{ padding: '10px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.85rem' }}>
                {allCategories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <button className="btn btn-primary" onClick={addItem}><Plus size={18} /> Add</button>
            </div>

            {/* PRESERVED: Tasks — Enhanced with status, due date */}
            {items.map(item => {
              const overdue = !item.done && isOverdue(item.dueDate);
              return (
                <div key={item.id} className={`checklist-item ${item.done ? 'completed' : ''}`}
                  style={{ borderLeft: overdue ? '3px solid var(--error, #ef4444)' : undefined, background: overdue ? 'rgba(239,68,68,0.05)' : undefined }}>
                  <input type="checkbox" className="checklist-checkbox" checked={item.done} onChange={() => toggleItem(item.id)} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="checklist-text">{item.text}</span>
                      {statusBadge(item.status || 'pending')}
                      {overdue && <span style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '8px', fontWeight: 700, background: 'rgba(239,68,68,0.15)', color: '#ef4444' }}>Overdue</span>}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px', flexWrap: 'wrap' }}>
                      {/* Category badge */}
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', padding: '1px 8px', background: 'var(--bg-alt)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        {categoryIcons[item.category] || '📌'} {item.category}
                      </span>
                      {/* Status dropdown */}
                      <select value={item.status || 'pending'} onChange={e => setTaskStatus(item.id, e.target.value)}
                        onClick={e => e.stopPropagation()}
                        style={{ fontSize: '0.68rem', padding: '1px 6px', borderRadius: '6px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', cursor: 'pointer' }}>
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                      {/* Due date */}
                      <input type="date" value={item.dueDate || ''} onChange={e => setTaskDueDate(item.id, e.target.value)}
                        style={{ fontSize: '0.68rem', padding: '1px 6px', borderRadius: '6px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)' }} />
                      {item.dueDate && (
                        <span style={{ fontSize: '0.68rem', color: overdue ? '#ef4444' : 'var(--text-muted)' }}>
                          Due: {new Date(item.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        </span>
                      )}
                    </div>
                  </div>
                  <button onClick={() => deleteItem(item.id)} style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}

            {/* Vendor Tracker — NEW (collapsible) */}
            <div className="card" style={{ padding: '16px', marginTop: '24px' }}>
              <button onClick={() => setShowVendors(!showVendors)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'transparent', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '0.95rem', fontWeight: 700, fontFamily: 'var(--font-heading)', padding: 0 }}>
                <span>🤝 Vendor Tracker</span>
                {showVendors ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {showVendors && (
                <div style={{ marginTop: '16px' }}>
                  {vendors.map(v => {
                    const st = vendorStatusColors[v.status] || vendorStatusColors.pending;
                    return (
                      <div key={v.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderTop: '1px solid var(--border)', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, minWidth: '110px' }}>{v.type}</span>
                        <input value={v.name} onChange={e => updateVendorName(v.id, e.target.value)}
                          placeholder="Vendor name..."
                          style={{ flex: 1, padding: '6px 10px', borderRadius: '6px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.82rem', minWidth: '150px' }} />
                        <select value={v.status} onChange={e => updateVendorStatus(v.id, e.target.value)}
                          style={{ padding: '6px 10px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 600, border: `1px solid ${st.color}`, background: st.bg, color: st.color, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                          <option value="pending">Pending</option>
                          <option value="shortlisted">Shortlisted</option>
                          <option value="contacted">Contacted</option>
                          <option value="booked">Booked</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* PRESERVED: Budget Tab — exactly as before */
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
