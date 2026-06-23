import { Link } from 'react-router-dom';
import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowRight, TrendingUp, TrendingDown, Star, MapPin, Sparkles } from 'lucide-react';
import { goldPrices } from '../data/jewellery';
import { venues } from '../data/venues';
import { makeupArtists } from '../data/makeupArtists';

/* ===== HOOKS ===== */

// Scroll-triggered reveal
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// Animated counter
function AnimatedCounter({ end, duration = 2000, suffix = '' }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const animate = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
          setVal(Math.floor(eased * end));
          if (p < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration]);

  return <span ref={ref} className="counter-value">{val.toLocaleString()}{suffix}</span>;
}

// Canvas particle system
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    // Create particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.3 - 0.1,
        opacity: Math.random() * 0.5 + 0.1,
        hue: Math.random() > 0.5 ? 36 : 348, // gold or burgundy
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 70%, 65%, ${p.opacity})`;
        ctx.fill();

        // Connect nearby particles
        particles.forEach((p2, j) => {
          if (j <= i) return;
          const dx = p.x - p2.x, dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(212,168,83,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" />;
}

// Mouse-follow glow
function MouseGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  useEffect(() => {
    const handler = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);
  return <div className="mouse-glow" style={{ left: pos.x, top: pos.y }} />;
}

/* ===== DATA ===== */
const categories = [
  { icon: '🤵', title: 'Groom Collection', desc: 'Sherwani, Suits & more', path: '/men' },
  { icon: '👰', title: 'Bridal Collection', desc: 'Lehenga, Sarees & more', path: '/women' },
  { icon: '💍', title: 'Jewellery & Gold', desc: 'Rings, Necklaces & more', path: '/jewellery' },
  { icon: '🏛️', title: 'Venue Booking', desc: 'Halls, Resorts & more', path: '/venues' },
  { icon: '💄', title: 'Makeup Artists', desc: 'Bridal, Groom & Party', path: '/makeup' },
  { icon: '📋', title: 'Wedding Planner', desc: 'Checklist & Budget', path: '/checklist' },
];

const testimonials = [
  { name: 'Anika & Raj', initial: 'A', text: 'Vivaha made our wedding planning so seamless! Found the perfect venue and bridal lehenga all in one place.' },
  { name: 'Priya & Karthik', initial: 'P', text: 'The jewellery collection is stunning. We saved so much time by booking everything through Vivaha.' },
  { name: 'Deepa & Arjun', initial: 'D', text: 'Best wedding platform ever! The budget tracker helped us stay on track. Highly recommend!' },
];

const partners = ['Tanishq', 'Manyavar', 'Sabyasachi', 'Kalyan', 'FabIndia', 'Meena Bazaar', 'Jos Alukkas', 'ORRA'];

/* ===== REVEAL SECTION WRAPPER ===== */
function RevealSection({ children, className = 'reveal', style, as: Tag = 'div' }) {
  const ref = useReveal();
  return <Tag ref={ref} className={className} style={style}>{children}</Tag>;
}

/* ===== MAIN COMPONENT ===== */
export default function Home() {
  const [gold, setGold] = useState(goldPrices.today);
  const isUp = gold.change > 0;
  const [parallaxY, setParallaxY] = useState(0);

  // Fetch live gold rates
  useEffect(() => {
    fetch('/api/gold-rates')
      .then(r => r.json())
      .then(data => {
        if (data.success && data.today) setGold(data.today);
      })
      .catch(() => { /* use static fallback */ });
  }, []);

  useEffect(() => {
    const handleScroll = () => setParallaxY(window.scrollY * 0.3);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div>
      <MouseGlow />

      {/* ===== HERO with Particles & Parallax ===== */}
      <section className="hero-parallax animated-gradient">
        <ParticleCanvas />

        {/* Floating decorative elements */}
        <div className="float-element float-ring" style={{ width: 300, height: 300, top: '10%', right: '5%' }} />
        <div className="float-element float-ring" style={{ width: 180, height: 180, bottom: '15%', right: '15%' }} />
        <div className="float-element float-ring" style={{ width: 120, height: 120, top: '60%', left: '3%' }} />
        <div className="float-element float-diamond" style={{ top: '20%', right: '25%' }} />
        <div className="float-element float-diamond" style={{ bottom: '30%', left: '12%' }} />
        <div className="float-element float-dot" style={{ top: '35%', right: '35%' }} />
        <div className="float-element float-dot" style={{ bottom: '25%', right: '40%' }} />
        <div className="float-element float-dot" style={{ top: '70%', left: '30%' }} />

        {/* Multiple glow orbs */}
        <div style={{
          position: 'absolute', width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,26,43,0.25), transparent 70%)',
          top: '20%', right: '-5%', zIndex: 1,
          transform: `translateY(${parallaxY * -0.5}px)`
        }} />
        <div style={{
          position: 'absolute', width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212,168,83,0.15), transparent 70%)',
          bottom: '10%', left: '10%', zIndex: 1,
          transform: `translateY(${parallaxY * -0.3}px)`
        }} />

        <div className="container hero-content" style={{ transform: `translateY(${parallaxY * -0.15}px)` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Sparkles size={18} color="var(--accent)" />
            <span className="section-label" style={{ color: 'var(--accent)', marginBottom: 0 }}>Your Dream Wedding Awaits</span>
          </div>

          <h1 style={{ maxWidth: '750px', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.1, marginBottom: '24px' }}>
            Everything You Need for Your{' '}
            <span className="shimmer-text">Perfect Wedding</span>
          </h1>

          <p style={{ fontSize: '1.2rem', opacity: 0.8, maxWidth: '580px', marginBottom: '40px', lineHeight: 1.7 }}>
            From stunning bridal wear to grand venues, exquisite jewellery to expert makeup artists — plan your entire wedding journey in one place.
          </p>

          <div className="hero-actions" style={{ marginBottom: '56px' }}>
            <Link to="/women" className="btn btn-accent btn-lg" style={{ fontSize: '1.05rem' }}>
              👰 Shop for Bride <ArrowRight size={20} />
            </Link>
            <Link to="/men" className="btn btn-outline btn-lg"
              style={{ borderColor: 'rgba(255,255,255,0.25)', color: 'white', fontSize: '1.05rem' }}>
              🤵 Shop for Groom
            </Link>
          </div>

          {/* Animated Stat Counters */}
          <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap' }}>
            {[
              { end: 10000, suffix: '+', label: 'Products' },
              { end: 500, suffix: '+', label: 'Venues' },
              { end: 200, suffix: '+', label: 'Artists' },
              { end: 50000, suffix: '+', label: 'Happy Couples' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'left' }}>
                <AnimatedCounter end={s.end} suffix={s.suffix} />
                <div style={{ fontSize: '0.85rem', opacity: 0.6, marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>



      </section>

      <hr className="gradient-divider" />

      {/* ===== PARTNER MARQUEE ===== */}
      <div style={{ padding: '24px 0', overflow: 'hidden', background: 'var(--bg-alt)' }}>
        <div className="marquee-track">
          {[...partners, ...partners].map((p, i) => (
            <span key={i} style={{
              fontSize: '1rem', fontWeight: 600, color: 'var(--text-muted)',
              whiteSpace: 'nowrap', opacity: 0.5, fontFamily: 'var(--font-heading)'
            }}>{p}</span>
          ))}
        </div>
      </div>

      {/* ===== CATEGORIES with stagger reveal ===== */}
      <section className="section">
        <div className="container">
          <RevealSection className="reveal section-header">
            <span className="section-label">Browse By Category</span>
            <h2>Everything Under One Roof</h2>
            <p>From clothing to catering, we&apos;ve got every aspect of your wedding covered.</p>
          </RevealSection>
          <div className="grid-3">
            {categories.map((cat) => (
                <Link key={cat.path} to={cat.path} className="category-card">
                  <div className="category-icon" style={{ fontSize: '2.2rem', width: '72px', height: '72px' }}>{cat.icon}</div>
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                </Link>
            ))}
          </div>

        </div>
      </section>

      <hr className="gradient-divider" />

      {/* ===== GOLD PRICE with parallax ===== */}
      <section className="section" style={{ paddingTop: '40px' }}>
        <div className="container">
          <RevealSection className="reveal-scale">
            <div className="gold-widget" style={{ position: 'relative' }}>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <span className="section-label" style={{ color: 'var(--accent-light)' }}>💰 Today&apos;s Gold Rate</span>
                <div className="gold-price" style={{ marginTop: '8px' }}>₹{gold.price22k.toLocaleString()}/g</div>
                <div className={`gold-change ${isUp ? 'up' : 'down'}`} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {isUp ? '+' : ''}{gold.change} ({gold.changePercent}%)
                </div>
                <div style={{ display: 'flex', gap: '32px', marginTop: '20px', flexWrap: 'wrap' }}>
                  {[
                    { label: '24K Gold', price: gold.price24k },
                    { label: '22K Gold', price: gold.price22k },
                    { label: '18K Gold', price: gold.price18k },
                  ].map(g => (
                    <div key={g.label}>
                      <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>{g.label}</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>₹{g.price.toLocaleString()}/g</div>
                    </div>
                  ))}
                </div>
                <Link to="/jewellery" className="btn btn-accent" style={{ marginTop: '24px' }}>
                  Browse Jewellery <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ===== TOP VENUES with reveal ===== */}
      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <RevealSection className="reveal section-header">
            <span className="section-label">🏛️ Top Venues</span>
            <h2>Find Your Dream Venue</h2>
            <p>Handpicked wedding venues across India for your special day.</p>
          </RevealSection>
          <div className="grid-3">
            {venues.slice(0, 3).map((v) => (
                <Link key={v.id} to="/venues" className="card service-card">
                  <div className="service-img" style={{
                    overflow: 'hidden', background: 'linear-gradient(135deg, #1a0a10, #2d0f1a)',
                    aspectRatio: '4/3'
                  }}>
                    {v.image && v.image.startsWith('http') ? (
                      <img src={v.image} alt={v.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', height: '100%', color: 'white' }}>{v.image}</div>
                    )}
                  </div>
                  <div className="service-info">
                    <h3 className="service-name">{v.name}</h3>
                    <p className="service-location"><MapPin size={14} /> {v.location} • Up to {v.capacity} guests</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '8px' }}>
                      <Star size={14} fill="var(--accent)" stroke="var(--accent)" />
                      <span style={{ fontWeight: 600 }}>{v.rating}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>({v.reviews} reviews)</span>
                    </div>
                    <div className="service-price">Starting ₹{(v.pricePerDay / 1000).toFixed(0)}K/day</div>
                  </div>
                </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link to="/venues" className="btn btn-outline">View All Venues <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* ===== TOP MAKEUP ARTISTS ===== */}
      <section className="section">
        <div className="container">
          <RevealSection className="reveal section-header">
            <span className="section-label">💄 Expert Artists</span>
            <h2>Top Makeup Artists</h2>
            <p>Professional makeup artists to make you look flawless on your big day.</p>
          </RevealSection>
          <div className="grid-4">
            {makeupArtists.slice(0, 4).map((ma) => (
                <Link key={ma.id} to="/makeup" className="card" style={{ textAlign: 'center', padding: '24px' }}>
                  <div style={{
                    width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 16px',
                    overflow: 'hidden', transition: 'transform 0.4s ease',
                    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                  }}>
                    {ma.image && ma.image.startsWith('http') ? (
                      <img src={ma.image} alt={ma.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', height: '100%' }}>{ma.image}</div>
                    )}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontFamily: 'var(--font-heading)' }}>{ma.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{ma.specialty} Specialist</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginTop: '8px' }}>
                    <Star size={14} fill="var(--accent)" stroke="var(--accent)" />
                    <span style={{ fontWeight: 600 }}>{ma.rating}</span>
                  </div>
                  <p style={{ fontWeight: 700, color: 'var(--primary)', marginTop: '8px' }}>From ₹{ma.price.toLocaleString()}</p>
                </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link to="/makeup" className="btn btn-outline">View All Artists <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <hr className="gradient-divider" />

      {/* ===== HOW IT WORKS with parallax ===== */}
      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <RevealSection className="reveal section-header">
            <span className="section-label">How It Works</span>
            <h2>Plan Your Wedding in 3 Steps</h2>
          </RevealSection>
          <div className="grid-3">
            {[
              { icon: '🔍', title: 'Browse & Discover', desc: 'Explore thousands of products, venues, and services curated for your wedding.' },
              { icon: '📅', title: 'Book & Purchase', desc: 'Add items to cart, book venues and services with our easy scheduling system.' },
              { icon: '🎉', title: 'Celebrate!', desc: 'Sit back and enjoy your dream wedding while we handle the rest.' },
            ].map((step, i) => (
                <div key={i} className="category-card" style={{ position: 'relative', paddingTop: '40px' }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--primary), var(--primary-light))', color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: '0.95rem', boxShadow: '0 4px 12px rgba(139,26,43,0.3)',
                    margin: '0 auto 12px'
                  }}>{i + 1}</div>
                  <div style={{ fontSize: '3.5rem', marginBottom: '16px', marginTop: '12px' }}>{step.icon}</div>
                  <h3>{step.title}</h3>
                  <p style={{ marginTop: '8px' }}>{step.desc}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section">
        <div className="container">
          <RevealSection className="reveal section-header">
            <span className="section-label">💕 Love Stories</span>
            <h2>What Our Couples Say</h2>
          </RevealSection>
          <div className="grid-3">
            {testimonials.map((t, i) => (
                <div key={i} className="testimonial-card">
                  <div className="testimonial-avatar">{t.initial}</div>
                  <div className="stars" style={{ justifyContent: 'center', marginTop: '16px' }}>
                    {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="var(--accent)" stroke="var(--accent)" />)}
                  </div>
                  <p className="quote">&ldquo;{t.text}&rdquo;</p>
                  <p style={{ fontWeight: 600, fontFamily: 'var(--font-heading)' }}>{t.name}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA with animated gradient ===== */}
      <section className="animated-gradient" style={{ padding: '100px 0', color: 'white', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Floating elements in CTA */}
        <div className="float-element float-ring" style={{ width: 200, height: 200, top: '10%', left: '5%' }} />
        <div className="float-element float-ring" style={{ width: 150, height: 150, bottom: '10%', right: '8%' }} />
        <div className="float-element float-diamond" style={{ top: '30%', right: '20%' }} />
        <div className="float-element float-dot" style={{ bottom: '40%', left: '15%' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <RevealSection className="reveal">
            <h2 style={{ marginBottom: '16px', fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
              Ready to Plan Your <span className="shimmer-text">Dream Wedding</span>?
            </h2>
            <p style={{ opacity: 0.7, maxWidth: '500px', margin: '0 auto 36px', fontSize: '1.1rem' }}>
              Start exploring our curated collection and book the best services for your special day.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/women" className="btn btn-accent btn-lg">Start Shopping <ArrowRight size={20} /></Link>
              <Link to="/checklist" className="btn btn-outline btn-lg" style={{ borderColor: 'rgba(255,255,255,0.25)', color: 'white' }}>
                Plan My Wedding
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
