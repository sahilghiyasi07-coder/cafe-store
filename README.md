# MoJoe's Cafe — Website

A modern, minimalist ordering website for MoJoe's Cafe in Roseville, CA.

## Tech Stack

- **React 18** — UI components
- **Vite 5** — Lightning-fast dev server & build tool
- **Lucide React** — Icon library
- **Google Fonts** — Cormorant Garamond (display) + DM Sans (body)

## Getting Started

### Prerequisites
- Node.js 18+ installed

### Install & Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Features

- 🛒 **Online Ordering** — Add items to cart, fill out pickup details, place order
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- ☕ **Full Menu** — Drinks, Breakfast, Lunch, and Sweets categories
- 🗺️ **Location & Hours** — Interactive hours display with today highlighted
- ✨ **Smooth Animations** — Fade-up transitions and micro-interactions
- 🎨 **Minimalist White Design** — Clean, editorial aesthetic with warm accents

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .css
│   ├── Hero.jsx / .css
│   ├── MenuSection.jsx / .css
│   ├── Cart.jsx / .css
│   ├── About.jsx / .css
│   ├── Location.jsx / .css
│   └── Footer.jsx / .css
├── data/
│   └── menu.js
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

- **Menu items**: Edit `src/data/menu.js`
- **Colors / theme**: Edit CSS variables in `src/index.css`
- **Hours**: Edit the `hours` array in `src/components/Location.jsx`
- **Fonts**: Change Google Fonts import in `index.html`

## Business Info

- **Address**: 2330 Pleasant Grove Blvd, Roseville, CA 95747
- **Phone**: (916) 742-4729
- **Website**: mojoesroseville.com
- **Hours**: Mon–Fri 6 AM–9 PM · Sat 7 AM–9 PM · Sun 7 AM–8 PM
# cafe-store
