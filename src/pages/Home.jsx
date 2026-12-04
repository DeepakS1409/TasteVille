import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Footer } from '../components/Footer';
import heroFeastImg from '../assets/hero-feast.jpg';
import dishBestsellerImg from '../assets/dish-bestseller.jpg';
import dishArtisanImg from '../assets/dish-artisan.jpg';
import dishDessertImg from '../assets/dish-dessert.jpg';
import './Home.css';

const FOOD_CATEGORIES = [
  { id: 'biryani', name: 'Royal Biryanis', count: '14 dishes', tag: 'Aromatic', image: dishBestsellerImg },
  { id: 'woodfired', name: 'Wood-Fired Craft', count: '11 dishes', tag: 'Artisanal', image: dishArtisanImg },
  { id: 'platters', name: 'Chef Platters', count: '9 dishes', tag: 'Signature', image: heroFeastImg },
  { id: 'desserts', name: 'Fine Desserts', count: '8 dishes', tag: 'Indulgent', image: dishDessertImg },
];

const BESTSELLERS = [
  {
    id: 1,
    name: 'Copper-Pot Butter Chicken & Saffron Biryani',
    category: 'Royal Biryanis',
    price: '₹449',
    rating: '4.9',
    prepTime: '25 mins',
    badge: 'Bestseller',
    image: dishBestsellerImg,
    description: 'Slow-simmered smoked tomato makhani paired with aged basmati saffron rice and garlic naan.',
  },
  {
    id: 2,
    name: 'Truffle Burrata Wood-Fired Flatbread',
    category: 'Wood-Fired Craft',
    price: '₹399',
    rating: '4.8',
    prepTime: '20 mins',
    badge: 'Chef’s Pride',
    image: dishArtisanImg,
    description: 'Blistered sourdough crust topped with creamy burrata, black truffle oil, and wild basil.',
  },
  {
    id: 3,
    name: 'Molten Valrhona Lava & Salted Caramel',
    category: 'Fine Desserts',
    price: '₹279',
    rating: '4.9',
    prepTime: '15 mins',
    badge: 'Fan Favourite',
    image: dishDessertImg,
    description: 'Warm dark chocolate cake with a flowing ganache heart, gold leaf, and espresso crema.',
  },
];

const SPECIAL_OFFERS = [
  {
    code: 'TASTE25',
    title: '25% Off First Feast',
    subtitle: 'Valid on orders above ₹499 across all signature mains.',
    accent: 'Limited Time',
  },
  {
    code: 'DESSERTDUO',
    title: 'Complimentary Lava Cake',
    subtitle: 'On family platters & weekend dinner combos above ₹999.',
    accent: 'Weekend Special',
  },
  {
    code: 'EXPRESS0',
    title: 'Zero Delivery Fee',
    subtitle: 'Enjoy priority 25-minute doorstep delivery tonight.',
    accent: 'Member Perk',
  },
];

const RECOMMENDED_DISHES = [
  {
    id: 4,
    name: 'Herb-Crusted Seared Medallions & Truffle Jus',
    tag: 'High Protein',
    price: '₹529',
    rating: '4.8',
    image: heroFeastImg,
  },
  {
    id: 5,
    name: 'Smoked Charcoal Makhani Bowl',
    tag: 'Comfort Classic',
    price: '₹369',
    rating: '4.9',
    image: dishBestsellerImg,
  },
  {
    id: 6,
    name: 'Truffle Parmigiano Artisanal Pasta',
    tag: 'Vegetarian',
    price: '₹389',
    rating: '4.7',
    image: dishArtisanImg,
  },
  {
    id: 7,
    name: 'Espresso Caramel Silk Tart',
    tag: 'Sweet Finish',
    price: '₹249',
    rating: '4.9',
    image: dishDessertImg,
  },
];

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="tv-home">
      {/* 1. Hero Section */}
      <section className="tv-hero">
        <div className="tv-hero__inner">
          <div className="tv-hero__text">
            <span className="tv-pill">Artisanal Kitchen &bull; Est. TasteVille</span>
            <h1>
              Crafted Over Flame, <span>Delivered Warm</span> to Your Table.
            </h1>
            <p>
              From copper-pot heritage curries to blistered wood-fired sourdough and
              velvety desserts—experience restaurant-grade dining at home.
            </p>
            <div className="tv-hero__cta-row">
              <button
                type="button"
                className="tv-home-btn tv-home-btn--primary"
                onClick={() => navigate('/menu')}
              >
                Explore Full Menu →
              </button>
              <button
                type="button"
                className="tv-home-btn tv-home-btn--outline"
                onClick={() => navigate('/offers')}
              >
                View Today’s Offers
              </button>
            </div>
          </div>

          <div className="tv-hero__media">
            <img
              src={heroFeastImg}
              alt="TasteVille signature wood-fired feast and herb-crusted platter"
              className="tv-hero__img"
            />
            <div className="tv-hero__float-card">
              <span className="tv-hero__float-label">Now Kitchen-Fresh</span>
              <strong>25–30 min Delivery</strong>
              <span>4.9 ★ (2.4k+ Reviews)</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Food Categories */}
      <section className="tv-section">
        <div className="tv-section__head">
          <div>
            <span className="tv-kicker">Curated Cravings</span>
            <h2>Explore Food Categories</h2>
          </div>
          <button type="button" className="tv-link-btn" onClick={() => navigate('/menu')}>
            Browse All Dishes →
          </button>
        </div>

        <div className="tv-categories-grid">
          {FOOD_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="tv-category-card"
              onClick={() => navigate(`/menu?category=${cat.id}`)}
            >
              <div className="tv-category-card__img-wrap">
                <img src={cat.image} alt={cat.name} loading="lazy" />
                <span className="tv-category-card__tag">{cat.tag}</span>
              </div>
              <div className="tv-category-card__body">
                <h3>{cat.name}</h3>
                <span>{cat.count}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Bestseller Section */}
      <section className="tv-section tv-section--tinted">
        <div className="tv-section__head">
          <div>
            <span className="tv-kicker">Most Loved</span>
            <h2>TasteVille Bestsellers</h2>
          </div>
          <button type="button" className="tv-link-btn" onClick={() => navigate('/menu')}>
            See Full Menu →
          </button>
        </div>

        <div className="tv-bestseller-grid">
          {BESTSELLERS.map((item) => (
            <article key={item.id} className="tv-dish-card">
              <div className="tv-dish-card__media">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="tv-dish-card__badge">{item.badge}</span>
                <span className="tv-dish-card__rating">★ {item.rating}</span>
              </div>
              <div className="tv-dish-card__body">
                <div className="tv-dish-card__meta">
                  <span>{item.category}</span>
                  <span>{item.prepTime}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="tv-dish-card__footer">
                  <strong className="tv-price">{item.price}</strong>
                  <button
                    type="button"
                    className="tv-card-btn"
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    View Dish
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Special Offers */}
      <section className="tv-section">
        <div className="tv-section__head">
          <div>
            <span className="tv-kicker">Exclusive Savings</span>
            <h2>Special Offers For You</h2>
          </div>
          <button type="button" className="tv-link-btn" onClick={() => navigate('/offers')}>
            All Coupons &amp; Deals →
          </button>
        </div>

        <div className="tv-offers-grid">
          {SPECIAL_OFFERS.map((offer) => (
            <div key={offer.code} className="tv-offer-card">
              <span className="tv-offer-card__accent">{offer.accent}</span>
              <h3>{offer.title}</h3>
              <p>{offer.subtitle}</p>
              <div className="tv-offer-card__bottom">
                <span className="tv-offer-code">CODE: {offer.code}</span>
                <button
                  type="button"
                  className="tv-offer-apply"
                  onClick={() => navigate('/offers')}
                >
                  Claim
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Promotional Banner */}
      <section className="tv-section tv-section--tight">
        <div className="tv-promo-banner">
          <div className="tv-promo-banner__content">
            <span className="tv-promo-banner__eyebrow">Chef’s Tasting Experience</span>
            <h2>Weekend Royal Feast Box — Serves 4</h2>
            <p>
              Includes Copper-Pot Butter Chicken, Saffron Biryani, Wood-Fired Garlic
              Flatbread, and two Molten Chocolate Lava Cakes at 20% off.
            </p>
            <div className="tv-promo-banner__actions">
              <button
                type="button"
                className="tv-home-btn tv-home-btn--primary"
                onClick={() => navigate('/menu')}
              >
                Order Feast Box
              </button>
              <button
                type="button"
                className="tv-home-btn tv-home-btn--light"
                onClick={() => navigate('/favourites')}
              >
                Save to Favourites
              </button>
            </div>
          </div>
          <div className="tv-promo-banner__visual">
            <img src={dishBestsellerImg} alt="Weekend Royal Feast Box" loading="lazy" />
          </div>
        </div>
      </section>

      {/* 6. Recommended Dishes */}
      <section className="tv-section">
        <div className="tv-section__head">
          <div>
            <span className="tv-kicker">Handpicked By Our Chefs</span>
            <h2>Recommended Dishes</h2>
          </div>
          <button type="button" className="tv-link-btn" onClick={() => navigate('/menu')}>
            Explore More →
          </button>
        </div>

        <div className="tv-recommended-grid">
          {RECOMMENDED_DISHES.map((dish) => (
            <article
              key={dish.id}
              className="tv-rec-card"
              onClick={() => navigate(`/product/${dish.id}`)}
            >
              <div className="tv-rec-card__img">
                <img src={dish.image} alt={dish.name} loading="lazy" />
              </div>
              <div className="tv-rec-card__body">
                <span className="tv-rec-card__tag">{dish.tag}</span>
                <h3>{dish.name}</h3>
                <div className="tv-rec-card__row">
                  <strong>{dish.price}</strong>
                  <span>★ {dish.rating}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Footer */}
      <Footer />
    </div>
  );
}

export default Home;
