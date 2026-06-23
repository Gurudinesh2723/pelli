import { useState, useMemo, useEffect } from 'react';
import { jewelleryProducts as staticJewellery, jewelleryCategories as staticJewelleryCategories, jewelleryTypes as staticJewelleryTypes, goldPrices } from '../data/jewellery';
import { Star, TrendingUp, TrendingDown, ShoppingBag, Heart, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

// Generate past 60 days of gold price data ending today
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

const goldHistory = generateGoldHistory();

const ITEMS_PER_PAGE = 12;

export default function Jewellery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeType, setActiveType] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [chartView, setChartView] = useState('week'); // 'week' or 'month'
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [gold, setGold] = useState(goldPrices.today);
  const [liveSource, setLiveSource] = useState(null);
  const [jewelleryProducts, setJewelleryProducts] = useState(staticJewellery);
  const [jewelleryCategories, setJewelleryCategories] = useState(staticJewelleryCategories);
  const [jewelleryTypes, setJewelleryTypes] = useState(staticJewelleryTypes);

  // Fetch live gold rates from backend (using Vite proxy)
  useEffect(() => {
    fetch('/api/gold-rates')
      .then(r => r.json())
      .then(data => {
        if (data.success && data.today) {
          setGold(data.today);
          setLiveSource(data.source || 'API');
        }
      })
      .catch(() => { /* fallback to static data */ });
  }, []);

  // Fetch jewellery data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dataRes, catRes] = await Promise.all([
          fetch('/api/jewellery'),
          fetch('/api/jewellery/categories'),
        ]);
        const dataJson = await dataRes.json();
        const catJson = await catRes.json();
        if (dataJson.success && dataJson.jewellery?.length) setJewelleryProducts(dataJson.jewellery);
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

  const goldHistory = useMemo(() => generateGoldHistory(gold.price24k), [gold.price24k]);
  const todayData = goldHistory[goldHistory.length - 1];
  const yesterdayData = goldHistory[goldHistory.length - 2];
  const isUp = todayData.price > yesterdayData.price;
  const change = todayData.price - yesterdayData.price;
  const changePct = ((change / yesterdayData.price) * 100).toFixed(2);

  // Reset page when filters change
  useEffect(() => { setCurrentPage(1); }, [activeCategory, activeType]);

  let filtered = jewelleryProducts;
  if (activeCategory !== 'All') filtered = filtered.filter(p => p.category === activeCategory);
  if (activeType !== 'All') filtered = filtered.filter(p => p.type === activeType);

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

  const chartData = useMemo(() => {
    if (chartView === 'week') return goldHistory.slice(-7);
    return goldHistory; // full 60 days
  }, [chartView]);

  const minPrice = Math.min(...chartData.map(d => d.price));
  const maxPrice = Math.max(...chartData.map(d => d.price));
  const priceRange = maxPrice - minPrice || 1;

  const selectedDayData = selectedIdx !== null ? chartData[selectedIdx] : null;

  // Calendar months covered
  const today = new Date();
  const calMonth1 = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const calMonth2 = new Date(today.getFullYear(), today.getMonth(), 1);
  const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb"><a href="/">Home</a> / <span>Jewellery & Gold</span></div>
          <h1>💍 Jewellery & Gold</h1>
          <p>Browse exquisite wedding jewellery — from pure gold sets to designer imitation pieces.</p>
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

              {/* Right: karat prices + calendar button */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '24px' }}>
                  <div><div style={{ fontSize: '0.7rem', opacity: 0.6 }}>24K</div><div style={{ fontSize: '1rem', fontWeight: 700 }}>₹{gold.price24k.toLocaleString()}/g</div></div>
                  <div><div style={{ fontSize: '0.7rem', opacity: 0.6 }}>22K</div><div style={{ fontSize: '1rem', fontWeight: 700 }}>₹{gold.price22k.toLocaleString()}/g</div></div>
                  <div><div style={{ fontSize: '0.7rem', opacity: 0.6 }}>18K</div><div style={{ fontSize: '1rem', fontWeight: 700 }}>₹{gold.price18k.toLocaleString()}/g</div></div>
                </div>
                <button
                  className="gold-cal-btn"
                  onClick={() => setShowCalendar(!showCalendar)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '8px 16px', borderRadius: '8px',
                    background: showCalendar ? 'var(--accent)' : 'rgba(212,168,83,0.2)',
                    color: showCalendar ? '#1a0a10' : 'var(--accent)',
                    border: '1px solid var(--accent)',
                    fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  <Calendar size={16} /> {showCalendar ? 'Hide' : 'Pick Date'}
                </button>
              </div>
            </div>

            {/* Calendar - past 2 months */}
            {showCalendar && (
              <div className="gold-calendar-popup" style={{
                marginTop: '16px', padding: '20px',
                background: 'linear-gradient(135deg, #2d1f0e, #1a1210)',
                border: '1px solid rgba(212,168,83,0.3)',
                borderRadius: 'var(--radius)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
              }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: '12px', fontSize: '0.95rem', color: '#F0D48A' }}>📅 Pick a date (past 60 days)</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {goldHistory.map((d, idx) => (
                    <button key={idx}
                      onClick={() => { setSelectedIdx(idx); setShowCalendar(false); setChartView('month'); }}
                      style={{
                        padding: '6px 10px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                        fontSize: '0.7rem', fontWeight: selectedIdx === idx ? 700 : 500,
                        background: selectedIdx === idx ? 'var(--accent)' : d.isToday ? 'rgba(212,168,83,0.25)' : 'rgba(212,168,83,0.08)',
                        color: selectedIdx === idx ? '#1a0a10' : '#e8d5a8',
                        transition: 'all 0.15s',
                      }}
                      title={`\u20b9${d.price}/g`}
                    >{d.date}{d.isToday ? ' •' : ''}</button>
                  ))}
                </div>
                {selectedIdx !== null && (
                  <div style={{ marginTop: '12px', padding: '10px 14px', borderRadius: '8px', background: 'rgba(212,168,83,0.12)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#F0D48A', fontWeight: 600, fontSize: '0.85rem' }}>{goldHistory[selectedIdx].date}: \u20b9{goldHistory[selectedIdx].price}/g</span>
                    <button onClick={() => setSelectedIdx(null)} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>✕ Clear</button>
                  </div>
                )}
              </div>
            )}

            {/* Chart view toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, opacity: 0.7 }}>📊 Price History:</span>
              <div className="chart-toggle">
                <button className={chartView === 'week' ? 'active' : ''} onClick={() => { setChartView('week'); setSelectedIdx(null); }}>7 Days</button>
                <button className={chartView === 'month' ? 'active' : ''} onClick={() => { setChartView('month'); setSelectedIdx(null); }}>2 Months</button>
              </div>
            </div>

            {/* Clicked bar info */}
            {selectedDayData && (
              <div style={{
                marginTop: '12px', padding: '10px 16px', borderRadius: '8px',
                background: 'rgba(212,168,83,0.12)', border: '1px solid rgba(212,168,83,0.25)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-light)' }}>
                  📌 {selectedDayData.date}
                </span>
                <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent)' }}>
                  ₹{selectedDayData.price}/g (22K)
                </span>
              </div>
            )}

            {/* Chart */}
            <div className="gold-chart" style={{ height: chartView === 'month' ? '140px' : '120px' }}>
              {chartData.map((d, i) => {
                // Ensure bars are always visible: min 20%, max 100%
                const normalized = (d.price - minPrice) / priceRange;
                const barHeight = 20 + normalized * 80;
                const isSelected = selectedIdx === i;
                return (
                  <div
                    key={i}
                    className="gold-chart-bar"
                    onClick={() => setSelectedIdx(i)}
                    style={{ cursor: 'pointer' }}
                    title={`${d.date}: ₹${d.price}/g`}
                  >
                    <div className="gold-chart-tooltip">₹{d.price}/g</div>
                    <div style={{
                      width: '100%',
                      background: isSelected
                        ? 'linear-gradient(180deg, #F0D48A, #D4A853)'
                        : `linear-gradient(180deg, rgba(212,168,83,${0.4 + normalized * 0.5}), rgba(212,168,83,${0.15 + normalized * 0.3}))`,
                      borderRadius: '4px 4px 0 0',
                      height: `${barHeight}%`,
                      transition: 'height 0.4s ease, background 0.2s',
                      boxShadow: isSelected ? '0 0 12px rgba(212,168,83,0.6)' : 'none',
                      border: isSelected ? '1px solid var(--accent)' : 'none',
                    }} />
                    <span style={{
                      fontSize: chartView === 'month' ? '0.55rem' : '0.65rem',
                      opacity: isSelected ? 1 : 0.5,
                      fontWeight: isSelected ? 700 : 400,
                      color: isSelected ? 'var(--accent)' : 'inherit',
                      whiteSpace: 'nowrap',
                    }}>
                      {chartView === 'month' ? (i % 10 === 0 ? d.date : '') : d.date}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Type Tabs */}
        <div className="tabs">
          {jewelleryTypes.map(t => (
            <button key={t} className={`tab ${activeType === t ? 'active' : ''}`} onClick={() => setActiveType(t)}>
              {t === 'All' ? 'All' : t === 'gold' ? '🥇 Gold' : t === 'imitation' ? '✨ Imitation' : '🔄 Rental'}
            </button>
          ))}
        </div>

        {/* Filters row: Category dropdown + Sort */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Category:</label>
            <select
              value={activeCategory}
              onChange={e => setActiveCategory(e.target.value)}
              style={{
                padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600,
                border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
                fontFamily: 'var(--font-body)', cursor: 'pointer', minWidth: '180px',
                borderColor: activeCategory !== 'All' ? 'var(--primary)' : 'var(--border)',
              }}
            >
              {jewelleryCategories.map(cat => (
                <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
              ))}
            </select>
            {activeCategory !== 'All' && (
              <button onClick={() => setActiveCategory('All')} style={{
                padding: '5px 12px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 600,
                border: '1px solid var(--primary)', background: 'transparent', color: 'var(--primary)',
                cursor: 'pointer', transition: 'all 0.2s ease',
              }}>✕ Clear</button>
            )}
          </div>
        </div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.9rem' }}>
          {filtered.length} items found
          {totalPages > 1 && <span style={{ fontSize: '0.85rem', marginLeft: '8px' }}>(Page {currentPage} of {totalPages})</span>}
        </p>


        <div className="grid-3">
          {paginatedItems.map(item => (
            <div key={item.id} className="card product-card animate-in">
              <div className="product-img-wrap">
                <div className="product-img" style={{
                  overflow: 'hidden', background: 'linear-gradient(135deg, #1a0a10, #2d0f1a)',
                  aspectRatio: '4/3'
                }}>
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
              </div>
              <div className="product-info">
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>{item.category} • {item.type}</p>
                <h3 className="product-name">{item.name}</h3>
                {item.weight !== 'N/A' && <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.weight} • {item.karat}</p>}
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
                  <ShoppingBag size={16} /> {item.type === 'rental' ? 'Rent Now' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>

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
