import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const FALLBACK_FOOD_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#fff3e0"/><text x="160" y="114" font-size="64" text-anchor="middle">🍲</text></svg>'
  );

function navigateTo(path, onNavigate) {
  if (typeof onNavigate === 'function') {
    onNavigate(path);
    return;
  }
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export default function Favourites({ onNavigate }) {
  const { favourites, toggleFavourite, addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);

  const handleAddToCart = (item) => {
    addToCart(item, {}, 1);
    setAddedId(item.id);
    window.setTimeout(() => setAddedId(null), 1800);
  };

  if (favourites.length === 0) {
    return (
      <main className="tv-page tv-favourites-page">
        <section className="tv-empty-state">
          <div className="tv-empty-icon" aria-hidden="true">❤️</div>
          <h1>No Favourites Saved Yet</h1>
          <p>
            Tap the heart icon on any dish in the TasteVille menu to save it here for quick
            reordering anytime.
          </p>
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
    <main className="tv-page tv-favourites-page">
      <header className="tv-page-header">
        <div>
          <span className="tv-badge">Saved Dishes</span>
          <h1>My Favourites ({favourites.length})</h1>
        </div>
        <button
          type="button"
          className="tv-btn tv-btn-outline"
          onClick={() => navigateTo('/cart', onNavigate)}
        >
          View Cart →
        </button>
      </header>

      <section className="tv-card-grid" aria-label="Favourite Food Items">
        {favourites.map((item) => (
          <article key={item.id} className="tv-feature-card">
            <img
              src={item.image || FALLBACK_FOOD_IMG}
              alt={item.name}
              className="tv-feature-card-img"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_FOOD_IMG;
              }}
            />
            <div className="tv-feature-card-body">
              <div className="tv-cart-title-row">
                <h2>
                  {item.isVeg !== undefined && (
                    <span className={`tv-veg-dot ${item.isVeg ? 'veg' : 'nonveg'}`} />
                  )}{' '}
                  {item.name}
                </h2>
                <strong>₹{item.price}</strong>
              </div>
              {item.category && <span className="tv-cart-category">{item.category}</span>}
              {item.description && <p className="tv-no-custom">{item.description}</p>}

              <div className="tv-feature-card-actions">
                <button
                  type="button"
                  className="tv-btn tv-btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => handleAddToCart(item)}
                >
                  {addedId === item.id ? '✓ Added!' : '+ Add to Cart'}
                </button>
                <button
                  type="button"
                  className="tv-btn tv-btn-ghost-danger"
                  onClick={() => toggleFavourite(item)}
                  aria-label={`Remove ${item.name} from favourites`}
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
