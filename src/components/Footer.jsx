import React from 'react';
import { Link } from 'react-router-dom';
import { TasteVilleLogo } from '../assets/TasteVilleLogo';
import './Footer.css';

export function Footer() {
  return (
    <footer id="tv-contact" className="tv-footer">
      <div className="tv-footer__inner">
        <div className="tv-footer__brand">
          <TasteVilleLogo variant="light" size="md" showTagline />
          <p className="tv-footer__desc">
            Where Every Bite Tells a Story. Handcrafted culinary creations made with
            farm-fresh ingredients, bold spices, and warm hospitality.
          </p>
          <div className="tv-footer__hours">
            <span>Open Daily: 11:00 AM – 11:30 PM</span>
            <span>Express Delivery in 25–35 mins</span>
          </div>
        </div>

        <div className="tv-footer__col">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/menu">Explore Menu</Link></li>
            <li><Link to="/offers">Special Offers</Link></li>
            <li><Link to="/favourites">Favourites</Link></li>
          </ul>
        </div>

        <div className="tv-footer__col">
          <h4>Your Account</h4>
          <ul>
            <li><Link to="/orders">My Orders</Link></li>
            <li><Link to="/cart">My Cart</Link></li>
            <li><Link to="/profile">My Profile</Link></li>
            <li><Link to="/checkout">Checkout</Link></li>
          </ul>
        </div>

        <div className="tv-footer__col">
          <h4>Contact Us</h4>
          <ul className="tv-footer__contact">
            <li>42 Spice Market Avenue, Culinary District</li>
            <li>hello@tasteville.kitchen</li>
            <li>+91 98765 43210</li>
          </ul>
        </div>
      </div>

      <div className="tv-footer__bottom">
        <p>© {new Date().getFullYear()} TasteVille Artisanal Kitchen. All rights reserved.</p>
        <p className="tv-footer__motto">Discover flavours. Create memories.</p>
      </div>
    </footer>
  );
}

export default Footer;
