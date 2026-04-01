import React from 'react';
import { MapPin, Phone, Clock, Globe } from 'lucide-react';
import './Location.css';

const hours = [
  { day: 'Monday', time: '6:00 AM – 9:00 PM' },
  { day: 'Tuesday', time: '6:00 AM – 9:00 PM' },
  { day: 'Wednesday', time: '6:00 AM – 9:00 PM' },
  { day: 'Thursday', time: '6:00 AM – 9:00 PM' },
  { day: 'Friday', time: '6:00 AM – 9:00 PM' },
  { day: 'Saturday', time: '7:00 AM – 9:00 PM' },
  { day: 'Sunday', time: '7:00 AM – 8:00 PM' },
];

const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

export default function Location() {
  return (
    <section className="location" id="location">
      <div className="location__inner">
        <div className="location__header">
          <p className="location__eyebrow">Come See Us</p>
          <h2 className="location__title">Find Us in Roseville</h2>
        </div>

        <div className="location__grid">
          <div className="location__info">
            <div className="location__card">
              <div className="location__card-icon"><MapPin size={18} /></div>
              <div>
                <div className="location__card-label">Address</div>
                <div className="location__card-value">2330 Pleasant Grove Blvd<br />Roseville, CA 95747</div>
                <a
                  href="https://maps.google.com/?q=2330+Pleasant+Grove+Blvd+Roseville+CA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location__link"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            <div className="location__card">
              <div className="location__card-icon"><Phone size={18} /></div>
              <div>
                <div className="location__card-label">Phone</div>
                <a href="tel:9167424729" className="location__card-value location__link-inline">
                  (916) 742-4729
                </a>
              </div>
            </div>

            <div className="location__card">
              <div className="location__card-icon"><Globe size={18} /></div>
              <div>
                <div className="location__card-label">Website</div>
                <a
                  href="https://mojoesroseville.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location__card-value location__link-inline"
                >
                  mojoesroseville.com
                </a>
              </div>
            </div>

            <div className="location__options">
              <span>🪑 Dine-in</span>
              <span>📦 Takeout</span>
              <span>🛵 Delivery</span>
              <span>☀️ Patio</span>
            </div>
          </div>

          <div className="location__hours">
            <div className="location__hours-head">
              <Clock size={16} />
              <h3>Hours</h3>
            </div>
            <div className="location__hours-list">
              {hours.map(({ day, time }) => (
                <div key={day} className={`location__hour-row ${day === today ? 'location__hour-row--today' : ''}`}>
                  <span className="location__hour-day">{day}</span>
                  <span className="location__hour-time">{time}</span>
                  {day === today && <span className="location__hour-badge">Today</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
