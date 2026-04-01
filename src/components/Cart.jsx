import React, { useState } from 'react';
import { X, Minus, Plus, ShoppingBag, CheckCircle } from 'lucide-react';
import './Cart.css';

export default function Cart({ items, onClose, onUpdateQuantity, onClearCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', time: 'asap', notes: '' });

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const subtotal = total;
  const tax = total * 0.085;
  const grand = subtotal + tax;

  const handleOrder = () => {
    if (!form.name || !form.email) return;
    setOrderPlaced(true);
    setTimeout(() => {
      setOrderPlaced(false);
      onClearCart();
      onClose();
    }, 3000);
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-panel" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <div>
            <h2 className="cart-title">Your Order</h2>
            {items.length > 0 && (
              <p className="cart-count">{items.reduce((s, i) => s + i.qty, 0)} item{items.reduce((s, i) => s + i.qty, 0) !== 1 ? 's' : ''}</p>
            )}
          </div>
          <button className="cart-close" onClick={onClose}><X size={20} /></button>
        </div>

        {orderPlaced ? (
          <div className="cart-success fade-in">
            <CheckCircle size={52} color="var(--success)" />
            <h3>Order Confirmed!</h3>
            <p>Thank you, {form.name}! We'll have your order ready soon.</p>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={48} color="var(--border)" />
            <h3>Your cart is empty</h3>
            <p>Add items from our menu to get started.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item__info">
                    <span className="cart-item__name">{item.name}</span>
                    <span className="cart-item__price">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                  <div className="cart-item__controls">
                    <button onClick={() => onUpdateQuantity(item.id, item.qty - 1)}><Minus size={14} /></button>
                    <span>{item.qty}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.qty + 1)}><Plus size={14} /></button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="cart-summary__row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Tax (8.5%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="cart-summary__row cart-summary__row--total">
                <span>Total</span>
                <span>${grand.toFixed(2)}</span>
              </div>
            </div>

            <div className="cart-form">
              <h4 className="cart-form__title">Pickup Details</h4>
              <input
                className="cart-input"
                placeholder="Your name *"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              />
              <input
                className="cart-input"
                type="email"
                placeholder="Email address *"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              />
              <select
                className="cart-input"
                value={form.time}
                onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
              >
                <option value="asap">ASAP (~15 min)</option>
                <option value="30">In 30 minutes</option>
                <option value="60">In 1 hour</option>
              </select>
              <textarea
                className="cart-input cart-textarea"
                placeholder="Special requests (optional)"
                value={form.notes}
                onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                rows={3}
              />
              <button
                className="cart-submit"
                onClick={handleOrder}
                disabled={!form.name || !form.email}
              >
                Place Order · ${grand.toFixed(2)}
              </button>
              <p className="cart-note">Pay at pickup · 2330 Pleasant Grove Blvd, Roseville</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
