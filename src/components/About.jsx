import React from 'react';
import { Heart, Award, Coffee, Users } from 'lucide-react';
import './About.css';

const stats = [
  { icon: Coffee, label: 'Drinks on Menu', value: '30+' },
  { icon: Award, label: 'Google Rating', value: '4.5★' },
  { icon: Users, label: 'Happy Guests', value: '378+' },
  { icon: Heart, label: 'Women-Owned', value: '100%' },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__inner">
        <div className="about__left">
          <p className="about__eyebrow">Our Story</p>
          <h2 className="about__title">
            More than coffee.<br />
            <em>A community.</em>
          </h2>
          <p className="about__text">
            MoJoe's Cafe was born from a simple idea: that your neighborhood cafe should feel like home. 
            Located in Roseville, we pour passion into every cup — from our honey lavender lattes to 
            our housemade crepes and freshly pressed sandwiches.
          </p>
          <p className="about__text">
            As a women-owned business, we believe in creating a space where everyone belongs — 
            whether you're catching up with a friend, working on your next big idea, or just 
            escaping the routine with a perfect cortado.
          </p>
          <div className="about__tags">
            <span>Women-Owned</span>
            <span>Community-Rooted</span>
            <span>Locally Loved</span>
          </div>
        </div>

        <div className="about__right">
          <div className="about__stats">
            {stats.map(({ icon: Icon, label, value }) => (
              <div className="about__stat" key={label}>
                <div className="about__stat-icon">
                  <Icon size={20} />
                </div>
                <div className="about__stat-value">{value}</div>
                <div className="about__stat-label">{label}</div>
              </div>
            ))}
          </div>
          <div className="about__review">
            <div className="about__review-stars">★★★★★</div>
            <p className="about__review-text">
              "You can't go wrong with a honey lavender latte here. 
              Would definitely come back again and recommend visiting with a friend."
            </p>
            <span className="about__review-author">— Sarah, Local Guide</span>
          </div>
        </div>
      </div>
    </section>
  );
}
