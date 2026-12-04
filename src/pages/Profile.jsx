import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Profile.css';

function navigateTo(path, onNavigate) {
  if (typeof onNavigate === 'function') {
    onNavigate(path);
    return;
  }
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export default function Profile({ onNavigate }) {
  const {
    profile,
    updateProfile,
    addSavedAddress,
    removeSavedAddress,
    setDefaultAddress,
    orders,
    favourites,
  } = useCart();

  const [name, setName] = useState(profile.name || '');
  const [phone, setPhone] = useState(profile.phone || '');
  const [email, setEmail] = useState(profile.email || '');
  const [profileSavedMsg, setProfileSavedMsg] = useState('');

  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrText, setAddrText] = useState('');
  const [addrError, setAddrError] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    });
    setProfileSavedMsg('Profile details saved to LocalStorage!');
    window.setTimeout(() => setProfileSavedMsg(''), 3000);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    setAddrError('');
    if (addrText.trim().length < 8) {
      setAddrError('Please enter a complete address (at least 8 characters).');
      return;
    }
    addSavedAddress(addrLabel, addrText);
    setAddrText('');
  };

  return (
    <main className="tv-page tv-profile-page">
      <header className="tv-page-header">
        <div>
          <span className="tv-badge">Customer Account</span>
          <h1>My Profile</h1>
        </div>
        <div className="tv-profile-nav-btns">
          <button
            type="button"
            className="tv-btn tv-btn-outline"
            onClick={() => navigateTo('/my-orders', onNavigate)}
          >
            My Orders ({orders.length})
          </button>
          <button
            type="button"
            className="tv-btn tv-btn-outline"
            onClick={() => navigateTo('/favourites', onNavigate)}
          >
            Favourites ({favourites.length})
          </button>
        </div>
      </header>

      <div className="tv-profile-stats">
        <div className="tv-stat-card">
          <span className="tv-stat-num">{orders.length}</span>
          <span className="tv-stat-label">Total Orders</span>
        </div>
        <div className="tv-stat-card">
          <span className="tv-stat-num">{favourites.length}</span>
          <span className="tv-stat-label">Saved Favourites</span>
        </div>
        <div className="tv-stat-card">
          <span className="tv-stat-num">{profile.savedAddresses?.length || 0}</span>
          <span className="tv-stat-label">Saved Addresses</span>
        </div>
      </div>

      <div className="tv-profile-grid">
        <section className="tv-form-card" aria-label="Personal Information">
          <h2>Personal Information</h2>
          <form className="tv-profile-form" onSubmit={handleSaveProfile}>
            <label className="tv-field">
              <span>Full Name</span>
              <input
                type="text"
                className="tv-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label className="tv-field">
              <span>Phone Number</span>
              <input
                type="tel"
                className="tv-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>

            <label className="tv-field">
              <span>Email Address</span>
              <input
                type="email"
                className="tv-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            {profileSavedMsg && (
              <p className="tv-msg-success" role="status">
                {profileSavedMsg}
              </p>
            )}

            <button type="submit" className="tv-btn tv-btn-primary">
              Save Profile
            </button>
          </form>
        </section>

        <section className="tv-form-card" aria-label="Saved Addresses">
          <h2>Saved Addresses</h2>
          <div className="tv-addr-list">
            {(profile.savedAddresses || []).length === 0 ? (
              <p className="tv-no-custom">No saved addresses yet. Add one below!</p>
            ) : (
              profile.savedAddresses.map((addr) => (
                <article key={addr.id} className="tv-addr-item">
                  <div>
                    <div className="tv-addr-header">
                      <strong>{addr.label}</strong>
                      {addr.isDefault && <span className="tv-pill">Default</span>}
                    </div>
                    <p>{addr.address}</p>
                  </div>
                  <div className="tv-addr-actions">
                    {!addr.isDefault && (
                      <button
                        type="button"
                        className="tv-chip-btn"
                        onClick={() => setDefaultAddress(addr.id)}
                      >
                        Set Default
                      </button>
                    )}
                    <button
                      type="button"
                      className="tv-remove-btn"
                      onClick={() => removeSavedAddress(addr.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>

          <form className="tv-add-addr-form" onSubmit={handleAddAddress}>
            <h3>Add New Address</h3>
            <div className="tv-add-addr-row">
              <select
                className="tv-input tv-select-label"
                value={addrLabel}
                onChange={(e) => setAddrLabel(e.target.value)}
                aria-label="Address label"
              >
                <option value="Home">Home</option>
                <option value="Work">Work</option>
                <option value="Campus">Campus</option>
                <option value="Other">Other</option>
              </select>
              <input
                type="text"
                className="tv-input"
                value={addrText}
                onChange={(e) => setAddrText(e.target.value)}
                placeholder="Enter full street address & pincode"
              />
            </div>
            {addrError && (
              <p className="tv-msg-error" role="alert">
                {addrError}
              </p>
            )}
            <button type="submit" className="tv-btn tv-btn-secondary">
              + Add Address
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
