import React, { useState, useEffect } from 'react';
import {
  useCart,
  formatCustomizationLabels,
} from '../context/CartContext';
import './Checkout.css';

function navigateTo(path, onNavigate) {
  if (typeof onNavigate === 'function') {
    onNavigate(path);
    return;
  }
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

const PAYMENT_METHODS = [
  {
    id: 'Cash on Delivery',
    title: 'Cash on Delivery (COD)',
    subtitle: 'Pay with cash or UPI when your order arrives',
    icon: '💵',
  },
  {
    id: 'UPI (Simulated)',
    title: 'UPI Instant Pay (Demo)',
    subtitle: 'Simulated one-tap UPI confirmation — no real transaction',
    icon: '📱',
  },
  {
    id: 'Card (Simulated)',
    title: 'Credit / Debit Card (Demo)',
    subtitle: 'Simulated card checkout — no card details collected',
    icon: '💳',
  },
];

export default function Checkout({ onNavigate }) {
  const {
    cartItems,
    appliedCoupon,
    calculateTotals,
    placeOrder,
    profile,
    addSavedAddress,
  } = useCart();

  const defaultAddr =
    profile.savedAddresses?.find((a) => a.isDefault) ||
    profile.savedAddresses?.[0] ||
    null;

  const [customerName, setCustomerName] = useState(profile.name || '');
  const [phone, setPhone] = useState(profile.phone || '');
  const [orderType, setOrderType] = useState('delivery');
  const [selectedAddressId, setSelectedAddressId] = useState(
    defaultAddr ? defaultAddr.id : 'new'
  );
  const [customAddress, setCustomAddress] = useState('');
  const [saveNewAddress, setSaveNewAddress] = useState(false);
  const [newAddressLabel, setNewAddressLabel] = useState('Other');
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    if (defaultAddr && selectedAddressId === 'new' && !customAddress) {
      setSelectedAddressId(defaultAddr.id);
    }
  }, [defaultAddr, selectedAddressId, customAddress]);

  const totals = calculateTotals(orderType);

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = customerName.trim();
    const cleanedPhone = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }

    if (cleanedPhone.length !== 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }

    let finalAddress = '';
    if (orderType === 'delivery') {
      if (selectedAddressId === 'new') {
        finalAddress = customAddress.trim();
        if (finalAddress.length < 8) {
          setFormError('Please enter a complete delivery address.');
          return;
        }
        if (saveNewAddress) {
          addSavedAddress(newAddressLabel || 'Other', finalAddress);
        }
      } else {
        const chosen = profile.savedAddresses?.find((a) => a.id === selectedAddressId);
        finalAddress = chosen ? chosen.address : '';
        if (!finalAddress) {
          setFormError('Please select or enter a delivery address.');
          return;
        }
      }
    }

    const order = placeOrder({
      customerName: trimmedName,
      phone: cleanedPhone,
      orderType,
      deliveryAddress: finalAddress,
      instructions: instructions.trim(),
      paymentMethod,
    });

    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <main className="tv-page tv-checkout-page">
        <section className="tv-confirm-card" aria-label="Order Confirmation">
          <div className="tv-confirm-icon" aria-hidden="true">✓</div>
          <span className="tv-badge">Order Confirmed (Demo)</span>
          <h1>Thank you, {confirmedOrder.customerName}!</h1>
          <p className="tv-confirm-sub">
            Your order has been placed and sent to the TasteVille kitchen.
          </p>

          <div className="tv-order-id-box">
            <span>Demo Order ID</span>
            <strong>{confirmedOrder.orderId}</strong>
          </div>

          <div className="tv-confirm-meta">
            <div>
              <span>Fulfillment</span>
              <strong>
                {confirmedOrder.orderType === 'takeaway' ? 'Takeaway Pickup' : 'Home Delivery'}
              </strong>
            </div>
            <div>
              <span>Payment</span>
              <strong>{confirmedOrder.paymentMethod}</strong>
            </div>
            <div>
              <span>Total Paid</span>
              <strong>₹{confirmedOrder.pricing.finalTotal}</strong>
            </div>
          </div>

          <div className="tv-confirm-address">
            <strong>
              {confirmedOrder.orderType === 'takeaway' ? 'Pickup Location:' : 'Delivering To:'}
            </strong>
            <p>{confirmedOrder.deliveryAddress}</p>
            {confirmedOrder.instructions && (
              <p className="tv-confirm-note">Note: {confirmedOrder.instructions}</p>
            )}
          </div>

          <div className="tv-confirm-items">
            <h2>Ordered Items</h2>
            <ul>
              {confirmedOrder.items.map((item) => {
                const labels = formatCustomizationLabels(item.customization);
                return (
                  <li key={item.cartItemId} className="tv-confirm-item-row">
                    <div>
                      <strong>
                        {item.quantity} × {item.name}
                      </strong>
                      {labels.length > 0 && (
                        <div className="tv-confirm-custom">{labels.join(' • ')}</div>
                      )}
                    </div>
                    <span>₹{item.unitPrice * item.quantity}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="tv-confirm-actions">
            <button
              type="button"
              className="tv-btn tv-btn-primary"
              onClick={() => navigateTo('/my-orders', onNavigate)}
            >
              Track Order →
            </button>
            <button
              type="button"
              className="tv-btn tv-btn-outline"
              onClick={() => navigateTo('/menu', onNavigate)}
            >
              Back to Menu
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="tv-page tv-checkout-page">
        <section className="tv-empty-state">
          <div className="tv-empty-icon" aria-hidden="true">🧾</div>
          <h1>Nothing to Checkout</h1>
          <p>Your cart is empty. Add some food items before proceeding to checkout.</p>
          <div className="tv-empty-actions">
            <button
              type="button"
              className="tv-btn tv-btn-primary"
              onClick={() => navigateTo('/menu', onNavigate)}
            >
              Explore Menu
            </button>
            <button
              type="button"
              className="tv-btn tv-btn-outline"
              onClick={() => navigateTo('/cart', onNavigate)}
            >
              Go to Cart
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="tv-page tv-checkout-page">
      <header className="tv-page-header">
        <div>
          <span className="tv-badge">Almost There</span>
          <h1>Checkout</h1>
        </div>
        <button
          type="button"
          className="tv-btn tv-btn-outline"
          onClick={() => navigateTo('/cart', onNavigate)}
        >
          ← Back to Cart
        </button>
      </header>

      <div className="tv-checkout-layout">
        <form className="tv-checkout-form" onSubmit={handleSubmitOrder} noValidate>
          <section className="tv-form-card">
            <h2>1. Order Type</h2>
            <div className="tv-toggle-group" role="radiogroup" aria-label="Delivery or Takeaway">
              <button
                type="button"
                className={`tv-toggle-btn ${orderType === 'delivery' ? 'active' : ''}`}
                onClick={() => setOrderType('delivery')}
              >
                🛵 Delivery {totals.deliveryCharge === 0 && totals.subtotal > 0 ? '(Free)' : '(₹40)'}
              </button>
              <button
                type="button"
                className={`tv-toggle-btn ${orderType === 'takeaway' ? 'active' : ''}`}
                onClick={() => setOrderType('takeaway')}
              >
                🛍️ Takeaway (No Delivery Fee)
              </button>
            </div>
          </section>

          <section className="tv-form-card">
            <h2>2. Customer Details</h2>
            <div className="tv-form-grid">
              <label className="tv-field">
                <span>Full Name *</span>
                <input
                  type="text"
                  className="tv-input"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  required
                />
              </label>

              <label className="tv-field">
                <span>Phone Number *</span>
                <input
                  type="tel"
                  className="tv-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  maxLength={14}
                  required
                />
              </label>
            </div>
          </section>

          {orderType === 'delivery' ? (
            <section className="tv-form-card">
              <h2>3. Delivery Address</h2>
              {profile.savedAddresses && profile.savedAddresses.length > 0 && (
                <div className="tv-saved-addresses">
                  {profile.savedAddresses.map((addr) => (
                    <label
                      key={addr.id}
                      className={`tv-address-option ${
                        selectedAddressId === addr.id ? 'selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="savedAddress"
                        checked={selectedAddressId === addr.id}
                        onChange={() => setSelectedAddressId(addr.id)}
                      />
                      <div>
                        <strong>
                          {addr.label} {addr.isDefault && <span className="tv-pill">Default</span>}
                        </strong>
                        <p>{addr.address}</p>
                      </div>
                    </label>
                  ))}

                  <label
                    className={`tv-address-option ${selectedAddressId === 'new' ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="savedAddress"
                      checked={selectedAddressId === 'new'}
                      onChange={() => setSelectedAddressId('new')}
                    />
                    <div>
                      <strong>+ Use a New Address</strong>
                      <p>Enter a different delivery location</p>
                    </div>
                  </label>
                </div>
              )}

              {selectedAddressId === 'new' && (
                <div className="tv-new-address-box">
                  <label className="tv-field">
                    <span>Full Delivery Address *</span>
                    <textarea
                      className="tv-input tv-textarea"
                      rows={3}
                      value={customAddress}
                      onChange={(e) => setCustomAddress(e.target.value)}
                      placeholder="House/Flat No., Building, Street, Landmark, Pincode"
                    />
                  </label>

                  <div className="tv-save-addr-row">
                    <label className="tv-checkbox-label">
                      <input
                        type="checkbox"
                        checked={saveNewAddress}
                        onChange={(e) => setSaveNewAddress(e.target.checked)}
                      />
                      Save this address to my profile
                    </label>
                    {saveNewAddress && (
                      <input
                        type="text"
                        className="tv-input tv-label-input"
                        value={newAddressLabel}
                        onChange={(e) => setNewAddressLabel(e.target.value)}
                        placeholder="Label (e.g. Home, Work)"
                      />
                    )}
                  </div>
                </div>
              )}

              <label className="tv-field tv-instructions-field">
                <span>Delivery Instructions (Optional)</span>
                <input
                  type="text"
                  className="tv-input"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g., Ring the bell twice, leave at security gate"
                />
              </label>
            </section>
          ) : (
            <section className="tv-form-card">
              <h2>3. Pickup Information</h2>
              <p className="tv-pickup-info">
                📍 <strong>TasteVille Kitchen</strong> — Collect your order from Counter #2 in
                15–20 mins.
              </p>
              <label className="tv-field tv-instructions-field">
                <span>Kitchen / Packing Note (Optional)</span>
                <input
                  type="text"
                  className="tv-input"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g., Extra tissues, pack sauces separately"
                />
              </label>
            </section>
          )}

          <section className="tv-form-card">
            <h2>4. Payment Method (Simulated)</h2>
            <p className="tv-demo-notice">
              🔒 Frontend Demo Only — No real card or banking information is collected.
            </p>
            <div className="tv-payment-list">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  className={`tv-payment-option ${paymentMethod === method.id ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={() => setPaymentMethod(method.id)}
                  />
                  <span className="tv-payment-icon" aria-hidden="true">{method.icon}</span>
                  <div>
                    <strong>{method.title}</strong>
                    <p>{method.subtitle}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {formError && (
            <div className="tv-msg-error" role="alert">
              {formError}
            </div>
          )}

          <button type="submit" className="tv-btn tv-btn-primary tv-btn-place-order">
            Confirm &amp; Place Order • ₹{totals.finalTotal}
          </button>
        </form>

        <aside className="tv-checkout-summary" aria-label="Order Summary">
          <div className="tv-summary-card">
            <h2>Order Summary ({cartItems.length})</h2>
            <ul className="tv-summary-items">
              {cartItems.map((item) => {
                const labels = formatCustomizationLabels(item.customization);
                return (
                  <li key={item.cartItemId} className="tv-summary-item">
                    <div>
                      <strong>
                        {item.quantity} × {item.name}
                      </strong>
                      {labels.length > 0 && (
                        <span className="tv-summary-custom">{labels.join(', ')}</span>
                      )}
                    </div>
                    <span>₹{item.unitPrice * item.quantity}</span>
                  </li>
                );
              })}
            </ul>

            <dl className="tv-bill-list">
              <div className="tv-bill-row">
                <dt>Subtotal</dt>
                <dd>₹{totals.subtotal}</dd>
              </div>
              {totals.discountAmount > 0 && (
                <div className="tv-bill-row tv-bill-discount">
                  <dt>Discount ({appliedCoupon?.code})</dt>
                  <dd>−₹{totals.discountAmount}</dd>
                </div>
              )}
              <div className="tv-bill-row">
                <dt>Delivery</dt>
                <dd>{totals.deliveryCharge === 0 ? 'FREE' : `₹${totals.deliveryCharge}`}</dd>
              </div>
              <div className="tv-bill-row">
                <dt>GST (5%)</dt>
                <dd>₹{totals.taxAmount}</dd>
              </div>
              <div className="tv-bill-row tv-bill-total">
                <dt>Payable Amount</dt>
                <dd>₹{totals.finalTotal}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </main>
  );
}
