# Sachika Luxe — Premium E-Commerce Storefront

Sachika Luxe is a state-of-the-art, responsive React e-commerce application. It delivers a premium shopping experience featuring a glassmorphic design system, smooth micro-animations, full-screen mobile navigation overlays, state persistence, checkout authorization layers, and a floating AI Assistant guide.

---

## 🌟 Key Features

### 💻 Elite Visual Aesthetics & Responsiveness
- **Glassmorphic Glass System:** Subtle background blurs (`backdrop-blur-md`), elegant border shadows, and modern typography curated using the *Outfit*, *Jakarta Sans*, and *Playfair Display* Google Fonts.
- **Dynamic Dark/Light Mode:** Full-app theme toggle with seamless background and text transitions.
- **Adaptive Mobile Layout:** 
  - Centered brand logo on mobile devices.
  - Hamburger menu trigger on the top-left corner.
  - Collapsible Search trigger on the top-right corner that slides open a clean search panel.
  - Opaque full-screen mobile menu overlay that hides underlying page clutter.

### 🛡️ Authentication & Authorization Modals
- **Mock DB Registry:** Simulated account database with login state persistent across page refreshes via `localStorage`.
- **VIP Accounts:** Automatically pre-registers test accounts loaded with custom tiers:
  - **VIP Admin:** `admin@luxe.com` | `password123`
  - **VIP Guest:** `guest@luxe.com` | `password123`
- **Dynamic Password Strength Meter:** Visual gauge reflecting complexity (weak, medium, strong) on signup.
- **Auth Guards:** Disables guest checkouts inside the cart drawer, notifying the user of loyalty VIP perks and triggering the sign-in modal.

### 🤖 Floating AI Assistant Guide
- **Interactive Chat Widget:** Floating bubble in the bottom-right corner with a pulsing notification indicator.
- **Contextual Responses:** Answers questions about shipping, returns, brand identity, and membership tiers.
- **Live Catalog Access:** Queries Redux state and outputs real-time, in-stock popular product recommendations.
- **Safety Boundary Filters:** Scans incoming chat text for adult/inappropriate keywords and intercepts them with a polite, professional boundary.

---

## 🛠️ Technology Stack

- **Framework:** React 19 + Vite (HMR enabled)
- **Styling:** Tailwind CSS v4 + Vanilla CSS Variables
- **Icons:** Lucide React
- **State Management:** Redux Toolkit
  - `authSlice.js` — Handles user logins, tier flags, mock latency loaders, and localStorage sync.
  - `productsSlice.js` — Coordinates async product fetches, filtering, and searches.
  - `themeSlice.js` — Controls light/dark state transitions.
  - `uiSlice.js` — Tracks toggle visibility for the Cart drawer, Wishlist drawer, Auth modal, and Mobile Full-Screen menu.
  - `cartSlice.js` — Manages bag counts and additions.
  - `wishlistSlice.js` — Manages wishlisted favorites.

---

## 📂 Project Structure

```bash
api-fetch/
├── public/                # Static assets & icons
├── src/
│   ├── assets/            # Embedded branding media
│   ├── components/        # UI Modules
│   │   ├── AuthModal.jsx        # SignUp/LogIn popup and password meter
│   │   ├── CartDrawer.jsx       # Checkout drawer & Guest auth checks
│   │   ├── Chatbot.jsx          # Floating AI guide and queries parser
│   │   ├── FilterBar.jsx        # Categories scroll list & Sort dropdowns
│   │   ├── MobileMenu.jsx       # Full-screen mobile navigation drawer
│   │   ├── Navbar.jsx           # Main sticky navigation glass bar
│   │   ├── ProductCard.jsx      # Product grid card component
│   │   ├── ProductModal.jsx     # Detail view overlay for inventory items
│   │   └── WishlistDrawer.jsx   # Favorites drawer sidebar
│   ├── redux/             # Redux Slices & Store Configuration
│   ├── App.jsx            # Application Root entry
│   ├── index.css          # Theme configs, animations, and keyframes
│   └── main.jsx           # React bootstrapping entry point
├── package.json           # Scripts & Dependencies
└── vite.config.js         # Bundler Configuration
```

---

## 🚀 Getting Started

### 1. Install Dependencies
Clone the repository and install packages using your package manager:
```bash
npm install
```

### 2. Start Development Server
Launch the local Hot-Module-Replacement development server:
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### 3. Build for Production
Bundle and optimize all code into the `dist/` directory:
```bash
npm run build
```

### 4. Preview Production Build
Serve the production bundle locally:
```bash
npm run preview
```
