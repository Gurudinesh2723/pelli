import { useState, useMemo, useEffect } from 'react';
import {
  jewelleryProducts as staticJewellery,
  jewelleryCategories as staticJewelleryCategories,
  jewelleryTypes as staticJewelleryTypes,
  jewelleryGroups as staticJewelleryGroups,
  jewelleryBrands as staticJewelleryBrands,
  jewelleryGenders as staticJewelleryGenders,
  goldPrices,
} from '../data/jewellery';
import { Star, TrendingUp, TrendingDown, ShoppingBag, Heart, Calendar, ChevronLeft, ChevronRight, Filter, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { mergeApi } from '../data/mergeApi';

// Generate past 60 days of gold price data
function seededRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function generateGoldHistory(basePrice = 9600) {
  const data = [];
  const today = new Date();
  today.setHours(0,0,0,0);
  for (let i = 59; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dayOfYear = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
    const fluctuation = Math.sin(dayOfYear * 0.3) * 120 + seededRand(dayOfYear) * 80 - 40;
    const trend = (60 - i) * 5;
    data.push({
      date: d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      fullDate: new Date(d),
      day: d.getDate(),
      month: d.getMonth(),
      monthLabel: d.toLocaleDateString('en-IN', { month: 'short' }),
      price: Math.round(basePrice + fluctuation + trend),
      isToday: i === 0,
    });
  }
  return data;
}

const ITEMS_PER_PAGE = 12;

// Type tab labels with emoji
const typeLabels = {
  'All': '✨ All', 'gold': '🥇 Gold', 'diamond': '💎 Diamond', 'kundan': '👑 Kundan',
  'polki': '🔶 Polki', 'temple': '🛕 Temple', 'pearl': '🫧 Pearl', 'imitation': '✨ Imitation', 'rental': '🔄 Rental',
};

export default function Jewellery() {
  // Filter states
  const [activeType, setActiveType] = useState('All');
  const [activeGroup, setActiveGroup] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBrand, setActiveBrand] = useState('All');
  const [activeGender, setActiveGender] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  // Gold price states
  const [chartView, setChartView] = useState('week');
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [gold, setGold] = useState(goldPrices.today);

  // Data states
  const [jewelleryProducts, setJewelleryProducts] = useState(staticJewellery);
  const [jewelleryCategories, setJewelleryCategories] = useState(staticJewelleryCategories);
  const [jewelleryTypes, setJewelleryTypes] = useState(staticJewelleryTypes);
  const [jewelleryGroups, setJewelleryGroups] = useState(staticJewelleryGroups);
  const [jewelleryBrands, setJewelleryBrands] = useState(staticJewelleryBrands);
  const [jewelleryGenders, setJewelleryGenders] = useState(staticJewelleryGenders);

  // Fetch live gold rates
  useEffect(() => {
    fetch('/api/gold-rates')
      .then(r => r.json())
      .then(data => { if (data.success && data.today) setGold(data.today); })
      .catch(() => {});
  }, []);

  // Fetch jewellery from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dataRes, catRes] = await Promise.all([
          fetch('/api/jewellery'),
          fetch('/api/jewellery/categories'),
        ]);
        const dataJson = await dataRes.json();
        const catJson = await catRes.json();
        if (dataJson.success && dataJson.jewellery?.length) setJewelleryProducts(mergeApi(dataJson.jewellery, staticJewellery));
        if (catJson.success) {
          if (catJson.categories?.length) setJewelleryCategories(catJson.categories);
          if (catJson.types?.length) setJewelleryTypes(catJson.types);
        }
      } catch (err) {
        console.error('Failed to fetch jewellery:', err);
      }
    };
    fetchData();
  }, []);

  // Reset page when filters change
  useEffect(() => { setCurrentPage(1); }, [activeType, activeGroup, activeCategory, activeBrand, activeGender, sortBy]);

  // Reset category when group changes
  useEffect(() => { setActiveCategory('All'); }, [activeGroup]);

  // Dynamic categories based on selected group
  const filteredCategories = useMemo(() => {
    if (activeGroup === 'All') return jewelleryCategories;
    const cats = new Set();
    jewelleryProducts.forEach(p => { if (p.group === activeGroup) cats.add(p.category); });
    return ['All', ...Array.from(cats).sort()];
  }, [activeGroup, jewelleryProducts, jewelleryCategories]);

  // Dynamic brands based on current filters
  const filteredBrands = useMemo(() => {
    let source = jewelleryProducts;
    if (activeType !== 'All') source = source.filter(p => p.type === activeType);
    if (activeGroup !== 'All') source = source.filter(p => p.group === activeGroup);
    const brandSet = new Set();
    source.forEach(p => { if (p.brand) brandSet.add(p.brand); });
    return ['All', ...Array.from(brandSet).sort()];
  }, [activeType, activeGroup, jewelleryProducts]);

  // Filter products
  let filtered = jewelleryProducts;
  if (activeType !== 'All') filtered = filtered.filter(p => p.type === activeType);
  if (activeGroup !== 'All') filtered = filtered.filter(p => p.group === activeGroup);
  if (activeCategory !== 'All') filtered = filtered.filter(p => p.category === activeCategory);
  if (activeBrand !== 'All') filtered = filtered.filter(p => p.brand === activeBrand);
  if (activeGender !== 'All') filtered = filtered.filter(p => p.gender === activeGender);

  // Sort
  if (sortBy === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

  // Pagination
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedItems = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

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

  // Gold chart data
  const goldHistory = useMemo(() => generateGoldHistory(gold.price24k), [gold.price24k]);
  const todayData = goldHistory[goldHistory.length - 1];
  const yesterdayData = goldHistory[goldHistory.length - 2];
  const isUp = todayData.price > yesterdayData.price;
  const change = todayData.price - yesterdayData.price;
  const changePct = ((change / yesterdayData.price) * 100).toFixed(2);

  const chartData = useMemo(() => {
    if (chartView === 'week') return goldHistory.slice(-7);
    return goldHistory;
  }, [chartView, goldHistory]);

  const minPrice = Math.min(...chartData.map(d => d.price));
  const maxPrice = Math.max(...chartData.map(d => d.price));
  const priceRange = maxPrice - minPrice || 1;
  const selectedDayData = selectedIdx !== null ? chartData[selectedIdx] : null;

  // Active filter count
  const activeFilterCount = [activeGroup, activeCategory, activeBrand, activeGender].filter(f => f !== 'All').length;

  const clearAllFilters = () => {
    setActiveType('All'); setActiveGroup('All'); setActiveCategory('All');
    setActiveBrand('All'); setActiveGender('All'); setSortBy('popular');
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb"><a href="/">Home</a> / <span>Jewellery & Gold</span></div>
          <h1>💍 Wedding Jewellery</h1>
          <p>Browse exquisite wedding jewellery — from pure gold sets to designer pieces, rental collections, and more.</p>
        </div>
      </div>
      <div className="container" style={{ paddingBottom: '80px' }}>

        {/* Gold Price Widget */}
        <div className="gold-widget" style={{ marginBottom: '32px' }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <span className="section-label" style={{ color: 'var(--accent-light)' }}>
                  💰 {selectedDayData ? `Gold Rate — ${selectedDayData.date}` : "Today's Gold Rate"}
                </span>
                <div className="gold-price" style={{ marginTop: '4px' }}>
                  ₹{selectedDayData ? selectedDayData.price.toLocaleString() : todayData.price.toLocaleString()}/g
                </div>
                <div className={`gold-change ${isUp ? 'up' : 'down'}`} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {isUp ? '+' : ''}{change} ({changePct}%)
                </div>
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '24px' }}>
                  <div><div style={{ fontSize: '0.7rem', opacity: 0.6 }}>24K</div><div style={{ fontSize: '1rem', fontWeight: 700 }}>₹{gold.price24k.toLocaleString()}/g</div></div>
                  <div><div style={{ fontSize: '0.7rem', opacity: 0.6 }}>22K</div><div style={{ fontSize: '1rem', fontWeight: 700 }}>₹{gold.price22k.toLocaleString()}/g</div></div>
                  <div><div style={{ fontSize: '0.7rem', opacity: 0.6 }}>18K</div><div style={{ fontSize: '1rem', fontWeight: 700 }}>₹{gold.price18k.toLocaleString()}/g</div></div>
                </div>
                <button className="gold-cal-btn" onClick={() => setShowCalendar(!showCalendar)}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', background: showCalendar ? 'var(--accent)' : 'rgba(212,168,83,0.2)', color: showCalendar ? '#1a0a10' : 'var(--accent)', border: '1px solid var(--accent)', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s' }}>
                  <Calendar size={16} /> {showCalendar ? 'Hide' : 'Pick Date'}
                </button>
              </div>
            </div>

            {/* Gold Chart */}
            <div style={{ marginTop: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>Price Trend</span>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {['week', 'month'].map(v => (
                    <button key={v} onClick={() => { setChartView(v); setSelectedIdx(null); }}
                      style={{ padding: '4px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600, border: 'none', background: chartView === v ? 'var(--accent)' : 'rgba(212,168,83,0.15)', color: chartView === v ? '#1a0a10' : 'var(--accent)', cursor: 'pointer' }}>
                      {v === 'week' ? '7D' : '60D'}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: chartView === 'month' ? '2px' : '8px', height: '100px' }}>
                {chartData.map((d, i) => {
                  const normalized = (d.price - minPrice) / priceRange;
                  const barHeight = 20 + normalized * 75;
                  const isSelected = selectedIdx === i;
                  return (
                    <div key={i} onClick={() => setSelectedIdx(isSelected ? null : i)}
                      style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                      <div style={{
                        width: '100%', background: d.isToday ? 'linear-gradient(180deg, var(--accent), rgba(212,168,83,0.4))'
                          : `linear-gradient(180deg, rgba(212,168,83,${0.4 + normalized * 0.5}), rgba(212,168,83,${0.15 + normalized * 0.3}))`,
                        borderRadius: '4px 4px 0 0', height: `${barHeight}%`, transition: 'height 0.4s ease',
                        boxShadow: isSelected ? '0 0 12px rgba(212,168,83,0.6)' : 'none',
                        border: isSelected ? '1px solid var(--accent)' : 'none',
                      }} />
                      <span style={{ fontSize: chartView === 'month' ? '0.55rem' : '0.65rem', opacity: isSelected ? 1 : 0.5, fontWeight: isSelected ? 700 : 400, color: isSelected ? 'var(--accent)' : 'inherit', whiteSpace: 'nowrap' }}>
                        {chartView === 'month' ? (i % 10 === 0 ? d.date : '') : d.date}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Type Tabs */}
        <div className="tabs" style={{ marginBottom: '16px' }}>
          {jewelleryTypes.map(t => (
            <button key={t} className={`tab ${activeType === t ? 'active' : ''}`}
              onClick={() => setActiveType(t)} style={{ whiteSpace: 'nowrap' }}>
              {typeLabels[t] || t}
            </button>
          ))}
        </div>

        {/* Filter Bar: Group + Brand + Gender + Sort */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {/* Group dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Collection:</label>
              <select value={activeGroup} onChange={e => setActiveGroup(e.target.value)}
                style={{ padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', cursor: 'pointer', minWidth: '160px', borderColor: activeGroup !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {jewelleryGroups.map(g => <option key={g} value={g}>{g === 'All' ? 'All Collections' : g}</option>)}
              </select>
            </div>

            {/* Category dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Category:</label>
              <select value={activeCategory} onChange={e => setActiveCategory(e.target.value)}
                style={{ padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', cursor: 'pointer', minWidth: '160px', borderColor: activeCategory !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {filteredCategories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
              </select>
            </div>

            {/* More filters toggle */}
            <button onClick={() => setShowFilters(!showFilters)}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: showFilters ? 'var(--primary)' : 'var(--surface)', color: showFilters ? 'white' : 'var(--text)', cursor: 'pointer', transition: 'all 0.2s' }}>
              <Filter size={14} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
          </div>

          {/* Sort */}
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.82rem', cursor: 'pointer' }}>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        {/* Expandable filter panel */}
        {showFilters && (
          <div style={{ display: 'flex', gap: '12px', padding: '16px', background: 'var(--bg-alt)', borderRadius: '12px', marginBottom: '16px', flexWrap: 'wrap', alignItems: 'center', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Brand:</label>
              <select value={activeBrand} onChange={e => setActiveBrand(e.target.value)}
                style={{ padding: '6px 12px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', cursor: 'pointer', minWidth: '150px', borderColor: activeBrand !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {filteredBrands.map(b => <option key={b} value={b}>{b === 'All' ? 'All Brands' : b}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>For:</label>
              <select value={activeGender} onChange={e => setActiveGender(e.target.value)}
                style={{ padding: '6px 12px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'var(--font-body)', cursor: 'pointer', minWidth: '120px', borderColor: activeGender !== 'All' ? 'var(--primary)' : 'var(--border)' }}>
                {jewelleryGenders.map(g => <option key={g} value={g}>{g === 'All' ? 'Everyone' : g}</option>)}
              </select>
            </div>
            {activeFilterCount > 0 && (
              <button onClick={clearAllFilters}
                style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, border: '1px solid var(--primary)', background: 'transparent', color: 'var(--primary)', cursor: 'pointer' }}>
                <X size={13} /> Clear All
              </button>
            )}
          </div>
        )}

        {/* Count + active filters */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '8px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {filtered.length} items found
            {totalPages > 1 && <span style={{ fontSize: '0.85rem', marginLeft: '8px' }}>(Page {currentPage} of {totalPages})</span>}
          </p>
          {/* Active filter pills */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {activeType !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{typeLabels[activeType] || activeType}</span>}
            {activeGroup !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeGroup}</span>}
            {activeCategory !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeCategory}</span>}
            {activeBrand !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeBrand}</span>}
            {activeGender !== 'All' && <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600, background: 'var(--bg-alt)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>{activeGender}</span>}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid-3">
          {paginatedItems.map(item => (
            <div key={item.id} className="card product-card animate-in">
              <div className="product-img-wrap">
                <div className="product-img" style={{ overflow: 'hidden', background: 'linear-gradient(135deg, #1a0a10, #2d0f1a)', aspectRatio: '4/3' }}>
                  {item.image && item.image.startsWith('http') ? (
                    <img src={item.image} alt={item.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', height: '100%' }}>{item.image}</div>
                  )}
                </div>
                <button className="wishlist-btn" onClick={() => toggleWishlist(item)}
                  style={{ color: isWishlisted(item.id) ? 'var(--error)' : 'var(--text-muted)' }}>
                  <Heart size={18} fill={isWishlisted(item.id) ? 'var(--error)' : 'none'} />
                </button>
                {item.badge && <span className={`badge-tag badge-${item.badge}`}>{item.badge}</span>}
                {item.forRental && <span style={{ position: 'absolute', top: '8px', left: '8px', padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700, background: 'var(--primary)', color: 'white', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Rental</span>}
              </div>
              <div className="product-info">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '8px' }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      {item.category} • {item.gender}
                    </p>
                    <h3 className="product-name">{item.name}</h3>
                  </div>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {item.brand}
                  {item.weight !== 'N/A' && <> • {item.weight} • {item.karat}</>}
                  {item.metal !== 'N/A' && item.weight === 'N/A' && <> • {item.metal}</>}
                </p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '6px' }}>
                  <span className="product-price">₹{item.price.toLocaleString()}</span>
                  <span className="product-original-price">₹{item.originalPrice.toLocaleString()}</span>
                </div>
                <div className="product-rating">
                  <Star size={14} fill="var(--accent)" stroke="var(--accent)" />
                  <span style={{ fontWeight: 600 }}>{item.rating}</span>
                  <span style={{ color: 'var(--text-muted)' }}>({item.reviews})</span>
                </div>
                <button className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: '12px', justifyContent: 'center' }}
                  onClick={() => addItem(item)}>
                  <ShoppingBag size={16} /> {item.forRental ? 'Rent Now' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {paginatedItems.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>💍</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>No items found</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Try adjusting your filters to see more jewellery.</p>
            <button onClick={clearAllFilters} className="btn btn-primary btn-sm">Clear All Filters</button>
          </div>
        )}

        {/* Pagination */}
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
                color: currentPage === page ? 'white' : 'var(--text)',
                cursor: 'pointer', boxShadow: currentPage === page ? '0 4px 12px rgba(139,26,43,0.3)' : 'none',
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
