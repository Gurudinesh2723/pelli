import { useState, useEffect, useMemo } from 'react';
import {
  packages as staticItems, premarriageCategories, premarriageDurations,
  premarriageBudgetRanges, premarriageTargets, premarriageGoals, premarriageQuickTabs,
} from '../data/premarriage';
import { Star, MapPin, ShoppingBag, Check, ChevronLeft, ChevronRight, Filter, X, Heart, Clock, Target } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ITEMS_PER_PAGE = 9;

const timelinePlan = [
  { label: '6 Months Before', emoji: '🗓️', categories: ['Fitness', 'Weight Management', 'Nutrition'], color: '#6366f1' },
  { label: '3 Months Before', emoji: '✨', categories: ['Skin Care', 'Hair Care', 'Dental Care'], color: '#f59e0b' },
  { label: '1 Month Before', emoji: '💆', categories: ['Spa', 'Salon', 'Beauty Treatments'], color: '#ec4899' },
  { label: '1 Week Before', emoji: '💍', categories: ['Grooming', 'Stress Management', 'Bridal/Groom Wellness'], color: '#10b981' },
];

const targetColors = { Bride: '#ec4899', Groom: '#3b82f6', Couple: '#8b5cf6' };
const targetBg = { Bride: 'rgba(236,72,153,0.12)', Groom: 'rgba(59,130,246,0.12)', Couple: 'rgba(139,92,246,0.12)' };

export default function PreMarriage() {
  // Filter states
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeQuickTab, setActiveQuickTab] = useState('All');
  const [activeTarget, setActiveTarget] = useState('All');
  const [activeCity, setActiveCity] = useState('All');
  const [activeBudget, setActiveBudget] = useState('All Budgets');
  const [activeDuration, setActiveDuration] = useState('All');
  const [activeGoal, setActiveGoal] = useState('All');
  const [sort, setSort] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Data states
  const [items, setItems] = useState(staticItems);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cart
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState(null);

  // Fetch from API
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/premarriage');
        const json = await res.json();
        if (json.success) {
          const dataKey = Object.keys(json).find(k => Array.isArray(json[k]));
          if (dataKey && json[dataKey].length) setItems(json[dataKey]);
        }
      } catch (err) {
        console.error('Failed to fetch premarriage packages:', err);
        setError('browse');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Reset page on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, activeQuickTab, activeTarget, activeCity, activeBudget, activeDuration, activeGoal, sort]);

  // Dynamic cities
  const availableCities = useMemo(() => {
    const citySet = new Set();
    items.forEach(i => { if (i.location) citySet.add(i.location); });
    return ['All', ...Array.from(citySet).sort()];
  }, [items]);

  // Filter logic
  let filtered = items;
  if (activeCategory !== 'All') filtered = filtered.filter(i => i.category === activeCategory);
  if (activeTarget !== 'All') filtered = filtered.filter(i => i.target === activeTarget);
  if (activeCity !== 'All') filtered = filtered.filter(i => i.location === activeCity || i.city === activeCity);
  if (activeGoal !== 'All') filtered = filtered.filter(i => i.goal === activeGoal);
  if (activeDuration !== 'All') filtered = filtered.filter(i => i.duration === activeDuration);
  if (activeBudget !== 'All Budgets') {
    const range = premarriageBudgetRanges.find(r => r.label === activeBudget);
    if (range) filtered = filtered.filter(i => i.price >= range.min && i.price < range.max);
  }

  // Quick tabs
  if (activeQuickTab === 'Trending') filtered = filtered.filter(i => i.badge === 'trending');
  else if (activeQuickTab === 'Premium') filtered = filtered.filter(i => i.tier === 'premium');
  else if (activeQuickTab === 'Budget') filtered = filtered.filter(i => i.tier === 'budget');
  else if (activeQuickTab === 'Most Booked') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  else if (activeQuickTab === 'Couple Packages') filtered = filtered.filter(i => i.target === 'Couple');
  else if (activeQuickTab === 'Bridal Specials') filtered = filtered.filter(i => i.target === 'Bride');

  // Sort
  if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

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

  const handleBook = (item) => {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image, category: item.category }, 1);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const handleTimelineClick = (categories) => {
    // Find matching category from premarriageCategories
    const match = premarriageCategories.find(c => c !== 'All' && categories.some(tc => tc.toLowerCase().includes(c.toLowerCase()) || c.toLowerCase().includes(tc.toLowerCase())));
    if (match) {
      setActiveCategory(match);
    } else {
      setActiveCategory('All');
    }
    setCurrentPage(1);
    // Scroll to cards
    const el = document.getElementById('packages-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeFilterCount = [activeTarget, activeCity, activeDuration, activeGoal].filter(f => f !== 'All').length + (activeBudget !== 'All Budgets' ? 1 : 0);

  const clearAllFilters = () => {
    setActiveCategory('All'); setActiveQuickTab('All'); setActiveTarget('All');
    setActiveCity('All'); setActiveBudget('All Budgets'); setActiveDuration('All');
    setActiveGoal('All'); setSort('popular');
  };

  const selectStyle = {
    padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600,
    border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
    fontFamily: 'var(--font-body)', cursor: 'pointer',
  };

  return (
    <div className="page-container">
      <div className="section-hero" style={{ textAlign: 'center', padding: '48px 24px 32px' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Home / Pre-Marriage Packages</p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginTop: '8px' }}>
          <span style={{ fontSize: '2.2rem', marginRight: '12px' }}>📦</span>Pre-Marriage Packages
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '12px auto 0' }}>
          Spa, skin care, fitness, diet plans, and salon appointments to get wedding-ready.
        </p>
      </div>

      <div className="container" style={{ padding: '0 24px 60px' }}>
        {/* ── TIMELINE PLANNER ── */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '16px', textAlign: 'center' }}>
            🗓️ Wedding Prep Timeline
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {timelinePlan.map((tp) => (
              <div key={tp.label}
                onClick={() => handleTimelineClick(tp.categories)}
                style={{
                  padding: '20px', borderRadius: '14px', cursor: 'pointer',
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 12px 28px ${tp.color}22`; e.currentTarget.style.borderColor = tp.color; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: tp.color }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span style={{ fontSize: '1.5rem' }}>{tp.emoji}</span>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem', fontFamily: 'var(--font-heading)' }}>{tp.label}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {tp.categories.map(cat => (
                    <span key={cat} style={{
                      fontSize: '0.72rem', padding: '3px 10px', borderRadius: '12px',
                      background: `${tp.color}15`, color: tp.color, fontWeight: 600, border: `1px solid ${tp.color}30`,
                    }}>{cat}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Category Tabs — PRESERVED ── */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '16px' }}>
          {premarriageCategories.map(cat => (
            <button key={cat} className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : ''}`}
              style={{ background: activeCategory === cat ? '' : 'var(--surface)', border: '1px solid var(--border)', borderRadius: '20px', padding: '6px 18px', fontSize: '0.85rem' }}
              onClick={() => setActiveCategory(cat)}>{cat}</button>
          ))}
        </div>

        {/* ── Quick Filter Tabs ── */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '20px' }}>
          {premarriageQuickTabs.map(tab => (
            <button key={tab} onClick={() => setActiveQuickTab(tab)}
              style={{
                padding: '5px 14px', borderRadius: '16px', fontSize: '0.78rem', fontWeight: 600,
                border: activeQuickTab === tab ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                background: activeQuickTab === tab ? 'var(--primary)' : 'transparent',
                color: activeQuickTab === tab ? 'white' : 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s',
              }}>
              {tab}
            </button>
          ))}
        </div>

        {/* ── Primary Filter Row ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Target */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Target:</label>
              <select value={activeTarget} onChange={e => setActiveTarget(e.target.value)}
                style={{ ...selectStyle, minWidth: '130px', borderColor: activeTarget !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {premarriageTargets.map(t => <option key={t} value={t}>{t === 'All' ? 'All (Bride/Groom/Couple)' : t}</option>)}
              </select>
            </div>
            {/* City */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>City:</label>
              <select value={activeCity} onChange={e => setActiveCity(e.target.value)}
                style={{ ...selectStyle, minWidth: '130px', borderColor: activeCity !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {availableCities.map(c => <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>)}
              </select>
            </div>
            {/* Filters Toggle */}
            <button onClick={() => setShowFilters(!showFilters)}
              style={{
                display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px',
                fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)',
                background: showFilters ? 'var(--primary)' : 'var(--surface)',
                color: showFilters ? 'white' : 'var(--text)', cursor: 'pointer',
              }}>
              <Filter size={14} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
          </div>
          {/* Sort */}
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ ...selectStyle }}>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        {/* ── Expandable Filters ── */}
        {showFilters && (
          <div style={{
            display: 'flex', gap: '12px', padding: '16px', background: 'var(--bg-alt)', borderRadius: '12px',
            marginBottom: '16px', flexWrap: 'wrap', alignItems: 'center', border: '1px solid var(--border)',
          }}>
            {/* Budget */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Budget:</label>
              <select value={activeBudget} onChange={e => setActiveBudget(e.target.value)}
                style={{ ...selectStyle, borderColor: activeBudget !== 'All Budgets' ? 'var(--primary)' : 'var(--border)' }}>
                {premarriageBudgetRanges.map(r => <option key={r.label} value={r.label}>{r.label}</option>)}
              </select>
            </div>
            {/* Duration */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Duration:</label>
              <select value={activeDuration} onChange={e => setActiveDuration(e.target.value)}
                style={{ ...selectStyle, borderColor: activeDuration !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {premarriageDurations.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
              </select>
            </div>
            {/* Goal */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Goal:</label>
              <select value={activeGoal} onChange={e => setActiveGoal(e.target.value)}
                style={{ ...selectStyle, borderColor: activeGoal !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {premarriageGoals.map(g => <option key={g} value={g}>{g === 'All' ? 'All Goals' : g}</option>)}
              </select>
            </div>
            {activeFilterCount > 0 && (
              <button onClick={clearAllFilters}
                style={{
                  display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 12px', borderRadius: '8px',
                  fontSize: '0.78rem', fontWeight: 600, border: '1px solid var(--primary)',
                  background: 'transparent', color: 'var(--primary)', cursor: 'pointer',
                }}>
                <X size={13} /> Clear All
              </button>
            )}
          </div>
        )}

        {/* ── Error message ── */}
        {error && (
          <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg-alt)', borderRadius: '8px', marginBottom: '24px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            ✨ Showing our curated packages.
          </div>
        )}

        {/* ── Count + active pills ── */}
        <div id="packages-grid" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {filtered.length} packages found
            {totalPages > 1 && <span style={{ marginLeft: '8px', fontSize: '0.85rem' }}>(Page {currentPage} of {totalPages})</span>}
          </span>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {activeTarget !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeTarget}</span>}
            {activeCity !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeCity}</span>}
            {activeGoal !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeGoal}</span>}
          </div>
        </div>

        {/* ── Cards Grid ── */}
        <div className="grid-3" style={{ gap: '24px' }}>
          {paginatedItems.map(item => (
            <div key={item.id} className="card" style={{ overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              {/* Image */}
              <div style={{ background: 'linear-gradient(135deg, var(--bg-alt), var(--surface))', display: 'flex', alignItems: 'center', justifyContent: 'center', aspectRatio: '16/9', overflow: 'hidden', position: 'relative' }}>
                {item.image && (item.image.startsWith('http') || item.image.startsWith('/')) ? (
                  <img src={item.image} alt={item.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.08)'} onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                ) : (<span style={{ fontSize: '4rem' }}>{item.image}</span>)}
                {/* Badge top-left */}
                {item.badge && (
                  <span style={{
                    position: 'absolute', top: '8px', left: '8px', padding: '3px 10px', borderRadius: '6px',
                    fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase',
                    background: item.badge === 'trending' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : item.badge === 'new' ? 'var(--primary)' : 'linear-gradient(135deg, #059669, #047857)',
                    color: 'white',
                  }}>{item.badge}</span>
                )}
                {/* Verified top-right */}
                {item.verified && (
                  <span style={{
                    position: 'absolute', top: '8px', right: '8px', padding: '3px 8px', borderRadius: '6px',
                    fontSize: '0.65rem', fontWeight: 700, background: 'rgba(16,185,129,0.9)', color: 'white',
                    display: 'flex', alignItems: 'center', gap: '3px',
                  }}><Check size={10} /> Verified</span>
                )}
                {/* Target badge bottom-left */}
                {item.target && (
                  <span style={{
                    position: 'absolute', bottom: '8px', left: '8px', padding: '3px 10px', borderRadius: '6px',
                    fontSize: '0.68rem', fontWeight: 700, background: targetBg[item.target] || 'rgba(0,0,0,0.5)',
                    color: targetColors[item.target] || 'white', backdropFilter: 'blur(4px)',
                    border: `1px solid ${targetColors[item.target] || 'transparent'}30`,
                  }}>{item.target}</span>
                )}
              </div>

              <div style={{ padding: '20px' }}>
                {/* Category + Name + Rating */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--primary)', fontWeight: 700 }}>{item.category}</span>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginTop: '4px' }}>{item.name}</h3>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-alt)', padding: '4px 10px', borderRadius: '6px' }}>
                    <Star size={13} fill="var(--accent)" stroke="var(--accent)" />
                    <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{item.rating}</span>
                  </div>
                </div>

                {/* Location + Reviews */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '6px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><MapPin size={12} /> {item.location}</span>
                  <span style={{ marginLeft: 'auto' }}>({item.reviews} reviews)</span>
                </div>

                {/* Info row: duration, sessions, goal */}
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                  {item.duration && (
                    <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px', background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <Clock size={10} /> {item.duration}
                    </span>
                  )}
                  {item.sessions && (
                    <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px', background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {item.sessions} sessions
                    </span>
                  )}
                  {item.goal && (
                    <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px', background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <Target size={10} /> {item.goal}
                    </span>
                  )}
                </div>

                {/* Features Tags */}
                {item.features && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                    {item.features.map((f, i) => (
                      <span key={i} style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: '12px', background: 'var(--bg-alt)', color: 'var(--text-muted)', fontWeight: 600 }}>{f}</span>
                    ))}
                  </div>
                )}

                {/* Indicators */}
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                  {item.consultationIncluded && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.68rem', color: '#059669', fontWeight: 600 }}>
                      ✓ Consultation
                    </span>
                  )}
                  {item.homeService && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      🏠 Home Service
                    </span>
                  )}
                </div>

                {/* Price + Book Now */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Starting from</span>
                    <p style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--primary)' }}>₹{item.price.toLocaleString()}</p>
                  </div>
                  <button className="btn btn-primary btn-sm"
                    style={{ display: 'flex', alignItems: 'center', gap: '4px', minWidth: '110px', justifyContent: 'center' }}
                    onClick={() => handleBook(item)}>
                    {addedId === item.id ? (<><Check size={16} /> Added!</>) : (<><ShoppingBag size={14} /> Book Now</>)}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Empty State ── */}
        {paginatedItems.length === 0 && !loading && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>📦</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>No packages found</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Try adjusting your filters to see more options.</p>
            <button onClick={clearAllFilters} className="btn btn-primary btn-sm">Clear All Filters</button>
          </div>
        )}

        {/* ── Pagination ── */}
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
