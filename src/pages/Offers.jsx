import React, { useState } from 'react';
import {
  useCart,
  AVAILABLE_COUPONS,
  FREE_DELIVERY_THRESHOLD,
} from '../context/CartContext';
import './Cart.css';

function navigateTo(path, onNavigate) {
  if (typeof onNavigate === 'function') {
    onNavigate(path);
    return;
  }
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export default function Offers({ onNavigate }) {
  const { applyCoupon, appliedCoupon, cartItems, pricing } = useCart();
  const [copiedCode, setCopiedCode] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopy = (code) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(''), 2000);
  };

  const handleApply = (code) => {
    const res = applyCoupon(code, pricing.subtotal);
    setStatusMessage(res.message);
  };

  const couponList = Object.values(AVAILABLE_COUPONS);

  return (
    <main className="tv-page tv-offers-page">
      <header className="tv-page-header">
        <div>
          <span className="tv-badge">Save More</span>
          <h1>Offers &amp; Coupons</h1>
        </div>
        <button
          type="button"
          className="tv-btn tv-btn-primary"
          onClick={() => navigateTo('/cart', onNavigate)}
        >
          Go to Cart ({cartItems.length}) →
        </button>
      </header>

      {statusMessage && (
        <div
          className={
            appliedCoupon ? 'tv-msg-success' : 'tv-msg-error'
          }
          style={{ marginBottom: '18px' }}
          role="status"
        >
          {statusMessage}
        </div>
      )}

      <section className="tv-card-grid" aria-label="Available Coupons">
        {couponList.map((coupon) => {
          const isApplied = appliedCoupon?.code === coupon.code;
          return (
            <article key={coupon.code} className="tv-summary-card">
              <span className="tv-badge">{coupon.code}</span>
              <h2 style={{ marginTop: '12px' }}>
                {coupon.type === 'percent'
                  ? `${coupon.value}% Instant Discount`
                  : `Flat ₹${coupon.value} Off`}
              </h2>
              <p className="tv-no-custom" style={{ marginBottom: '14px' }}>
                {coupon.description}
              </p>

              <div className="tv-feature-card-actions">
                <button
                  type="button"
                  className="tv-btn tv-btn-outline"
                  onClick={() => handleCopy(coupon.code)}
                >
                  {copiedCode === coupon.code ? '✓ Copied' : 'Copy Code'}
                </button>
                <button
                  type="button"
                  className="tv-btn tv-btn-primary"
                  style={{ flex: 1 }}
                  disabled={isApplied}
                  onClick={() => handleApply(coupon.code)}
                >
                  {isApplied ? 'Applied ✓' : 'Apply to Cart'}
                </button>
              </div>
            </article>
          );
        })}

        <article className="tv-summary-card">
          <span className="tv-badge">FREE DELIVERY</span>
          <h2 style={{ marginTop: '12px' }}>Zero Delivery Fee</h2>
          <p className="tv-no-custom" style={{ marginBottom: '14px' }}>
            Automatic free delivery on all orders of ₹{FREE_DELIVERY_THRESHOLD} and above — or
            choose Takeaway at checkout!
          </p>
          <button
            type="button"
            className="tv-btn tv-btn-secondary tv-btn-block"
            onClick={() => navigateTo('/menu', onNavigate)}
          >
            Browse Menu
          </button>
        </article>
      </section>
    </main>
  );
}
