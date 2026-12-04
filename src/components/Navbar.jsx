import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { TasteVilleLogo } from '../assets/TasteVilleLogo';
import './Navbar.css';

const MENU_ITEMS = [
  { label: 'Home', path: '/home', icon: 'home' },
  { label: 'Explore Menu', path: '/menu', icon: 'menu' },
  { label: 'My Orders', path: '/orders', icon: 'orders' },
  { label: 'Offers', path: '/offers', icon: 'offers' },
  { label: 'Favourites', path: '/favourites', icon: 'favourites' },
  { label: 'My Profile', path: '/profile', icon: 'profile' },
  { label: 'Contact Us', path: '/home#contact', icon: 'contact' },
];

export function Navbar({ cartCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (path) => {
    setMenuOpen(false);
    if (path === '/home#contact') {
      if (location.pathname !== '/home') {
        navigate('/home');
        setTimeout(() => {
          document.getElementById('tv-contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById('tv-contact')?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(path);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMenuOpen(false);
    navigate(trimmed ? `/menu?search=${encodeURIComponent(trimmed)}` : '/menu');
    setSearchQuery('');
  };

  return (
    <>
      <header className={`tv-navbar ${scrolled ? 'tv-navbar--scrolled' : ''}`}>
        <div className="tv-navbar__inner">
          <div className="tv-navbar__left">
            <button
              type="button"
              className={`tv-icon-btn tv-hamburger ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="tv-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="tv-hamburger__line" />
              <span className="tv-hamburger__line" />
              <span className="tv-hamburger__line" />
            </button>

            <a
              href="/home"
              className="tv-navbar__brand"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('/home');
              }}
              aria-label="TasteVille Home"
            >
              <TasteVilleLogo variant="dark" size="sm" />
            </a>
          </div>

          <nav className="tv-navbar__desktop-links" aria-label="Primary navigation">
            <button
              type="button"
              className={`tv-nav-link ${location.pathname === '/home' ? 'is-active' : ''}`}
              onClick={() => handleNavigate('/home')}
            >
              Home
            </button>
            <button
              type="button"
              className={`tv-nav-link ${location.pathname === '/menu' ? 'is-active' : ''}`}
              onClick={() => handleNavigate('/menu')}
            >
              Explore Menu
            </button>
            <button
              type="button"
              className={`tv-nav-link ${location.pathname === '/offers' ? 'is-active' : ''}`}
              onClick={() => handleNavigate('/offers')}
            >
              Offers
            </button>
            <button
              type="button"
              className={`tv-nav-link ${location.pathname === '/orders' ? 'is-active' : ''}`}
              onClick={() => handleNavigate('/orders')}
            >
              My Orders
            </button>
          </nav>

          <div className="tv-navbar__actions">
            <button
              type="button"
              className="tv-icon-btn"
              aria-label="Search dishes"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <button
              type="button"
              className="tv-icon-btn tv-cart-btn"
              aria-label="View cart"
              onClick={() => handleNavigate('/cart')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {cartCount > 0 && <span className="tv-cart-badge">{cartCount}</span>}
            </button>

            <button
              type="button"
              className="tv-icon-btn tv-profile-btn"
              aria-label="My profile"
              onClick={() => handleNavigate('/profile')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
          </div>
        </div>

        {searchOpen && (
          <form className="tv-search-bar" onSubmit={handleSearchSubmit}>
            <div className="tv-search-bar__inner">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search signature dishes, biryani, wood-fired pizza..."
                aria-label="Search menu items"
                autoFocus
              />
              <button type="submit" className="tv-search-bar__submit">
                Search
              </button>
            </div>
          </form>
        )}
      </header>

      {/* Backdrop & Slide-out Hamburger Drawer */}
      <div
        className={`tv-drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />

      <aside
        id="tv-drawer"
        className={`tv-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        aria-label="Main menu"
      >
        <div className="tv-drawer__header">
          <TasteVilleLogo variant="light" size="sm" showTagline />
          <button
            type="button"
            className="tv-drawer__close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
        </div>

        <ul className="tv-drawer__list">
          {MENU_ITEMS.map((item) => {
            const isActive =
              item.path === location.pathname ||
              (item.path === '/home' && location.pathname === '/home' && !location.hash);
            return (
              <li key={item.label}>
                <button
                  type="button"
                  className={`tv-drawer__item ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleNavigate(item.path)}
                >
                  <span className="tv-drawer__dot" />
                  <span>{item.label}</span>
                  <span className="tv-drawer__arrow">→</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="tv-drawer__footer">
          <p className="tv-drawer__tagline">Where Every Bite Tells a Story.</p>
          <button
            type="button"
            className="tv-drawer__cta"
            onClick={() => handleNavigate('/menu')}
          >
            Order Fresh Now
          </button>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
