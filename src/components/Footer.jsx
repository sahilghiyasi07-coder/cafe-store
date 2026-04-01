import React from 'react';
import './Footer.css';

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-mark">MJ</span>
            <div>
              <div className="footer__logo-name">MoJoe's Cafe</div>
              <div className="footer__logo-sub">Roseville, California</div>
            </div>
          </div>
          <p className="footer__tagline">
            Good coffee. Great mornings.<br />
            Women-owned & community-rooted.
          </p>
          <div className="footer__social">
            <a href="https://mojoesroseville.com" target="_blank" rel="noopener noreferrer" aria-label="Website">🌐</a>
            <a href="tel:9167424729" aria-label="Call us">📞</a>
            <a href="https://maps.google.com/?q=2330+Pleasant+Grove+Blvd+Roseville+CA" target="_blank" rel="noopener noreferrer" aria-label="Directions">📍</a>
          </div>
        </div>

        <div className="footer__links-group">
          <h4>Navigate</h4>
          <button onClick={() => scrollTo('hero')}>Home</button>
          <button onClick={() => scrollTo('menu')}>Menu</button>
          <button onClick={() => scrollTo('about')}>About Us</button>
          <button onClick={() => scrollTo('location')}>Visit Us</button>
        </div>

        <div className="footer__links-group">
          <h4>Order</h4>
          <button onClick={() => scrollTo('menu')}>Order Online</button>
          <a href="https://doordash.com" target="_blank" rel="noopener noreferrer">DoorDash Delivery</a>
          <a href="tel:9167424729">Call to Order</a>
        </div>

        <div className="footer__links-group">
          <h4>Visit</h4>
          <p>2330 Pleasant Grove Blvd<br />Roseville, CA 95747</p>
          <p style={{ marginTop: '0.5rem' }}>Mon–Fri: 6 AM – 9 PM<br />Sat: 7 AM – 9 PM<br />Sun: 7 AM – 8 PM</p>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} MoJoe's Cafe. All rights reserved.</span>
        <span>Made with ☕ in Roseville, CA</span>
      </div>
    </footer>
  );
}
