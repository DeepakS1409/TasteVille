import React, { useEffect, useState } from "react";
import "./FoodCard.css";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'><rect width='800' height='450' fill='%23fdf3ea'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23d94e28' font-family='sans-serif' font-size='26' font-weight='bold'>TasteVille Dish</text></svg>";

export function MoreInfoModal({
  item,
  onClose,
  onAddToCart,
  onCustomize,
  onOpenProductPage,
}) {
  const [imgSrc, setImgSrc] = useState(item?.image || FALLBACK_IMAGE);

  useEffect(() => {
    setImgSrc(item?.image || FALLBACK_IMAGE);
  }, [item]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && typeof onClose === "function") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  if (!item) return null;

  const info = item.moreInfo || {};
  const allergens = Array.isArray(info.allergens) ? info.allergens : [];
  const isCustomizable = Boolean(item.customizable && item.customization);

  return (
    <div
      className="tv-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tv-moreinfo-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <div className="tv-modal tv-modal-wide">
        <header className="tv-modal-header">
          <div className="tv-modal-title-wrap">
            <h2 id="tv-moreinfo-title" className="tv-modal-title">
              {item.name}
            </h2>
            <p className="tv-modal-subtitle">
              {item.category} · {item.isVeg ? "Vegetarian" : "Non-Vegetarian"} · ₹
              {item.price}
            </p>
          </div>
          <button
            type="button"
            className="tv-modal-close"
            onClick={onClose}
            aria-label="Close dish details"
          >
            ✕
          </button>
        </header>

        <div className="tv-modal-body">
          <div className="tv-info-hero">
            <img
              src={imgSrc}
              alt={item.name}
              onError={() => setImgSrc(FALLBACK_IMAGE)}
            />
          </div>

          <section className="tv-modal-section">
            <h3 className="tv-section-heading">About This Dish</h3>
            <p className="tv-card-desc">
              {info.detailedDescription || item.shortDescription}
            </p>
          </section>

          <section className="tv-modal-section">
            <h3 className="tv-section-heading">Portion &amp; Preparation</h3>
            <div className="tv-info-grid">
              <div className="tv-info-box">
                <div className="tv-info-box-label">Preparation Type</div>
                <div className="tv-info-box-value">{item.preparation}</div>
              </div>
              <div className="tv-info-box">
                <div className="tv-info-box-label">Number of Pieces</div>
                <div className="tv-info-box-value">{item.pieces}</div>
              </div>
              <div className="tv-info-box">
                <div className="tv-info-box-label">Serving Size</div>
                <div className="tv-info-box-value">{info.servingSize || "Standard"}</div>
              </div>
              <div className="tv-info-box">
                <div className="tv-info-box-label">Spice Level</div>
                <div className="tv-info-box-value">{info.spiceLevel || "Medium"}</div>
              </div>
            </div>
          </section>

          <section className="tv-modal-section">
            <h3 className="tv-section-heading">Culinary Heritage</h3>
            <div className="tv-info-grid">
              <div className="tv-info-box">
                <div className="tv-info-box-label">Cuisine</div>
                <div className="tv-info-box-value">{info.cuisine || "Indian"}</div>
              </div>
              <div className="tv-info-box">
                <div className="tv-info-box-label">Cooking Method</div>
                <div className="tv-info-box-value">
                  {info.cookingMethod || "Chef Special"}
                </div>
              </div>
              <div className="tv-info-box">
                <div className="tv-info-box-label">Origin of Dish</div>
                <div className="tv-info-box-value">{info.origin || "India"}</div>
              </div>
              <div className="tv-info-box">
                <div className="tv-info-box-label">Famous Region</div>
                <div className="tv-info-box-value">
                  {info.famousRegion || "Pan-India"}
                </div>
              </div>
            </div>
          </section>

          <section className="tv-modal-section">
            <h3 className="tv-section-heading">Special Ingredients</h3>
            <div className="tv-ingredients-wrap">
              {(item.ingredients || []).map((ingredient) => (
                <span key={ingredient} className="tv-ingredient-chip">
                  {ingredient}
                </span>
              ))}
            </div>
          </section>

          <section className="tv-modal-section">
            <h3 className="tv-section-heading">Serving Suggestions</h3>
            <p className="tv-card-desc">
              {info.servingSuggestions || "Serve hot and fresh."}
            </p>
          </section>

          <section className="tv-modal-section">
            <h3 className="tv-section-heading">Allergen Information</h3>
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
          </section>
        </div>

        <footer className="tv-modal-footer">
          <div className="tv-price-breakdown">
            <span className="tv-total-label">Price</span>
            <span className="tv-total-value">₹{item.price}</span>
          </div>
          <div className="tv-modal-footer-btns">
            {typeof onOpenProductPage === "function" && (
              <button
                type="button"
                className="tv-btn tv-btn-secondary"
                onClick={() => onOpenProductPage(item)}
              >
                Full Page View
              </button>
            )}
            {isCustomizable && (
              <button
                type="button"
                className="tv-btn tv-btn-outline"
                onClick={() => {
                  onClose && onClose();
                  onCustomize && onCustomize(item, 1);
                }}
              >
                Customize
              </button>
            )}
            <button
              type="button"
              className="tv-btn tv-btn-primary"
              onClick={() => {
                onAddToCart &&
                  onAddToCart({
                    ...item,
                    quantity: 1,
                    unitPrice: item.price,
                    totalPrice: item.price,
                    customized: false,
                    selectedCustomization: null,
                  });
                onClose && onClose();
              }}
            >
              Add to Cart · ₹{item.price}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default MoreInfoModal;
