import React, { useEffect, useState } from 'react';
import {
  useCart,
  ORDER_STEPS,
  formatCustomizationLabels,
} from '../context/CartContext';
import './MyOrders.css';

function navigateTo(path, onNavigate) {
  if (typeof onNavigate === 'function') {
    onNavigate(path);
    return;
  }
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

const STEP_ICONS = ['📝', '✅', '👨‍🍳', '📦', '🛵', '🎉'];

export default function MyOrders({ onNavigate }) {
  const { orders, updateOrderStatus, addToCart } = useCart();
  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.orderId || null);
  const [autoSimulate, setAutoSimulate] = useState(true);
  const [reorderMessage, setReorderMessage] = useState('');

  useEffect(() => {
    if (!selectedOrderId && orders.length > 0) {
      setSelectedOrderId(orders[0].orderId);
    }
  }, [orders, selectedOrderId]);

  const activeOrder =
    orders.find((o) => o.orderId === selectedOrderId) || orders[0] || null;

  // Simulated automatic status progression every 5 seconds for active orders
  useEffect(() => {
    if (!autoSimulate || !activeOrder) return;
    if (activeOrder.statusIndex >= ORDER_STEPS.length - 1) return;

    const timer = window.setInterval(() => {
      updateOrderStatus(activeOrder.orderId, activeOrder.statusIndex + 1);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [autoSimulate, activeOrder, updateOrderStatus]);

  const handleReorder = (order) => {
    order.items.forEach((item) => {
      addToCart(
        {
          id: item.id,
          name: item.name,
          price: item.basePrice,
          image: item.image,
          category: item.category,
          isVeg: item.isVeg,
        },
        item.customization || {},
        item.quantity
      );
    });
    setReorderMessage(`Added ${order.items.length} item(s) from ${order.orderId} to your cart!`);
  };

  if (orders.length === 0) {
    return (
      <main className="tv-page tv-orders-page">
        <section className="tv-empty-state">
          <div className="tv-empty-icon" aria-hidden="true">📦</div>
          <h1>No Orders Yet</h1>
          <p>
            Once you place an order at TasteVille, you can track its live status and view your
            order history right here.
          </p>
          <div className="tv-empty-actions">
            <button
              type="button"
              className="tv-btn tv-btn-primary"
              onClick={() => navigateTo('/menu', onNavigate)}
            >
              Order Now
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
    <main className="tv-page tv-orders-page">
      <header className="tv-page-header">
        <div>
          <span className="tv-badge">Order Tracking &amp; History</span>
          <h1>My Orders ({orders.length})</h1>
        </div>
        <button
          type="button"
          className="tv-btn tv-btn-outline"
          onClick={() => navigateTo('/menu', onNavigate)}
        >
          Browse Menu
        </button>
      </header>

      {reorderMessage && (
        <div className="tv-reorder-banner" role="status">
          <span>{reorderMessage}</span>
          <button
            type="button"
            className="tv-btn tv-btn-primary"
            onClick={() => navigateTo('/cart', onNavigate)}
          >
            View Cart →
          </button>
        </div>
      )}

      {activeOrder && (
        <section className="tv-tracking-card" aria-label="Order Tracking Timeline">
          <div className="tv-tracking-top">
            <div>
              <span className="tv-order-chip">{activeOrder.orderId}</span>
              <h2>
                Status: <span className="tv-status-highlight">{activeOrder.status}</span>
              </h2>
              <p className="tv-order-meta">
                Placed on {new Date(activeOrder.createdAt).toLocaleString()} •{' '}
                {activeOrder.orderType === 'takeaway' ? 'Takeaway' : 'Delivery'} • ₹
                {activeOrder.pricing?.finalTotal ?? 0}
              </p>
            </div>

            <div className="tv-tracking-controls">
              <label className="tv-checkbox-label">
                <input
                  type="checkbox"
                  checked={autoSimulate}
                  onChange={(e) => setAutoSimulate(e.target.checked)}
                />
                Auto-update (5s)
              </label>
              {activeOrder.statusIndex < ORDER_STEPS.length - 1 && (
                <button
                  type="button"
                  className="tv-btn tv-btn-secondary"
                  onClick={() =>
                    updateOrderStatus(activeOrder.orderId, activeOrder.statusIndex + 1)
                  }
                >
                  Simulate Next Step →
                </button>
              )}
            </div>
          </div>

          <div className="tv-demo-tracking-banner" role="note">
            ℹ️ <strong>Demo Simulation Notice:</strong> This timeline uses JavaScript to simulate
            order status updates for demonstration purposes only — it is not real GPS tracking.
          </div>

          <ol className="tv-timeline">
            {ORDER_STEPS.map((stepLabel, idx) => {
              const isCompleted = idx <= activeOrder.statusIndex;
              const isCurrent = idx === activeOrder.statusIndex;
              return (
                <li
                  key={stepLabel}
                  className={`tv-timeline-step ${isCompleted ? 'completed' : ''} ${
                    isCurrent ? 'current' : ''
                  }`}
                >
                  <div className="tv-timeline-dot" aria-hidden="true">
                    {STEP_ICONS[idx]}
                  </div>
                  <div className="tv-timeline-label">{stepLabel}</div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <section className="tv-history-section" aria-label="Order History">
        <h2>Order History</h2>
        <div className="tv-orders-list">
          {orders.map((order) => {
            const isSelected = activeOrder?.orderId === order.orderId;
            return (
              <article
                key={order.orderId}
                className={`tv-order-card ${isSelected ? 'selected' : ''}`}
              >
                <div className="tv-order-card-header">
                  <div>
                    <div className="tv-order-title-line">
                      <strong>{order.orderId}</strong>
                      <span
                        className={`tv-status-pill ${
                          order.statusIndex === ORDER_STEPS.length - 1 ? 'done' : 'active'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="tv-order-date">
                      {new Date(order.createdAt).toLocaleString()} • {order.paymentMethod}
                    </p>
                  </div>

                  <div className="tv-order-total-box">
                    <strong>₹{order.pricing?.finalTotal ?? 0}</strong>
                    <span>{order.items.length} item(s)</span>
                  </div>
                </div>

                <ul className="tv-order-items-list">
                  {order.items.map((item) => {
                    const labels = formatCustomizationLabels(item.customization);
                    return (
                      <li key={item.cartItemId}>
                        <span>
                          {item.quantity} × {item.name}
                          {labels.length > 0 && (
                            <em className="tv-order-custom"> ({labels.join(', ')})</em>
                          )}
                        </span>
                        <span>₹{item.unitPrice * item.quantity}</span>
                      </li>
                    );
                  })}
                </ul>

                <div className="tv-order-card-footer">
                  <span className="tv-order-addr">📍 {order.deliveryAddress}</span>
                  <div className="tv-order-actions">
                    <button
                      type="button"
                      className="tv-btn tv-btn-outline"
                      onClick={() => setSelectedOrderId(order.orderId)}
                    >
                      {isSelected ? 'Tracking Above' : 'Track Order'}
                    </button>
                    <button
                      type="button"
                      className="tv-btn tv-btn-primary"
                      onClick={() => handleReorder(order)}
                    >
                      ↻ Reorder
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
