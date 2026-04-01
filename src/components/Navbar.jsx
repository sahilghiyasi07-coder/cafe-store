import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ cartCount, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <div className="navbar__logo" onClick={() => scrollTo('hero')}>
          <span className="navbar__logo-mark">MJ</span>
          <div>
            <div className="navbar__logo-name">MoJoe's</div>
            <div className="navbar__logo-sub">Cafe · Roseville</div>
          </div>
        </div>

        <nav className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
          <button onClick={() => scrollTo('menu')}>Menu</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <button onClick={() => scrollTo('location')}>Visit</button>
          <button className="navbar__order-btn" onClick={() => scrollTo('menu')}>Order Now</button>
        </nav>

        <div className="navbar__actions">
          <button className="navbar__cart" onClick={onCartClick}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="navbar__cart-badge">{cartCount}</span>}
          </button>
          <button className="navbar__hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
