import { Heart, Star, ShoppingBag, Eye, X, ZoomIn, ZoomOut, ChevronRight, Minus, Plus, AlertCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

function QuickViewModal({ product, onClose }) {
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  const handleWheel = (e) => {
    e.preventDefault();
    setZoom(z => Math.max(1, Math.min(4, z + (e.deltaY > 0 ? -0.2 : 0.2))));
  };

  const handleMouseDown = (e) => {
    if (zoom <= 1) return;
    setDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setDragging(false);

  const resetZoom = () => { setZoom(1); setPan({ x: 0, y: 0 }); };

  const hasSizes = product.sizes && product.sizes.length > 0 && !(product.sizes.length === 1 && (product.sizes[0] === 'Free Size' || product.sizes[0] === 'One Size'));

  const handleAddToCart = () => {
    if (hasSizes && !selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem({ ...product, selectedSize: selectedSize || (product.sizes && product.sizes[0]) || 'One Size' }, qty);
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
      onClose();
    }, 1200);
  };

  const handleSizeSelect = (s) => {
    setSelectedSize(s);
    setSizeError(false);
  };

  return createPortal(
    <div className="qv-overlay" onClick={onClose}>
      <div className="qv-modal" onClick={(e) => e.stopPropagation()}>
        <button className="qv-close" onClick={onClose}><X size={22} /></button>

        {/* Left: zoomable image */}
        <div
          className="qv-image-section"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{ cursor: zoom > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in' }}
        >
          <img
            ref={imgRef}
            src={product.image}
            alt={product.name}
            className="qv-image"
            style={{
              transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
            }}
            onClick={() => { if (zoom <= 1) setZoom(2); else resetZoom(); }}
          />
          {/* Zoom controls */}
          <div className="qv-zoom-controls">
            <button onClick={() => setZoom(z => Math.min(4, z + 0.5))} title="Zoom In"><ZoomIn size={18} /></button>
            <span className="qv-zoom-level">{Math.round(zoom * 100)}%</span>
            <button onClick={() => { setZoom(z => Math.max(1, z - 0.5)); if (zoom <= 1.5) setPan({ x: 0, y: 0 }); }} title="Zoom Out"><ZoomOut size={18} /></button>
            {zoom > 1 && <button onClick={resetZoom} title="Reset" style={{ fontSize: '0.7rem' }}>Reset</button>}
          </div>
          {product.badge && (
            <span className={`badge-tag badge-${product.badge}`} style={{ position: 'absolute', top: 16, left: 16 }}>{product.badge}</span>
          )}
        </div>

        {/* Right: product details */}
        <div className="qv-details">
          {product.brand && <span className="product-brand" style={{ fontSize: '0.85rem' }}>{product.brand}</span>}
          <h2 className="qv-title">{product.name}</h2>
          <p className="qv-category">{product.category} &bull; {product.color}</p>

          <div className="qv-price-block">
            <span className="qv-price">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="qv-original">₹{product.originalPrice.toLocaleString()}</span>
            )}
            {product.discount && (
              <span className="qv-discount">{product.discount}% off</span>
            )}
          </div>

          <div className="qv-rating">
            <div className="qv-stars">
              {[1,2,3,4,5].map(s => (
                <Star key={s} size={16} fill={s <= Math.round(product.rating) ? 'var(--accent)' : 'transparent'} stroke="var(--accent)" />
              ))}
            </div>
            <span>{product.rating} ({product.reviews} reviews)</span>
          </div>

          <p className="qv-desc">{product.description}</p>

          {/* Size selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="qv-sizes">
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                Select Size
                {hasSizes && <span style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--error)' }}>*Required</span>}
              </h4>
              <div className="qv-size-grid">
                {product.sizes.map(s => (
                  <button key={s} className={`qv-size-btn ${selectedSize === s ? 'active' : ''} ${sizeError && !selectedSize ? 'error-shake' : ''}`} onClick={() => handleSizeSelect(s)}>{s}</button>
                ))}
              </div>
              {sizeError && (
                <p className="size-error-msg">
                  <AlertCircle size={14} /> Please select a size before adding to cart
                </p>
              )}
            </div>
          )}

          {/* Quantity */}
          <div className="qv-qty">
            <h4>Quantity</h4>
            <div className="qv-qty-controls">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}><Minus size={16} /></button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => q + 1)}><Plus size={16} /></button>
            </div>
          </div>

          {/* Actions */}
          <div className="qv-actions">
            <button
              className={`btn btn-primary qv-add-btn ${addedToCart ? 'added-success' : ''}`}
              onClick={handleAddToCart}
            >
              {addedToCart ? (
                <>✓ Added to Cart!</>
              ) : (
                <><ShoppingBag size={18} /> Add to Cart — ₹{(product.price * qty).toLocaleString()}</>
              )}
            </button>
            <button
              className={`btn qv-wish-btn ${wishlisted ? 'wishlisted' : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              <Heart size={18} fill={wishlisted ? 'var(--error)' : 'none'} stroke={wishlisted ? 'var(--error)' : 'currentColor'} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ---- Size Selection Modal (inline for product card "Add to Cart") ---- */
function SizeSelectPopup({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);

  const handleConfirm = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    onAddToCart(selectedSize);
    onClose();
  };

  return createPortal(
    <div className="qv-overlay" onClick={onClose} style={{ zIndex: 10000 }}>
      <div className="size-popup-modal" onClick={e => e.stopPropagation()}>
        <button className="qv-close" onClick={onClose}><X size={18} /></button>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', flexShrink: 0,
            background: 'var(--bg-alt)'
          }}>
            {product.image && product.image.startsWith('http') ? (
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', height: '100%' }}>{product.image}</div>
            )}
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', margin: 0 }}>{product.name}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '4px 0' }}>{product.category}</p>
            <p style={{ fontWeight: 700, color: 'var(--primary)', margin: 0 }}>₹{product.price.toLocaleString()}</p>
          </div>
        </div>
        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
          Select Your Size
        </h4>
        <div className="qv-size-grid" style={{ marginBottom: '12px' }}>
          {product.sizes.map(s => (
            <button
              key={s}
              className={`qv-size-btn ${selectedSize === s ? 'active' : ''} ${sizeError ? 'error-shake' : ''}`}
              onClick={() => { setSelectedSize(s); setSizeError(false); }}
            >{s}</button>
          ))}
        </div>
        {sizeError && (
          <p className="size-error-msg" style={{ marginBottom: '12px' }}>
            <AlertCircle size={14} /> Please select a size
          </p>
        )}
        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleConfirm}>
          <ShoppingBag size={16} /> Add to Cart{selectedSize ? ` — Size ${selectedSize}` : ''}
        </button>
      </div>
    </div>,
    document.body
  );
}

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);
  const [showSizePopup, setShowSizePopup] = useState(false);

  const isImageUrl = product.image && (product.image.startsWith('/') || product.image.startsWith('http'));

  const hasSizes = product.sizes && product.sizes.length > 0 && !(product.sizes.length === 1 && (product.sizes[0] === 'Free Size' || product.sizes[0] === 'One Size'));

  const handleAddToCart = () => {
    if (hasSizes) {
      setShowSizePopup(true);
    } else {
      addItem({ ...product, selectedSize: (product.sizes && product.sizes[0]) || 'One Size' });
    }
  };

  const handleSizeAddToCart = (size) => {
    addItem({ ...product, selectedSize: size });
  };

  return (
    <>
      <div
        className={`card product-card animate-in ${hovered ? 'product-card-hovered' : ''}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="product-img-wrap">
          {isImageUrl ? (
            <div className="product-img" style={{ aspectRatio: '3/4', overflow: 'hidden', position: 'relative' }}>
              {!imgLoaded && (
                <div className="product-img-skeleton" />
              )}
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                onLoad={() => setImgLoaded(true)}
                className="product-img-real"
                style={{
                  opacity: imgLoaded ? 1 : 0,
                  transform: hovered ? 'scale(1.08)' : 'scale(1)',
                }}
              />
              {/* Quick view overlay on hover */}
              <div
                className={`product-hover-overlay ${hovered ? 'visible' : ''}`}
                onClick={(e) => { e.stopPropagation(); e.preventDefault(); setShowQuickView(true); }}
                style={{ cursor: 'pointer' }}
              >
                <span className="product-quick-view">
                  <Eye size={16} />
                  Quick View
                </span>
              </div>
            </div>
          ) : (
            <div className="product-img" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '4rem', background: 'linear-gradient(135deg, var(--bg-alt), var(--bg))',
              aspectRatio: '3/4'
            }}>
              {product.image}
            </div>
          )}
          <button
            className="wishlist-btn"
            onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
            style={{ color: wishlisted ? 'var(--error)' : 'var(--text-muted)' }}
          >
            <Heart size={18} fill={wishlisted ? 'var(--error)' : 'none'} />
          </button>
          {product.badge && (
            <span className={`badge-tag badge-${product.badge}`}>{product.badge}</span>
          )}
          {product.discount && product.discount >= 25 && (
            <span className="product-discount-tag">-{product.discount}%</span>
          )}
        </div>
        <div className="product-info">
          {product.brand && (
            <span className="product-brand">{product.brand}</span>
          )}
          <h3 className="product-name">{product.name}</h3>
          <p className="product-category-label">{product.category}</p>
          <div className="product-price-row">
            <span className="product-price">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="product-original-price">₹{product.originalPrice.toLocaleString()}</span>
            )}
            {product.discount && (
              <span className="product-discount-text">
                {product.discount}% off
              </span>
            )}
          </div>
          <div className="product-rating">
            <Star size={14} fill="var(--accent)" stroke="var(--accent)" />
            <span style={{ fontWeight: 600 }}>{product.rating}</span>
            <span style={{ color: 'var(--text-muted)' }}>({product.reviews})</span>
          </div>
          <button
            className="btn btn-primary btn-sm product-add-btn"
            onClick={handleAddToCart}
          >
            <ShoppingBag size={16} /> {hasSizes ? 'Select Size' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {showQuickView && (
        <QuickViewModal product={product} onClose={() => setShowQuickView(false)} />
      )}
      {showSizePopup && (
        <SizeSelectPopup product={product} onClose={() => setShowSizePopup(false)} onAddToCart={handleSizeAddToCart} />
      )}
    </>
  );
}
