import React, { useMemo, useState } from "react";
import { foodItems } from "../data/foodItems";
import CustomizeModal from "../components/CustomizeModal";
import "../components/FoodCard.css";
import "./ProductDetails.css";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23fdf3ea'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23d94e28' font-family='sans-serif' font-size='26' font-weight='bold'>TasteVille Dish</text></svg>";

function getRouteProductId(propId) {
  if (propId) return propId;
  if (typeof window === "undefined") return "";
  const match = window.location.pathname.match(/\/product\/([^/]+)/);
  return match ? decodeURIComponent(match[1]) : "";
}

export function ProductDetails({
  productId,
  items = foodItems,
  onAddToCart,
  onBack,
}) {
  const resolvedId = getRouteProductId(productId);
  const item = useMemo(
    () => (items || []).find((entry) => entry.id === resolvedId) || null,
    [items, resolvedId]
  );

  const [quantity, setQuantity] = useState(1);
  const [showCustomize, setShowCustomize] = useState(false);
  const [imgSrc, setImgSrc] = useState(item?.image || FALLBACK_IMAGE);

  const handleBack = () => {
    if (typeof onBack === "function") {
      onBack();
    } else if (typeof window !== "undefined") {
      window.history.back();
    }
  };

  if (!item) {
    return (
      <main className="tv-details-page">
        <div className="tv-details-container">
          <button type="button" className="tv-back-btn" onClick={handleBack}>
            ← Back to Menu
          </button>
          <div className="tv-not-found">
            <h2>Dish not found</h2>
            <p>We could not find the requested dish in the TasteVille menu.</p>
          </div>
        </div>
      </main>
    );
  }

  const info = item.moreInfo || {};
  const allergens = Array.isArray(info.allergens) ? info.allergens : [];
  const isCustomizable = Boolean(item.customizable && item.customization);

  const handleDirectAdd = () => {
    if (typeof onAddToCart === "function") {
      onAddToCart({
        ...item,
        quantity,
        unitPrice: item.price,
        totalPrice: item.price * quantity,
        customized: false,
        selectedCustomization: null,
      });
    }
  };

  return (
    <main className="tv-details-page">
      <div className="tv-details-container">
        <button type="button" className="tv-back-btn" onClick={handleBack}>
          ← Back to Menu
        </button>

        <section className="tv-details-hero">
          <div className="tv-details-image-wrap">
            <img
              src={imgSrc}
              alt={item.name}
              onError={() => setImgSrc(FALLBACK_IMAGE)}
            />
          </div>

          <div className="tv-details-summary">
            <div className="tv-details-tags">
              <span className={`tv-diet-badge ${item.isVeg ? "veg" : "nonveg"}`}>
                <span className="tv-diet-dot" aria-hidden="true" />
                {item.isVeg ? "Veg" : "Non-Veg"}
              </span>
              <span className="tv-meta-pill">{item.category}</span>
              {item.isBestseller && (
                <span className="tv-bestseller-badge">Bestseller</span>
              )}
            </div>

            <h1 className="tv-details-title">{item.name}</h1>
            <div className="tv-details-price">₹{item.price}</div>

            <p className="tv-details-desc">
              {info.detailedDescription || item.shortDescription}
            </p>

            <div className="tv-details-actions">
              <div className="tv-qty-row">
                <span className="tv-qty-label">Quantity</span>
                <div className="tv-qty-selector">
                  <button
                    type="button"
                    className="tv-qty-btn"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="tv-qty-value">{quantity}</span>
                  <button
                    type="button"
                    className="tv-qty-btn"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="tv-card-actions">
                {isCustomizable && (
                  <button
                    type="button"
                    className="tv-btn tv-btn-outline"
                    onClick={() => setShowCustomize(true)}
                  >
                    Customize
                  </button>
                )}
                <button
                  type="button"
                  className="tv-btn tv-btn-primary"
                  onClick={handleDirectAdd}
                >
                  Add to Cart · ₹{item.price * quantity}
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="tv-details-sections">
          <article className="tv-details-card">
            <h2>Portion &amp; Preparation</h2>
            <div className="tv-kv-list">
              <div className="tv-kv-item">
                <span className="tv-kv-label">Preparation Type</span>
                <span className="tv-kv-value">{item.preparation}</span>
              </div>
              <div className="tv-kv-item">
                <span className="tv-kv-label">Number of Pieces</span>
                <span className="tv-kv-value">{item.pieces}</span>
              </div>
              <div className="tv-kv-item">
                <span className="tv-kv-label">Serving Size</span>
                <span className="tv-kv-value">{info.servingSize || "Standard"}</span>
              </div>
              <div className="tv-kv-item">
                <span className="tv-kv-label">Spice Level</span>
                <span className="tv-kv-value">{info.spiceLevel || "Medium"}</span>
              </div>
            </div>
          </article>

          <article className="tv-details-card">
            <h2>Culinary Heritage</h2>
            <div className="tv-kv-list">
              <div className="tv-kv-item">
                <span className="tv-kv-label">Cuisine</span>
                <span className="tv-kv-value">{info.cuisine || "Indian"}</span>
              </div>
              <div className="tv-kv-item">
                <span className="tv-kv-label">Cooking Method</span>
                <span className="tv-kv-value">
                  {info.cookingMethod || "Chef Special"}
                </span>
              </div>
              <div className="tv-kv-item">
                <span className="tv-kv-label">Origin of Dish</span>
                <span className="tv-kv-value">{info.origin || "India"}</span>
              </div>
              <div className="tv-kv-item">
                <span className="tv-kv-label">Famous Region</span>
                <span className="tv-kv-value">
                  {info.famousRegion || "Pan-India"}
                </span>
              </div>
            </div>
          </article>

          <article className="tv-details-card">
            <h2>Special Ingredients</h2>
            <div className="tv-ingredients-wrap">
              {(item.ingredients || []).map((ingredient) => (
                <span key={ingredient} className="tv-ingredient-chip">
                  {ingredient}
                </span>
              ))}
            </div>
            <h2>Serving Suggestions</h2>
            <p className="tv-details-desc">
              {info.servingSuggestions || "Serve hot and fresh."}
            </p>
          </article>

          <article className="tv-details-card">
            <h2>Allergen Information</h2>
            <div className="tv-ingredients-wrap">
              {allergens.length > 0 ? (
                allergens.map((allergen) => (
                  <span key={allergen} className="tv-allergen-pill">
                    Contains {allergen}
                  </span>
                ))
              ) : (
                <span className="tv-meta-pill">No common allergens listed</span>
              )}
            </div>
          </article>
        </section>
      </div>

      {showCustomize && (
        <CustomizeModal
          item={item}
          initialQuantity={quantity}
          onCancel={() => setShowCustomize(false)}
          onConfirm={(customizedItem) => {
            onAddToCart && onAddToCart(customizedItem);
            setShowCustomize(false);
          }}
        />
      )}
    </main>
  );
}

export default ProductDetails;
