import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Sun, Moon, Menu, X, LogOut, ChevronDown } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useState, useRef, useEffect } from 'react';

const moreLinks = [
  { path: '/rentals', label: 'Clothing Rentals', emoji: '👔' },
  { path: '/catering', label: 'Catering', emoji: '🍽️' },
  { path: '/decorators', label: 'Decorators', emoji: '🎊' },
  { path: '/entertainment', label: 'Music & Entertainment', emoji: '🎵' },
  { path: '/photography', label: 'Photography', emoji: '📸' },
  { path: '/accommodation', label: 'Guest Accommodation', emoji: '🏨' },
  { path: '/vehicles', label: 'Vehicle Rentals', emoji: '🚗' },
  { path: '/gifts', label: 'Return Gifts', emoji: '🎁' },
  { path: '/premwedding', label: 'Pre-Marriage Packages', emoji: '📦' },
  { path: '/budget', label: 'Budget Tracker', emoji: '🧾' },
  { path: '/calendar', label: 'Wedding Calendar', emoji: '🗓️' },
];

export default function Navbar() {
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { path: '/men', label: 'Groom' },
    { path: '/women', label: 'Bride' },
    { path: '/jewellery', label: 'Jewellery' },
    { path: '/venues', label: 'Venues' },
    { path: '/makeup', label: 'Makeup' },
    { path: '/checklist', label: 'Planner' },
  ];

  // Close "More" dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => { if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/landing');
  };

  const isMoreActive = moreLinks.some(l => location.pathname === l.path);
  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : '?';

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-logo">Viv<span>aha</span></Link>

        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {links.map(l => (
            <Link
              key={l.path}
              to={l.path}
              className={location.pathname === l.path ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          {/* More dropdown */}
          <div className="nav-more-wrap" ref={moreRef}>
            <button
              className={`nav-more-btn ${isMoreActive ? 'active' : ''}`}
              onClick={() => setMoreOpen(!moreOpen)}
            >
              More <ChevronDown size={15} style={{ transform: moreOpen ? 'rotate(180deg)' : '', transition: 'transform 0.2s' }} />
            </button>
            {moreOpen && (
              <div className="nav-more-dropdown">
                {moreLinks.map(l => (
                  <Link
                    key={l.path}
                    to={l.path}
                    className={`nav-more-item ${location.pathname === l.path ? 'active' : ''}`}
                    onClick={() => { setMoreOpen(false); setMenuOpen(false); }}
                  >
                    <span className="nav-more-emoji">{l.emoji}</span>
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="nav-actions">
          <button className="nav-icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <Link to="/wishlist" className="nav-icon-btn" aria-label="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="nav-icon-btn" aria-label="Cart">
            <ShoppingBag size={20} />
            {totalItems > 0 && <span className="nav-badge">{totalItems}</span>}
          </Link>

          {/* User avatar / dropdown */}
          <div className="nav-user-wrap">
            <button
              className="nav-user-btn"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              aria-label="User menu"
            >
              <span className="nav-user-avatar">{userInitial}</span>
            </button>
            {userMenuOpen && (
              <>
                <div className="nav-user-backdrop" onClick={() => setUserMenuOpen(false)} />
                <div className="nav-user-dropdown">
                  <div className="nav-user-info">
                    <div className="nav-user-avatar-lg">{userInitial}</div>
                    <div>
                      <p style={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{user?.name}</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user?.email}</p>
                    </div>
                  </div>
                  <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '12px 0' }} />
                  <button className="nav-user-menu-item" onClick={handleLogout}>
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              </>
            )}
          </div>

          <button className="nav-icon-btn mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div style={{
          position: 'fixed', top: 'var(--nav-height)', left: 0, right: 0, bottom: 0,
          background: 'var(--bg)', zIndex: 99, padding: '24px',
          display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto',
          animation: 'slideDown 0.3s ease'
        }}>
          {links.map(l => (
            <Link key={l.path} to={l.path} onClick={() => setMenuOpen(false)}
              style={{ fontSize: '1.1rem', fontWeight: 600, padding: '10px 0', borderBottom: '1px solid var(--border)', color: location.pathname === l.path ? 'var(--primary)' : 'var(--text)' }}
            >{l.label}</Link>
          ))}
          <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 700 }}>More Services</p>
          {moreLinks.map(l => (
            <Link key={l.path} to={l.path} onClick={() => setMenuOpen(false)}
              style={{ fontSize: '1rem', fontWeight: 500, padding: '8px 0', display: 'flex', alignItems: 'center', gap: '10px', color: location.pathname === l.path ? 'var(--primary)' : 'var(--text)' }}
            ><span>{l.emoji}</span>{l.label}</Link>
          ))}
          <button onClick={handleLogout} style={{ fontSize: '1.1rem', fontWeight: 600, padding: '10px 0', color: 'var(--error)', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            <LogOut size={20} /> Sign Out
          </button>
        </div>
      )}
    </nav>
  );
}
