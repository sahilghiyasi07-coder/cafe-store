import React from 'react';
import { ArrowDown, Star } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const scrollToMenu = () => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="hero">
      <div className="hero__bg-pattern" />
      <div className="hero__content">
        <div className="hero__badge fade-up" style={{ animationDelay: '0.1s' }}>
          <Star size={12} fill="currentColor" />
          <span>4.5 · 378 reviews · Women-Owned</span>
        </div>

        <h1 className="hero__title fade-up" style={{ animationDelay: '0.2s' }}>
          Good Coffee.<br />
          <em>Great Mornings.</em>
        </h1>

        <p className="hero__sub fade-up" style={{ animationDelay: '0.3s' }}>
          Handcrafted drinks, housemade crepes & sandwiches.<br />
          Order online for pickup or dine in with us in Roseville.
        </p>

        <div className="hero__actions fade-up" style={{ animationDelay: '0.4s' }}>
          <button className="hero__cta" onClick={scrollToMenu}>Order Now</button>
          <button className="hero__cta-ghost" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
            Learn More
          </button>
        </div>

        <div className="hero__pills fade-up" style={{ animationDelay: '0.5s' }}>
          <span className="hero__pill">☕ Specialty Coffee</span>
          <span className="hero__pill">🥐 Housemade Crepes</span>
          <span className="hero__pill">🥗 Fresh Lunch</span>
          <span className="hero__pill">🚗 Pickup Available</span>
        </div>
      </div>

      <div className="hero__scroll-hint" onClick={scrollToMenu}>
        <ArrowDown size={18} />
      </div>
    </section>
  );
}
