import React, { useState } from 'react';
import { Plus, Minus, Check } from 'lucide-react';
import { menuCategories } from '../data/menu.js';
import './MenuSection.css';

export default function MenuSection({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('drinks');
  const [addedItems, setAddedItems] = useState({});

  const handleAdd = (item) => {
    onAddToCart(item);
    setAddedItems(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => setAddedItems(prev => ({ ...prev, [item.id]: false })), 1200);
  };

  const activeItems = menuCategories.find(c => c.id === activeCategory)?.items || [];

  return (
    <section className="menu-section" id="menu">
      <div className="menu-section__inner">
        <div className="menu-section__header">
          <p className="menu-section__eyebrow">What We Serve</p>
          <h2 className="menu-section__title">Our Menu</h2>
          <p className="menu-section__desc">
            Crafted with care, served with warmth. Everything on our menu is made in-house daily.
          </p>
        </div>

        <div className="menu-section__tabs">
          {menuCategories.map(cat => (
            <button
              key={cat.id}
              className={`menu-section__tab ${activeCategory === cat.id ? 'menu-section__tab--active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        <div className="menu-section__grid">
          {activeItems.map((item, i) => (
            <div
              key={item.id}
              className="menu-card"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {item.tag && <span className="menu-card__tag">{item.tag}</span>}
              {item.popular && !item.tag && (
                <span className="menu-card__tag menu-card__tag--popular">Popular</span>
              )}
              <div className="menu-card__body">
                <h3 className="menu-card__name">{item.name}</h3>
                <p className="menu-card__desc">{item.description}</p>
              </div>
              <div className="menu-card__footer">
                <span className="menu-card__price">${item.price.toFixed(2)}</span>
                <button
                  className={`menu-card__add ${addedItems[item.id] ? 'menu-card__add--done' : ''}`}
                  onClick={() => handleAdd(item)}
                >
                  {addedItems[item.id] ? <Check size={16} /> : <Plus size={16} />}
                  {addedItems[item.id] ? 'Added' : 'Add'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
