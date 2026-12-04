import React, { useMemo, useState } from "react";
import {
  FOOD_CATEGORIES,
  filterAndSortFoodItems,
  foodItems,
} from "../data/foodItems";
import FoodCard from "../components/FoodCard";
import MoreInfoModal from "../components/MoreInfoModal";
import CustomizeModal from "../components/CustomizeModal";
import "./Menu.css";

export function Menu({
  items = foodItems,
  onAddToCart,
  onSelectProduct,
  initialCategory = "All",
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [dietary, setDietary] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [bestsellersOnly, setBestsellersOnly] = useState(false);
  const [sortBy, setSortBy] = useState("popularity");

  const [moreInfoItem, setMoreInfoItem] = useState(null);
  const [customizeState, setCustomizeState] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  const categories = useMemo(() => ["All", ...FOOD_CATEGORIES], []);

  const filteredItems = useMemo(
    () =>
      filterAndSortFoodItems(items, {
        searchQuery,
        dietary,
        category: selectedCategory,
        bestsellersOnly,
        sortBy,
      }),
    [items, searchQuery, dietary, selectedCategory, bestsellersOnly, sortBy]
  );

  const bestsellerCount = useMemo(
    () => (items || []).filter((item) => item.isBestseller).length,
    [items]
  );

  const showToast = (message) => {
    setToastMessage(message);
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      setToastMessage("");
    }, 2600);
  };

  const handleAddToCart = (cartPayload) => {
    if (typeof onAddToCart === "function") {
      onAddToCart(cartPayload);
    }
    const label = cartPayload.customized
      ? `${cartPayload.name} (Customized) added to cart`
      : `${cartPayload.name} × ${cartPayload.quantity} added to cart`;
    showToast(label);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setDietary("all");
    setSelectedCategory("All");
    setBestsellersOnly(false);
    setSortBy("popularity");
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    dietary !== "all" ||
    selectedCategory !== "All" ||
    bestsellersOnly ||
    sortBy !== "popularity";

  return (
    <main className="tv-menu-page">
      <div className="tv-menu-container">
        <section className="tv-menu-hero">
          <div>
            <h1 className="tv-menu-hero-title">TasteVille Menu</h1>
            <p className="tv-menu-hero-sub">
              Explore regional classics, tandoori starters, dum biryanis, meal
              boxes, and customizable chef specials crafted fresh to order.
            </p>
          </div>
          <div className="tv-hero-stats">
            <div className="tv-hero-stat">
              <strong>{items.length}</strong>
              <span>Dishes</span>
            </div>
            <div className="tv-hero-stat">
              <strong>{FOOD_CATEGORIES.length}</strong>
              <span>Categories</span>
            </div>
            <div className="tv-hero-stat">
              <strong>{bestsellerCount}</strong>
              <span>Bestsellers</span>
            </div>
          </div>
        </section>

        <section className="tv-controls-panel" aria-label="Search and filter menu">
          <div className="tv-search-sort-row">
            <div className="tv-search-box">
              <input
                type="search"
                className="tv-search-input"
                placeholder="Search dishes, ingredients, or preparation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search food items"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="tv-search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="tv-filter-group" role="group" aria-label="Dietary filters">
              <button
                type="button"
                className={`tv-filter-btn ${dietary === "all" ? "active" : ""}`}
                onClick={() => setDietary("all")}
              >
                All
              </button>
              <button
                type="button"
                className={`tv-filter-btn veg ${dietary === "veg" ? "active" : ""}`}
                onClick={() => setDietary("veg")}
              >
                Veg
              </button>
              <button
                type="button"
                className={`tv-filter-btn nonveg ${
                  dietary === "nonveg" ? "active" : ""
                }`}
                onClick={() => setDietary("nonveg")}
              >
                Non-Veg
              </button>
              <button
                type="button"
                className={`tv-filter-btn bestseller ${
                  bestsellersOnly ? "active" : ""
                }`}
                onClick={() => setBestsellersOnly((prev) => !prev)}
                aria-pressed={bestsellersOnly}
              >
                ★ Bestsellers
              </button>
            </div>

            <select
              className="tv-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort dishes"
            >
              <option value="popularity">Sort: Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          <div className="tv-category-bar" role="tablist" aria-label="Food categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`tv-category-pill ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <div className="tv-results-bar">
          <p className="tv-results-count">
            Showing {filteredItems.length} of {items.length} dishes
            {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              className="tv-reset-link"
              onClick={handleResetFilters}
            >
              Reset all filters
            </button>
          )}
        </div>

        {filteredItems.length > 0 ? (
          <section className="tv-food-grid" aria-label="Menu dishes">
            {filteredItems.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                onAddToCart={handleAddToCart}
                onMoreInfo={(dish) => setMoreInfoItem(dish)}
                onCustomize={(dish, qty) =>
                  setCustomizeState({ item: dish, quantity: qty || 1 })
                }
              />
            ))}
          </section>
        ) : (
          <section className="tv-empty-state">
            <h3>No dishes match your filters</h3>
            <p>
              Try clearing your search query or switching back to All categories.
            </p>
            <button
              type="button"
              className="tv-btn tv-btn-primary"
              onClick={handleResetFilters}
            >
              Show All Dishes
            </button>
          </section>
        )}
      </div>

      {moreInfoItem && (
        <MoreInfoModal
          item={moreInfoItem}
          onClose={() => setMoreInfoItem(null)}
          onAddToCart={handleAddToCart}
          onCustomize={(dish, qty) =>
            setCustomizeState({ item: dish, quantity: qty || 1 })
          }
          onOpenProductPage={onSelectProduct}
        />
      )}

      {customizeState && (
        <CustomizeModal
          item={customizeState.item}
          initialQuantity={customizeState.quantity}
          onCancel={() => setCustomizeState(null)}
          onConfirm={(customizedItem) => {
            handleAddToCart(customizedItem);
            setCustomizeState(null);
          }}
        />
      )}

      {toastMessage && (
        <div className="tv-toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </main>
  );
}

export default Menu;
