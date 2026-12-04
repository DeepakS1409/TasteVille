import React, { useState } from "react";
import "./FoodCard.css";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='640' height='400' viewBox='0 0 640 400'><rect width='640' height='400' fill='%23fdf3ea'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23d94e28' font-family='sans-serif' font-size='24' font-weight='bold'>TasteVille Dish</text></svg>";

export function FoodCard({
  item,
  onAddToCart,
  onMoreInfo,
  onCustomize,
}) {
  const [quantity, setQuantity] = useState(1);
  const [imgSrc, setImgSrc] = useState(item?.image || FALLBACK_IMAGE);

  if (!item) return null;

  const isCustomizable = Boolean(item.customizable && item.customization);

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => Math.min(20, prev + 1));
  };

  const handleAdd = () => {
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
    <article className="tv-food-card" data-testid={`food-card-${item.id}`}>
      <div className="tv-card-media">
        <img
          src={imgSrc}
          alt={item.name}
          className="tv-card-img"
          loading="lazy"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
        />
        <div className="tv-card-badges">
          <span
            className={`tv-diet-badge ${item.isVeg ? "veg" : "nonveg"}`}
            title={item.isVeg ? "Vegetarian" : "Non-Vegetarian"}
          >
            <span className="tv-diet-dot" aria-hidden="true" />
            {item.isVeg ? "Veg" : "Non-Veg"}
          </span>
          {item.isBestseller && (
            <span className="tv-bestseller-badge">Bestseller</span>
          )}
        </div>
      </div>

      <div className="tv-card-body">
        <div className="tv-card-header">
          <h3 className="tv-card-title">{item.name}</h3>
          <span className="tv-card-price">₹{item.price}</span>
        </div>

        <p className="tv-card-desc">{item.shortDescription}</p>

        <div className="tv-card-meta">
          <span className="tv-meta-pill">{item.preparation}</span>
          <span className="tv-meta-pill">{item.pieces}</span>
        </div>

        {Array.isArray(item.ingredients) && item.ingredients.length > 0 && (
          <div className="tv-ingredients-wrap" aria-label="Special ingredients">
            {item.ingredients.map((ingredient) => (
              <span key={ingredient} className="tv-ingredient-chip">
                {ingredient}
              </span>
            ))}
          </div>
        )}

        <div className="tv-card-controls">
          <div className="tv-qty-row">
            <span className="tv-qty-label">Quantity</span>
            <div className="tv-qty-selector" role="group" aria-label={`Quantity for ${item.name}`}>
              <button
                type="button"
                className="tv-qty-btn"
                onClick={handleDecrement}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="tv-qty-value">{quantity}</span>
              <button
                type="button"
                className="tv-qty-btn"
                onClick={handleIncrement}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <div className="tv-card-actions">
            <button
              type="button"
              className="tv-btn tv-btn-secondary"
              onClick={() => onMoreInfo && onMoreInfo(item)}
            >
              More Info
            </button>

            {isCustomizable && (
              <button
                type="button"
                className="tv-btn tv-btn-outline"
                onClick={() => onCustomize && onCustomize(item, quantity)}
              >
                Customize
              </button>
            )}

            <button
              type="button"
              className="tv-btn tv-btn-primary"
              onClick={handleAdd}
            >
              Add to Cart · ₹{item.price * quantity}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default FoodCard;
