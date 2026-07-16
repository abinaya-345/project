# FreshBite — Food Ordering Website

A complete, responsive food ordering website built with **HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no backend. All data is stored in JavaScript arrays and `LocalStorage`.

Built as a **Web Development Internship** project.

---

## Project Description

FreshBite is a modern food delivery web application that lets users browse restaurants, explore a 20+ item menu, view product details, add items to a cart, apply coupons, and place orders. It includes simulated authentication, a user profile with order history and wishlist, dark mode, and polished animations — all running entirely in the browser.

---

## Tech Stack

- **HTML5** — semantic, accessible markup
- **CSS3** — custom properties, grid/flex layouts, responsive design
- **Vanilla JavaScript (ES Modules)** — no frameworks, no libraries
- **LocalStorage** — cart, wishlist, users, orders, theme, reviews
- **Google Fonts (Poppins)** — typography
- **Pexels** — placeholder food photography

---

## Features

### Pages
1. **Home** — sticky navbar, hero, search, restaurant categories, featured restaurants, popular dishes, offers, testimonials, footer
2. **Restaurant Listing** — cards with image, rating, delivery time, cuisine; filters, search, sorting
3. **Menu** — 20+ dishes with image, name, price, category, rating, veg/non-veg, add-to-cart; category filter, veg filter, search, sort
4. **Product Details** — image, description, ingredients, calories, price, rating, quantity selector, add to cart, customer reviews
5. **Shopping Cart** — increase/decrease quantity, remove item, subtotal, delivery charge, discount, grand total, empty cart, coupon codes
6. **Checkout** — validated form (name, mobile, address, landmark, pincode, payment, delivery time), order placement with generated Order ID, success modal
7. **Login / Register** — simulated auth via LocalStorage
8. **User Profile** — name, saved address, previous orders, wishlist
9. **Wishlist** — add/remove products
10. **About Us** — mission, vision, team members, company story
11. **Contact** — Google Map embed, contact form, email, phone, address

### Bonus Features
- 🌙 Dark mode toggle (persisted)
- 🎟️ Coupon codes (`FRESH50`, `FREEDEL`, `WELCOME125`)
- ⏱️ Delivery timer display
- 🔎 Food category filter & search
- ↕️ Sorting (rating, price, name)
- ⭐ Reviews on product pages
- 💖 Favorite / wishlist button
- ⏳ Loading animation
- ⬆️ Scroll-to-top button
- ✨ Fade-in scroll reveals, hover effects, button & card animations

### JavaScript Features
- Cart, Product, and Restaurant arrays
- LocalStorage persistence
- Search, filter, and sort functions
- Price calculation with delivery & discounts
- Quantity update logic
- Wishlist management
- Checkout form validation
- Simulated authentication

---

## Folder Structure

```
FreshBite/
│
├── index.html
├── restaurants.html
├── menu.html
├── product.html
├── cart.html
├── checkout.html
├── login.html
├── account.html
├── wishlist.html
├── about.html
├── contact.html
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
│
├── js/
│   ├── app.js
│   ├── data.js
│   ├── cart.js
│   ├── login.js
│   ├── checkout.js
│   └── wishlist.js
│
└── README.md
```

---

## Installation & Setup

### Option A — Run with Vite (recommended)

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (e.g. http://localhost:5173)
```

### Option B — Build for production

```bash
npm install
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

### Option C — Open as static files

Because the project uses ES modules, serve the folder with any static server (opening `index.html` directly via `file://` won't work due to module CORS rules):

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## Theme

| Token        | Value     |
|--------------|-----------|
| Warm Orange  | `#FF6B35` |
| Cream        | `#FFF8F0` |
| Dark Brown   | `#2D1B12` |

Typography: **Poppins** (Google Fonts).

---

## Coupon Codes

| Code        | Benefit                     |
|-------------|-----------------------------|
| `FRESH50`   | 50% off (max ₹100)          |
| `FREEDEL`   | Free delivery               |
| `WELCOME125`| ₹125 off                    |

---

## Notes

- No backend or database — all data lives in the browser via `LocalStorage`.
- Authentication is **simulated** (passwords stored in plain text in LocalStorage for demo purposes only — not for production).
- Food images are loaded from Pexels placeholder URLs.
- Fully mobile-first responsive across phone, tablet, and desktop.

---

© 2024 FreshBite. Built for a Web Development Internship task.
