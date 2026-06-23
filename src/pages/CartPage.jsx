import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CreditCard, CheckCircle, X, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { createPortal } from 'react-dom';

function CheckoutModal({ cart, totalPrice, tax, grandTotal, onClose, onComplete }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '', pincode: '', paymentMethod: 'cod' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.phone.trim() || form.phone.length < 10) e.phone = 'Valid phone required';
    if (!form.address.trim()) e.address = 'Address required';
    if (!form.city.trim()) e.city = 'City required';
    if (!form.pincode.trim() || form.pincode.length < 6) e.pincode = 'Valid pincode required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validate()) setStep(2);
    else if (step === 2) setStep(3);
  };

  const orderId = `VIV-${Date.now().toString(36).toUpperCase()}`;

  const handlePlaceOrder = () => {
    setStep(4);
    // Save order to backend database
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: form.email,
        name: form.name,
        orderId,
        items: cart,
        total: grandTotal,
        shipping: { name: form.name, phone: form.phone, address: form.address, city: form.city, pincode: form.pincode },
      }),
    }).catch(() => {});
    setTimeout(() => {
      onComplete();
    }, 3000);
  };

  return createPortal(
    <div className="qv-overlay" onClick={onClose}>
      <div className="checkout-modal" onClick={e => e.stopPropagation()}>
        <button className="qv-close" onClick={onClose}><X size={20} /></button>

        {/* Progress bar */}
        <div className="checkout-progress">
          {['Shipping', 'Payment', 'Review', 'Done'].map((label, i) => (
            <div key={label} className={`checkout-step ${step > i ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`}>
              <div className="checkout-step-circle">{step > i + 1 ? '✓' : i + 1}</div>
              <span>{label}</span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="checkout-body">
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '20px' }}>📦 Shipping Details</h3>
            <div className="checkout-form-grid">
              <div className="checkout-field">
                <label>Full Name *</label>
                <input type="text" placeholder="Enter your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={errors.name ? 'field-error' : ''} />
                {errors.name && <span className="field-error-text">{errors.name}</span>}
              </div>
              <div className="checkout-field">
                <label>Email *</label>
                <input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={errors.email ? 'field-error' : ''} />
                {errors.email && <span className="field-error-text">{errors.email}</span>}
              </div>
              <div className="checkout-field">
                <label>Phone *</label>
                <input type="text" placeholder="+91 9876543210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={errors.phone ? 'field-error' : ''} />
                {errors.phone && <span className="field-error-text">{errors.phone}</span>}
              </div>
              <div className="checkout-field full-width">
                <label>Address *</label>
                <input type="text" placeholder="Street address, apartment, etc." value={form.address} onChange={e => setForm({...form, address: e.target.value})} className={errors.address ? 'field-error' : ''} />
                {errors.address && <span className="field-error-text">{errors.address}</span>}
              </div>
              <div className="checkout-field">
                <label>City *</label>
                <input type="text" placeholder="City" value={form.city} onChange={e => setForm({...form, city: e.target.value})} className={errors.city ? 'field-error' : ''} />
                {errors.city && <span className="field-error-text">{errors.city}</span>}
              </div>
              <div className="checkout-field">
                <label>Pincode *</label>
                <input type="text" placeholder="600001" value={form.pincode} onChange={e => setForm({...form, pincode: e.target.value})} className={errors.pincode ? 'field-error' : ''} />
                {errors.pincode && <span className="field-error-text">{errors.pincode}</span>}
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }} onClick={handleNext}>
              Continue to Payment →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="checkout-body">
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '20px' }}>💳 Payment Method</h3>
            <div className="payment-options">
              {[
                { key: 'cod', icon: '💵', label: 'Cash on Delivery', desc: 'Pay when your order arrives' },
                { key: 'upi', icon: '📱', label: 'UPI / Google Pay', desc: 'Pay using UPI ID or QR code' },
                { key: 'card', icon: '💳', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, Rupay' },
                { key: 'netbanking', icon: '🏦', label: 'Net Banking', desc: 'All major banks supported' },
              ].map(opt => (
                <div key={opt.key} className={`payment-option ${form.paymentMethod === opt.key ? 'selected' : ''}`} onClick={() => setForm({...form, paymentMethod: opt.key})}>
                  <span style={{ fontSize: '1.5rem' }}>{opt.icon}</span>
                  <div>
                    <p style={{ fontWeight: 600, margin: 0 }}>{opt.label}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>{opt.desc}</p>
                  </div>
                  {form.paymentMethod === opt.key && <CheckCircle size={20} style={{ marginLeft: 'auto', color: 'var(--success)' }} />}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary" style={{ flex: 2, justifyContent: 'center' }} onClick={handleNext}>Review Order →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="checkout-body">
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '20px' }}>📋 Order Review</h3>
            <div className="review-items">
              {cart.map(item => (
                <div key={item.id + '_' + item.selectedSize} className="review-item">
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ width: '50px', height: '50px', borderRadius: '8px', overflow: 'hidden', background: 'var(--bg-alt)', flexShrink: 0 }}>
                      {item.image && item.image.startsWith('http') ? (
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', height: '100%' }}>{item.image}</div>
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600, margin: 0, fontSize: '0.9rem' }}>{item.name}</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                        {item.selectedSize && `Size: ${item.selectedSize} · `}Qty: {item.qty}
                      </p>
                    </div>
                    <span style={{ fontWeight: 700 }}>₹{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="review-summary">
              <div className="review-row"><span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
              <div className="review-row"><span>GST (18%)</span><span>₹{tax.toLocaleString()}</span></div>
              <div className="review-row"><span>Delivery</span><span style={{ color: 'var(--success)' }}>FREE</span></div>
              <div className="review-row total"><span>Grand Total</span><span>₹{grandTotal.toLocaleString()}</span></div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(2)}>← Back</button>
              <button className="btn btn-primary" style={{ flex: 2, justifyContent: 'center' }} onClick={handlePlaceOrder}>
                <CreditCard size={16} /> Place Order — ₹{grandTotal.toLocaleString()}
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="checkout-body" style={{ textAlign: 'center', padding: '60px 40px' }}>
            <div className="order-success-icon">✓</div>
            <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '20px', color: 'var(--success)' }}>Order Placed!</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Your order has been placed successfully.</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Order ID: <strong>{orderId}</strong>
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Redirecting to home page...</p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export default function CartPage() {
  const { cart, removeItem, updateQty, totalPrice, clearCart } = useCart();
  const tax = Math.round(totalPrice * 0.18);
  const grandTotal = totalPrice + tax;
  const [showCheckout, setShowCheckout] = useState(false);

  const handleCheckoutComplete = () => {
    clearCart();
    setShowCheckout(false);
  };

  if (cart.length === 0) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '5rem', marginBottom: '16px' }}>🛒</div>
          <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>Your Cart is Empty</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Start shopping for your wedding essentials!</p>
          <Link to="/" className="btn btn-primary"><ShoppingBag size={18} /> Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>🛒 Shopping Cart</h1>
          <p>{cart.length} item{cart.length > 1 ? 's' : ''} in your cart</p>
        </div>
      </div>
      <div className="container" style={{ paddingBottom: '80px' }}>
        <div className="cart-layout">
          <div>
            {cart.map(item => (
              <div key={item.id + '_' + (item.selectedSize || 'default')} className="cart-item">
                <div className="cart-item-img">
                  {item.image && item.image.startsWith('http') ? (
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                  ) : (
                    <span style={{ fontSize: '3rem' }}>{item.image}</span>
                  )}
                </div>
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {item.category}
                    {item.selectedSize && <> · Size: <strong>{item.selectedSize}</strong></>}
                  </p>
                  <p className="cart-item-price">₹{item.price.toLocaleString()}</p>
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => updateQty(item.id, item.selectedSize, item.qty - 1)}><Minus size={14} /></button>
                    <span style={{ fontWeight: 600, minWidth: '24px', textAlign: 'center' }}>{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id, item.selectedSize, item.qty + 1)}><Plus size={14} /></button>
                    <button onClick={() => removeItem(item.id, item.selectedSize)} style={{ marginLeft: 'auto', color: 'var(--error)', background: 'none', border: 'none', cursor: 'pointer' }}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-ghost" onClick={clearCart} style={{ color: 'var(--error)', marginTop: '12px' }}>
              <Trash2 size={16} /> Clear Cart
            </button>
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '20px' }}>Order Summary</h3>
            <div className="cart-summary-row">
              <span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span>
            </div>
            <div className="cart-summary-row">
              <span>GST (18%)</span><span>₹{tax.toLocaleString()}</span>
            </div>
            <div className="cart-summary-row">
              <span>Delivery</span><span style={{ color: 'var(--success)' }}>FREE</span>
            </div>
            <div className="cart-summary-row cart-summary-total">
              <span>Grand Total</span><span style={{ color: 'var(--primary)' }}>₹{grandTotal.toLocaleString()}</span>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }} onClick={() => setShowCheckout(true)}>
              <CreditCard size={18} /> Proceed to Checkout
            </button>
            <Link to="/" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      {showCheckout && (
        <CheckoutModal
          cart={cart}
          totalPrice={totalPrice}
          tax={tax}
          grandTotal={grandTotal}
          onClose={() => setShowCheckout(false)}
          onComplete={handleCheckoutComplete}
        />
      )}
    </div>
  );
}
