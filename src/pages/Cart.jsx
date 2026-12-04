import React, { useState } from 'react';
import {
  useCart,
  formatCustomizationLabels,
  FREE_DELIVERY_THRESHOLD,
} from '../context/CartContext';
import './Cart.css';

const FALLBACK_FOOD_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" rx="16" fill="#fff3e0"/><text x="80" y="92" font-size="52" text-anchor="middle">🍽️</text></svg>'
  );

function navigateTo(path, onNavigate) {
  if (typeof onNavigate === 'function') {
    onNavigate(path);
    return;
  }
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export default function Cart({ onNavigate }) {
  const {
    cartItems,
    cartCount,
    removeFromCart,
    updateQuantity,
    clearCart,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
    pricing,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const result = applyCoupon(couponInput, pricing.subtotal);
    if (result.success) {
      setCouponFeedback(result.message);
      setCouponInput('');
    } else {
      setCouponFeedback('');
    }
  };

  const handleQuickCoupon = (code) => {
    setCouponInput(code);
    const result = applyCoupon(code, pricing.subtotal);
    if (result.success) {
      setCouponFeedback(result.message);
      setCouponInput('');
    } else {
      setCouponFeedback('');
    }
  };

  const amountForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - pricing.subtotal);

  if (cartItems.length === 0) {
    return (
      <main className="tv-page tv-cart-page">
        <section className="tv-empty-state" aria-label="Empty Shopping Cart">
          <div className="tv-empty-icon" aria-hidden="true">🛒</div>
          <h1>Your TasteVille Cart is Empty</h1>
          <p>
            Looks like you haven&apos;t added any delicious dishes yet. Explore the menu or check
            out your saved favourites and active offers!
          </p>
          <div className="tv-empty-actions">
            <button
              type="button"
              className="tv-btn tv-btn-primary"
              onClick={() => navigateTo('/menu', onNavigate)}
            >
              Browse Menu
            </button>
            <button
              type="button"
              className="tv-btn tv-btn-secondary"
              onClick={() => navigateTo('/favourites', onNavigate)}
            >
              View Favourites
            </button>
            <button
              type="button"
              className="tv-btn tv-btn-outline"
              onClick={() => navigateTo('/offers', onNavigate)}
            >
              See Offers
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="tv-page tv-cart-page">
      <header className="tv-page-header">
        <div>
          <span className="tv-badge">Your Order</span>
          <h1>Shopping Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})</h1>
        </div>
        <button
          type="button"
          className="tv-btn tv-btn-ghost-danger"
          onClick={clearCart}
        >
          Clear Cart
        </button>
      </header>

      {amountForFreeDelivery > 0 ? (
        <div className="tv-delivery-banner" role="status">
          Add <strong>₹{amountForFreeDelivery}</strong> more to unlock{' '}
          <strong>FREE Delivery</strong> (orders ₹{FREE_DELIVERY_THRESHOLD}+).
        </div>
      ) : (
        <div className="tv-delivery-banner tv-delivery-banner-free" role="status">
          🎉 You unlocked <strong>FREE Delivery</strong> on this order!
        </div>
      )}

      <div className="tv-cart-layout">
        <section className="tv-cart-items" aria-label="Cart Items">
          {cartItems.map((item) => {
            const customLabels = formatCustomizationLabels(item.customization);
            const itemTotal = item.unitPrice * item.quantity;

            return (
              <article key={item.cartItemId} className="tv-cart-card">
                <img
                  src={item.image || FALLBACK_FOOD_IMG}
                  alt={item.name}
                  className="tv-cart-img"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_FOOD_IMG;
                  }}
                />

                <div className="tv-cart-info">
                  <div className="tv-cart-title-row">
                    <div>
                      <h2 className="tv-cart-item-name">
                        {item.isVeg !== undefined && (
                          <span
                            className={`tv-veg-dot ${item.isVeg ? 'veg' : 'nonveg'}`}
                            title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                          />
                        )}
                        {item.name}
                      </h2>
                      {item.category && <span className="tv-cart-category">{item.category}</span>}
                    </div>
                    <button
                      type="button"
                      className="tv-remove-btn"
                      onClick={() => removeFromCart(item.cartItemId)}
                      aria-label={`Remove ${item.name}`}
                    >
                      ✕ Remove
                    </button>
                  </div>

                  {customLabels.length > 0 ? (
                    <ul className="tv-custom-tags" aria-label="Selected customizations">
                      {customLabels.map((label, idx) => (
                        <li key={idx} className="tv-custom-tag">
                          {label}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="tv-no-custom">Standard preparation (no customizations)</p>
                  )}

                  <div className="tv-cart-price-row">
                    <div className="tv-unit-breakdown">
                      <span>Base: ₹{item.basePrice}</span>
                      {item.customizationPrice > 0 && (
                        <span className="tv-addon-chip">
                          + ₹{item.customizationPrice} custom
                        </span>
                      )}
                      <span className="tv-unit-total">Unit: ₹{item.unitPrice}</span>
                    </div>

                    <div className="tv-qty-and-total">
                      <div className="tv-qty-control" aria-label="Quantity selector">
                        <button
                          type="button"
                          className="tv-qty-btn"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span className="tv-qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="tv-qty-btn"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                      <strong className="tv-item-subtotal">₹{itemTotal}</strong>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <aside className="tv-cart-summary" aria-label="Order Summary and Coupons">
          <div className="tv-summary-card">
            <h2>Apply Coupon</h2>
            <form className="tv-coupon-form" onSubmit={handleApplyCoupon}>
              <input
                type="text"
                className="tv-input"
                placeholder="Enter code (e.g. WELCOME10)"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                aria-label="Coupon code"
              />
              <button type="submit" className="tv-btn tv-btn-secondary">
                Apply
              </button>
            </form>

            <div className="tv-coupon-hints">
              <span>Available:</span>
              <button
                type="button"
                className="tv-chip-btn"
                onClick={() => handleQuickCoupon('WELCOME10')}
              >
                WELCOME10 (10% off)
              </button>
              <button
                type="button"
                className="tv-chip-btn"
                onClick={() => handleQuickCoupon('TASTE50')}
              >
                TASTE50 (₹50 off)
              </button>
            </div>

            {couponError && (
              <p className="tv-msg-error" role="alert">
                {couponError}
              </p>
            )}
            {couponFeedback && !couponError && (
              <p className="tv-msg-success" role="status">
                {couponFeedback}
              </p>
            )}

            {appliedCoupon && (
              <div className="tv-applied-coupon">
                <div>
                  <strong>{appliedCoupon.code}</strong> applied
                  <span className="tv-applied-desc"> — {appliedCoupon.description}</span>
                </div>
                <button
                  type="button"
                  className="tv-link-danger"
                  onClick={() => {
                    removeCoupon();
                    setCouponFeedback('');
                  }}
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div className="tv-summary-card">
            <h2>Bill Details</h2>
            <dl className="tv-bill-list">
              <div className="tv-bill-row">
                <dt>Base Items Total</dt>
                <dd>₹{pricing.baseItemsTotal}</dd>
              </div>
              <div className="tv-bill-row">
                <dt>Customization Charges</dt>
                <dd>₹{pricing.customizationTotal}</dd>
              </div>
              <div className="tv-bill-row tv-bill-subtotal">
                <dt>Subtotal</dt>
                <dd>₹{pricing.subtotal}</dd>
              </div>
              {pricing.discountAmount > 0 && (
                <div className="tv-bill-row tv-bill-discount">
                  <dt>Coupon Discount ({appliedCoupon?.code})</dt>
                  <dd>−₹{pricing.discountAmount}</dd>
                </div>
              )}
              <div className="tv-bill-row">
                <dt>Delivery Charges</dt>
                <dd>{pricing.deliveryCharge === 0 ? 'FREE' : `₹${pricing.deliveryCharge}`}</dd>
              </div>
              <div className="tv-bill-row">
                <dt>Taxes &amp; GST (5%)</dt>
                <dd>₹{pricing.taxAmount}</dd>
              </div>
              <div className="tv-bill-row tv-bill-total">
                <dt>Final Total</dt>
                <dd>₹{pricing.finalTotal}</dd>
              </div>
            </dl>

            <button
              type="button"
              className="tv-btn tv-btn-primary tv-btn-block"
              onClick={() => navigateTo('/checkout', onNavigate)}
            >
              Proceed to Checkout →
            </button>
            <button
              type="button"
              className="tv-btn tv-btn-outline tv-btn-block"
              onClick={() => navigateTo('/menu', onNavigate)}
            >
              + Add More Items
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
