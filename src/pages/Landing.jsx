import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TasteVilleLogo } from '../assets/TasteVilleLogo';
import heroFeastImg from '../assets/hero-feast.jpg';
import './Landing.css';

export function Landing() {
  const navigate = useNavigate();

  return (
    <main className="tv-landing">
      <div
        className="tv-landing__bg"
        style={{ backgroundImage: `url(${heroFeastImg})` }}
        aria-hidden="true"
      />
      <div className="tv-landing__overlay" aria-hidden="true" />

      <div className="tv-landing__content">
        <div className="tv-landing__brand tv-reveal tv-reveal--1">
          <TasteVilleLogo variant="light" size="lg" showTagline />
        </div>

        <p className="tv-landing__eyebrow tv-reveal tv-reveal--2">
          Wood-Fired Craft &bull; Signature Spices &bull; Artisanal Dining
        </p>

        <h1 className="tv-landing__headline tv-reveal tv-reveal--3">
          Where Every Bite Tells a Story.
        </h1>

        <p className="tv-landing__tagline tv-reveal tv-reveal--4">
          Discover flavours. Create memories.
        </p>

        <div className="tv-landing__actions tv-reveal tv-reveal--5">
          <button
            type="button"
            className="tv-btn tv-btn--primary"
            onClick={() => navigate('/menu')}
          >
            Explore Our Menu
            <span aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            className="tv-btn tv-btn--secondary"
            onClick={() => navigate('/home')}
          >
            Discover TasteVille
          </button>
        </div>

        <div className="tv-landing__highlights tv-reveal tv-reveal--6">
          <div className="tv-landing__stat">
            <strong>4.9 ★</strong>
            <span>Guest Rating</span>
          </div>
          <div className="tv-landing__divider" aria-hidden="true" />
          <div className="tv-landing__stat">
            <strong>25 min</strong>
            <span>Fresh Delivery</span>
          </div>
          <div className="tv-landing__divider" aria-hidden="true" />
          <div className="tv-landing__stat">
            <strong>100%</strong>
            <span>Chef-Crafted</span>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Landing;
