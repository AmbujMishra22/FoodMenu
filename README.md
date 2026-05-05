# 🍔 FastBite – Food Delivery Website

A fully responsive, frontend-focused food delivery website built as a capstone project for the Grow Grid curriculum.

---

## 🚀 Live Demo

> Deploy to GitHub Pages or Vercel (see deployment steps below)

---

## 📋 Project Overview

**Objective:** Build a responsive frontend for a food delivery service where users can browse restaurants, view menus, and add items to a cart.

**Tech Stack:**
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Styling:** CSS Custom Properties, Flexbox, CSS Grid, Media Queries (Mobile-First)
- **Fonts:** Google Fonts (Syne + DM Sans)
- **Icons:** Font Awesome 6
- **Deployment:** GitHub Pages / Vercel

---

## 📁 File Structure

```
/food-delivery-website
├── index.html              ← Main HTML page
├── styles/
│   └── main.css            ← All styles (variables, layout, components)
├── scripts/
│   └── app.js              ← JavaScript logic (modal, cart, interactions)
├── images/                 ← Store local food/restaurant images (optional)
└── README.md               ← This file
```

---

## ✅ Features

| Feature | Description |
|---|---|
| 🧭 Responsive Navbar | Fixed header with mobile hamburger menu |
| 🦸 Hero Section | Full-width promo banner with CTA button and floating badges |
| 🏷️ Deals Section | Highlighted daily deals with tags |
| 🏪 Restaurant Grid | 6 restaurant cards with hover effects and images |
| 📋 Menu Modal | Popup with full menu for each restaurant |
| 🛒 Cart Sidebar | Slide-in panel with add/remove, quantity control, and total |
| 💬 Toast Notifications | Non-blocking item-added feedback |
| 📱 Mobile-First | Fully responsive from 320px to 1440px+ |

---

## 🛠️ Setup & Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/food-delivery-website.git

# 2. Navigate into the project folder
cd food-delivery-website

# 3. Open index.html in your browser
#    Option A – just double click index.html
#    Option B – use VS Code Live Server extension
```

> **No build tools or npm required** – this is pure HTML/CSS/JS.

---

## 🌐 Deploy to GitHub Pages

1. Push your code to a GitHub repository named `food-delivery-website`
2. Go to **Settings → Pages**
3. Under **Source**, select `main` branch and `/ (root)` folder
4. Click **Save**
5. Visit: `https://YOUR_USERNAME.github.io/food-delivery-website`

---

## 🚀 Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **New Project** → Import your repo
3. Leave all settings as default → Click **Deploy**
4. Your site is live in ~30 seconds!

---

## 🎨 Design Decisions

- **Dark theme** with amber/orange accent (`#f5a623`) for an appetizing, modern feel
- **Syne** display font (geometric, bold) paired with **DM Sans** (clean body text)
- **CSS Custom Properties** for consistent theming across all components
- **Mobile-first** breakpoints: base → 600px (tablet) → 900px (desktop)
- **CSS-only animations** (no dependencies) for floating badges, card hovers, modal slide-up

---

## 📸 Screenshots

> Add screenshots here after deployment

---

## 📚 What You'll Learn

- Semantic HTML5 structure
- CSS Grid & Flexbox for responsive layouts
- CSS Custom Properties (variables)
- Mobile-first media queries
- DOM manipulation with Vanilla JS
- Event delegation patterns
- State management (cart array)
- Accessible markup (aria-label, role, aria-modal)

---

## 🙌 Credits

Built as part of the **Grow Grid** Frontend Development Capstone.

Images via [Unsplash](https://unsplash.com).  
Icons via [Font Awesome](https://fontawesome.com).  
Fonts via [Google Fonts](https://fonts.google.com).
