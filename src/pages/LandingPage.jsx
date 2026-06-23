import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, ArrowRight, Sparkles, Mail, Lock, User, Heart } from 'lucide-react';

/* ===== BOKEH PARTICLE CANVAS ===== */
function LandingParticles() {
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

    // Create varied bokeh-like particles
    const colors = [
      { h: 36, s: 80, l: 65 },   // gold
      { h: 348, s: 65, l: 55 },  // burgundy rose
      { h: 25, s: 90, l: 70 },   // warm amber
      { h: 0, s: 0, l: 100 },    // white sparkle
      { h: 330, s: 50, l: 60 },  // soft rose
      { h: 45, s: 100, l: 75 },  // bright gold
    ];

    for (let i = 0; i < 120; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const isBokeh = Math.random() > 0.4;
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: isBokeh ? Math.random() * 18 + 4 : Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.15 - 0.03,
        opacity: isBokeh ? Math.random() * 0.06 + 0.02 : Math.random() * 0.5 + 0.2,
        color,
        isBokeh,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.008 + 0.003,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.pulsePhase += p.pulseSpeed;
        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;
        if (p.y < -20) p.y = canvas.height + 20;
        if (p.y > canvas.height + 20) p.y = -20;

        const pulse = 0.7 + Math.sin(p.pulsePhase) * 0.3;
        const alpha = p.opacity * pulse;
        const { h, s, l } = p.color;

        if (p.isBokeh) {
          // Soft bokeh circle with radial gradient
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, `hsla(${h}, ${s}%, ${l}%, ${alpha * 1.5})`);
          grad.addColorStop(0.5, `hsla(${h}, ${s}%, ${l}%, ${alpha * 0.5})`);
          grad.addColorStop(1, `hsla(${h}, ${s}%, ${l}%, 0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        } else {
          // Tiny sparkle dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${h}, ${s}%, ${l}%, ${alpha})`;
          ctx.fill();
        }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }} />;
}

export default function LandingPage() {
  const { login, signup, verifyOtp, resendOtp, cancelVerification, pendingVerification } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'verify'
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [otpValue, setOtpValue] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    // Basic validation
    if (!form.email || !form.password) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    if (mode === 'signup') {
      if (!form.name) {
        setError('Please enter your name.');
        setLoading(false);
        return;
      }
      if (form.password.length < 6) {
        setError('Password must be at least 6 characters.');
        setLoading(false);
        return;
      }
      if (form.password !== form.confirmPassword) {
        setError('Passwords do not match.');
        setLoading(false);
        return;
      }
    }

    try {
      if (mode === 'login') {
        const result = login(form.email, form.password);
        if (result.success) {
          navigate('/');
        } else {
          setError(result.error);
        }
      } else {
        const result = await signup(form.name, form.email, form.password);
        if (result.success && result.needsVerification) {
          setMode('verify');
          setSuccessMsg('OTP sent to your email! Check your inbox.');
        } else if (!result.success) {
          setError(result.error);
        }
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    if (!otpValue || otpValue.length !== 6) {
      setError('Please enter the 6-digit OTP.');
      return;
    }
    setLoading(true);
    try {
      const result = await verifyOtp(otpValue);
      if (result.success) {
        navigate('/');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Verification failed. Please try again.');
    }
    setLoading(false);
  };

  const handleResendOtp = async () => {
    setError('');
    setSuccessMsg('');
    setLoading(true);
    try {
      const result = await resendOtp();
      if (result.success) {
        setOtpValue('');
        setSuccessMsg('New OTP sent to your email!');
      } else {
        setError(result.error || 'Failed to resend OTP.');
      }
    } catch (err) {
      setError('Failed to resend. Please try again.');
    }
    setLoading(false);
  };

  const handleCancelVerify = () => {
    cancelVerification();
    setMode('signup');
    setOtpValue('');
    setError('');
    setSuccessMsg('');
  };

  const switchMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
    setError('');
    setSuccessMsg('');
    setForm({ name: '', email: '', password: '', confirmPassword: '' });
  };

  const features = [
    { icon: '👗', text: '10,000+ Products' },
    { icon: '🏛️', text: '500+ Venues' },
    { icon: '💄', text: '200+ Artists' },
    { icon: '💍', text: 'Live Gold Prices' },
  ];

  return (
    <div className="landing-page">
      <LandingParticles />

      {/* Mandala decorative overlay */}
      <div className="landing-mandala landing-mandala-1" />
      <div className="landing-mandala landing-mandala-2" />

      {/* Floating decorative elements — rings and diamonds */}
      <div className="float-element float-ring" style={{ width: 320, height: 320, top: '2%', right: '4%', borderColor: 'rgba(212,168,83,0.12)' }} />
      <div className="float-element float-ring" style={{ width: 200, height: 200, bottom: '8%', left: '3%', borderColor: 'rgba(196,54,74,0.1)' }} />
      <div className="float-element float-ring" style={{ width: 140, height: 140, top: '55%', right: '2%', borderColor: 'rgba(212,168,83,0.08)' }} />
      <div className="float-element float-ring" style={{ width: 80, height: 80, top: '30%', left: '8%', borderColor: 'rgba(255,255,255,0.06)' }} />
      <div className="float-element float-diamond" style={{ top: '12%', left: '18%' }} />
      <div className="float-element float-diamond" style={{ bottom: '20%', right: '15%' }} />
      <div className="float-element float-diamond" style={{ top: '70%', left: '45%' }} />
      <div className="float-element float-dot" style={{ top: '35%', left: '6%' }} />
      <div className="float-element float-dot" style={{ bottom: '30%', right: '30%' }} />
      <div className="float-element float-dot" style={{ top: '80%', left: '20%' }} />
      <div className="float-element float-dot" style={{ top: '15%', right: '40%' }} />

      {/* Rich layered glow orbs */}
      <div className="landing-glow" style={{
        width: 700, height: 700,
        background: 'radial-gradient(circle, rgba(139,26,43,0.35) 0%, rgba(139,26,43,0.08) 40%, transparent 70%)',
        top: '-5%', right: '-12%',
      }} />
      <div className="landing-glow" style={{
        width: 550, height: 550,
        background: 'radial-gradient(circle, rgba(212,168,83,0.2) 0%, rgba(212,168,83,0.05) 40%, transparent 70%)',
        bottom: '-8%', left: '-5%',
      }} />
      <div className="landing-glow" style={{
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(196,54,74,0.15) 0%, transparent 60%)',
        top: '40%', left: '30%',
      }} />
      <div className="landing-glow" style={{
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(240,212,138,0.12) 0%, transparent 60%)',
        top: '15%', left: '50%',
      }} />

      <div className="landing-container">
        {/* Left side — branding */}
        <div className="landing-left">
          <div className="landing-brand-section">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Sparkles size={20} color="var(--accent)" />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '3px', color: 'var(--accent)' }}>
                India's #1 Wedding Platform
              </span>
            </div>

            <h1 className="landing-title">
              Welcome to <span className="shimmer-text">Vivaha</span>
            </h1>

            <p className="landing-subtitle">
              Your one-stop destination for everything wedding — from stunning bridal wear and groom collections to dream venues and expert makeup artists.
            </p>

            <div className="landing-features">
              {features.map((f, i) => (
                <div key={i} className="landing-feature-item" style={{ animationDelay: `${0.8 + i * 0.15}s` }}>
                  <span className="landing-feature-icon">{f.icon}</span>
                  <span>{f.text}</span>
                </div>
              ))}
            </div>

            <div className="landing-testimonial">
              <div style={{ display: 'flex', gap: '2px', marginBottom: '8px' }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>★</span>
                ))}
              </div>
              <p>"Vivaha made our wedding planning absolutely magical! Found everything in one place."</p>
              <span style={{ fontSize: '0.85rem', opacity: 0.6 }}>— Anika & Raj, Mumbai</span>
            </div>
          </div>
        </div>

        {/* Right side — auth form */}
        <div className="landing-right">
          <div className="auth-card">
            <div className="auth-header">
              <div className="auth-logo">
                <Heart size={24} fill="var(--primary)" color="var(--primary)" />
              </div>
              <h2 className="auth-title">
                {mode === 'verify' ? '📩 Verify Email' : mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="auth-subtitle">
                {mode === 'verify'
                  ? `We've sent a verification code to ${pendingVerification?.email || 'your email'}`
                  : mode === 'login'
                    ? 'Sign in to continue your wedding journey'
                    : 'Join Vivaha and start planning your dream wedding'
                }
              </p>
            </div>

            {mode === 'verify' ? (
              /* OTP Verification Form */
              <form className="auth-form" onSubmit={handleVerifyOtp}>
                <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '14px 24px', borderRadius: 'var(--radius)',
                    background: 'rgba(46,204,113,0.1)', border: '1px dashed rgba(46,204,113,0.4)',
                    fontSize: '0.9rem', color: '#2ecc71', fontWeight: 600,
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>📬</span>
                    Check your inbox for the 6-digit code
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '10px' }}>
                    Sent to <strong style={{ color: 'var(--text)' }}>{pendingVerification?.email}</strong>
                  </p>
                </div>

                {successMsg && <div style={{ background: 'rgba(46,204,113,0.1)', color: '#2ecc71', padding: '10px 16px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '12px', textAlign: 'center' }}>✅ {successMsg}</div>}

                <div className="form-group">
                  <label className="form-label">Enter 6-digit OTP</label>
                  <div className="form-input-wrap">
                    <Mail size={18} className="form-input-icon" />
                    <input
                      type="text" inputMode="numeric" maxLength={6}
                      value={otpValue}
                      onChange={e => { setOtpValue(e.target.value.replace(/\D/g, '')); setError(''); }}
                      placeholder="000000"
                      className="form-input"
                      style={{ letterSpacing: '8px', fontSize: '1.2rem', fontWeight: 700, textAlign: 'center' }}
                      autoFocus
                    />
                  </div>
                </div>

                {error && <div className="auth-error">{error}</div>}

                <button type="submit" className={`btn btn-accent auth-submit ${loading ? 'auth-loading' : ''}`} disabled={loading}>
                  {loading ? <span className="auth-spinner" /> : <><ArrowRight size={18} /> Verify & Create Account</>}
                </button>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '0.85rem' }}>
                  <button type="button" onClick={handleResendOtp} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600, textDecoration: 'underline' }}>
                    Resend OTP
                  </button>
                  <button type="button" onClick={handleCancelVerify} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: 500 }}>
                    ← Back to Signup
                  </button>
                </div>
              </form>
            ) : (
              /* Login / Signup Form */
              <>
                <form className="auth-form" onSubmit={handleSubmit}>
                  {mode === 'signup' && (
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <div className="form-input-wrap">
                        <User size={18} className="form-input-icon" />
                        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Enter your full name" className="form-input" autoComplete="name" />
                      </div>
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <div className="form-input-wrap">
                      <Mail size={18} className="form-input-icon" />
                      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className="form-input" autoComplete="email" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <div className="form-input-wrap">
                      <Lock size={18} className="form-input-icon" />
                      <input type={showPassword ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} placeholder={mode === 'signup' ? 'Min 6 characters' : 'Enter your password'} className="form-input" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
                      <button type="button" className="form-toggle-pw" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {mode === 'signup' && (
                    <div className="form-group">
                      <label className="form-label">Confirm Password</label>
                      <div className="form-input-wrap">
                        <Lock size={18} className="form-input-icon" />
                        <input type={showConfirm ? 'text' : 'password'} name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Re-enter your password" className="form-input" autoComplete="new-password" />
                        <button type="button" className="form-toggle-pw" onClick={() => setShowConfirm(!showConfirm)}>
                          {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>
                  )}

                  {error && <div className="auth-error">{error}</div>}

                  <button type="submit" className={`btn btn-accent auth-submit ${loading ? 'auth-loading' : ''}`} disabled={loading}>
                    {loading ? <span className="auth-spinner" /> : <>{mode === 'login' ? 'Sign In' : 'Create Account'}<ArrowRight size={18} /></>}
                  </button>
                </form>

                <div className="auth-divider"><span>or</span></div>

                <button className="btn auth-demo-btn" onClick={() => {
                  setForm({ name: '', email: 'demo@vivaha.com', password: 'demo123', confirmPassword: '' });
                  setMode('login');
                }}>
                  ✨ Try Demo Account
                </button>

                <div className="auth-switch">
                  {mode === 'login' ? (
                    <p>Don&apos;t have an account? <button onClick={switchMode} className="auth-switch-btn">Create Account</button></p>
                  ) : (
                    <p>Already have an account? <button onClick={switchMode} className="auth-switch-btn">Sign In</button></p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom brand bar */}
      <div className="landing-bottom-bar">
        <span>Trusted by</span>
        {['Tanishq', 'Manyavar', 'Sabyasachi', 'Kalyan', 'FabIndia', 'Nalli Silks'].map((b, i) => (
          <span key={i} className="landing-brand-name">{b}</span>
        ))}
      </div>
    </div>
  );
}
