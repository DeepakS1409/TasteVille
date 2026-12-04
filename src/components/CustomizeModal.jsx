import React, { useEffect, useMemo, useState } from "react";
import { calculateCustomizedPrice } from "../data/foodItems";
import "./FoodCard.css";

export function CustomizeModal({
  item,
  initialQuantity = 1,
  onCancel,
  onConfirm,
}) {
  const customization = item?.customization;
  const spiceLevels = useMemo(
    () => (Array.isArray(customization?.spiceLevels) ? customization.spiceLevels : []),
    [customization]
  );
  const preparations = useMemo(
    () => (Array.isArray(customization?.preparations) ? customization.preparations : []),
    [customization]
  );
  const addOns = useMemo(
    () => (Array.isArray(customization?.addOns) ? customization.addOns : []),
    [customization]
  );
  const allowInstructions = customization?.allowSpecialInstructions !== false;

  const [selectedSpice, setSelectedSpice] = useState(
    spiceLevels.includes("Medium") ? "Medium" : spiceLevels[0] || ""
  );
  const [selectedPrep, setSelectedPrep] = useState(preparations[0] || null);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [quantity, setQuantity] = useState(Math.max(1, Number(initialQuantity) || 1));

  useEffect(() => {
    setSelectedSpice(spiceLevels.includes("Medium") ? "Medium" : spiceLevels[0] || "");
    setSelectedPrep(preparations[0] || null);
    setSelectedAddOns([]);
    setSpecialInstructions("");
    setQuantity(Math.max(1, Number(initialQuantity) || 1));
  }, [item?.id, initialQuantity, spiceLevels, preparations]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && typeof onCancel === "function") {
        onCancel();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onCancel]);

  const pricing = useMemo(
    () =>
      calculateCustomizedPrice(
        item,
        {
          spiceLevel: selectedSpice,
          preparation: selectedPrep,
          addOns: selectedAddOns,
        },
        quantity
      ),
    [item, selectedSpice, selectedPrep, selectedAddOns, quantity]
  );

  if (!item || !customization) return null;

  const toggleAddOn = (addOn) => {
    setSelectedAddOns((prev) => {
      const exists = prev.some((entry) => entry.id === addOn.id);
      if (exists) {
        return prev.filter((entry) => entry.id !== addOn.id);
      }
      return [...prev, addOn];
    });
  };

  const handleConfirm = () => {
    if (typeof onConfirm !== "function") return;
    const trimmedInstructions = specialInstructions.trim();
    onConfirm({
      ...item,
      quantity,
      basePrice: pricing.basePrice,
      unitPrice: pricing.unitPrice,
      price: pricing.unitPrice,
      totalPrice: pricing.totalPrice,
      customized: true,
      selectedCustomization: {
        spiceLevel: selectedSpice || null,
        preparation: selectedPrep ? { ...selectedPrep } : null,
        addOns: selectedAddOns.map((entry) => ({ ...entry })),
        specialInstructions: trimmedInstructions,
      },
    });
  };

  return (
    <div
      className="tv-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tv-customize-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && onCancel) onCancel();
      }}
    >
      <div className="tv-modal">
        <header className="tv-modal-header">
          <div className="tv-modal-title-wrap">
            <h2 id="tv-customize-title" className="tv-modal-title">
              Customize {item.name}
            </h2>
            <p className="tv-modal-subtitle">
              Base price: ₹{item.price} · {item.pieces}
            </p>
          </div>
          <button
            type="button"
            className="tv-modal-close"
            onClick={onCancel}
            aria-label="Close customization modal"
          >
            ✕
          </button>
        </header>

        <div className="tv-modal-body">
          {spiceLevels.length > 0 && (
            <section className="tv-modal-section">
              <h3 className="tv-section-heading">Spice Level</h3>
              <div className="tv-option-grid">
                {spiceLevels.map((level) => (
                  <button
                    key={level}
                    type="button"
                    className={`tv-option-pill ${selectedSpice === level ? "selected" : ""}`}
                    onClick={() => setSelectedSpice(level)}
                    aria-pressed={selectedSpice === level}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </section>
          )}

          {preparations.length > 0 && (
            <section className="tv-modal-section">
              <h3 className="tv-section-heading">Preparation</h3>
              <div className="tv-option-grid">
                {preparations.map((prep) => {
                  const isSelected = selectedPrep?.label === prep.label;
                  return (
                    <button
                      key={prep.label}
                      type="button"
                      className={`tv-option-pill ${isSelected ? "selected" : ""}`}
                      onClick={() => setSelectedPrep(prep)}
                      aria-pressed={isSelected}
                    >
                      {prep.label}
                      {prep.price > 0 ? ` (+₹${prep.price})` : ""}
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {addOns.length > 0 && (
            <section className="tv-modal-section">
              <h3 className="tv-section-heading">Add-ons</h3>
              <div className="tv-addon-list">
                {addOns.map((addOn) => {
                  const isChecked = selectedAddOns.some((a) => a.id === addOn.id);
                  return (
                    <label
                      key={addOn.id}
                      className={`tv-addon-item ${isChecked ? "selected" : ""}`}
                    >
                      <span className="tv-addon-left">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleAddOn(addOn)}
                        />
                        <span>{addOn.name}</span>
                      </span>
                      <span className="tv-addon-price">+₹{addOn.price}</span>
                    </label>
                  );
                })}
              </div>
            </section>
          )}

          {allowInstructions && (
            <section className="tv-modal-section">
              <h3 className="tv-section-heading">Special Instructions</h3>
              <textarea
                className="tv-instructions-input"
                placeholder="E.g. less oil, extra lemon wedge, pack chutney separately..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                maxLength={240}
              />
            </section>
          )}

          <section className="tv-modal-section">
            <div className="tv-qty-row">
              <span className="tv-section-heading">Quantity</span>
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
          </section>

          <section className="tv-selection-summary" aria-live="polite">
            <strong>Selected Options</strong>
            {selectedSpice && <span>Spice Level: {selectedSpice}</span>}
            {selectedPrep && (
              <span>
                Preparation: {selectedPrep.label}
                {selectedPrep.price > 0 ? ` (+₹${selectedPrep.price})` : ""}
              </span>
            )}
            <span>
              Add-ons:{" "}
              {selectedAddOns.length > 0
                ? selectedAddOns.map((a) => `${a.name} (+₹${a.price})`).join(", ")
                : "None"}
            </span>
            {specialInstructions.trim() && (
              <span>Note: &ldquo;{specialInstructions.trim()}&rdquo;</span>
            )}
          </section>
        </div>

        <footer className="tv-modal-footer">
          <div className="tv-price-breakdown">
            <span className="tv-total-label">
              Unit ₹{pricing.unitPrice} × {quantity}
            </span>
            <span className="tv-total-value">Total: ₹{pricing.totalPrice}</span>
          </div>
          <div className="tv-modal-footer-btns">
            <button type="button" className="tv-btn tv-btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="button" className="tv-btn tv-btn-primary" onClick={handleConfirm}>
              Confirm · ₹{pricing.totalPrice}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default CustomizeModal;
