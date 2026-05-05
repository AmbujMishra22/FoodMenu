/* ===================================================
   FastBite – app.js
   Handles: Navbar, Modal, Cart, Interactivity
=================================================== */

"use strict";

/* --------------------------------------------------
   DATA – Restaurant Menus
-------------------------------------------------- */
const menuData = {
  "burger-shack": {
    name: "Burger Shack",
    items: [
      { id: "bs1", name: "Classic Burger",        price: 8.99,  desc: "Beef patty, lettuce, tomato, special sauce" },
      { id: "bs2", name: "Double Smash Burger",   price: 11.99, desc: "Two smashed patties, American cheese, pickles" },
      { id: "bs3", name: "BBQ Bacon Burger",      price: 13.49, desc: "Crispy bacon, BBQ sauce, cheddar, onion rings" },
      { id: "bs4", name: "Veggie Burger",         price: 9.49,  desc: "Black bean patty, avocado, sriracha mayo" },
      { id: "bs5", name: "Loaded Fries",          price: 5.99,  desc: "Crispy fries with cheese sauce and jalapeños" },
      { id: "bs6", name: "Chocolate Milkshake",   price: 4.99,  desc: "Thick creamy shake with whipped cream" },
    ]
  },
  "pizza-palace": {
    name: "Pizza Palace",
    items: [
      { id: "pp1", name: "Margherita Pizza",      price: 12.99, desc: "San Marzano tomato, fresh mozzarella, basil" },
      { id: "pp2", name: "Pepperoni Feast",       price: 14.99, desc: "Double pepperoni, mozzarella, oregano" },
      { id: "pp3", name: "BBQ Chicken Pizza",     price: 15.49, desc: "Pulled chicken, BBQ base, red onion, cilantro" },
      { id: "pp4", name: "Four Cheese Pizza",     price: 13.99, desc: "Mozzarella, gorgonzola, parmesan, ricotta" },
      { id: "pp5", name: "Pasta Carbonara",       price: 11.99, desc: "Spaghetti, pancetta, egg, pecorino romano" },
      { id: "pp6", name: "Tiramisu",              price: 5.99,  desc: "Classic Italian dessert with espresso" },
    ]
  },
  "sushi-zen": {
    name: "Sushi Zen",
    items: [
      { id: "sz1", name: "Salmon Nigiri (x2)",   price: 7.99,  desc: "Fresh Atlantic salmon over seasoned rice" },
      { id: "sz2", name: "Dragon Roll",           price: 14.99, desc: "Shrimp tempura, avocado, cucumber, eel sauce" },
      { id: "sz3", name: "Spicy Tuna Roll",       price: 12.99, desc: "Tuna, spicy mayo, cucumber, sesame" },
      { id: "sz4", name: "Miso Soup",             price: 2.99,  desc: "Traditional dashi broth, tofu, wakame" },
      { id: "sz5", name: "Edamame",               price: 3.99,  desc: "Steamed salted soybeans" },
      { id: "sz6", name: "Tonkotsu Ramen",        price: 13.99, desc: "Rich pork broth, chashu, soft egg, nori" },
    ]
  },
  "noodle-house": {
    name: "Noodle House",
    items: [
      { id: "nh1", name: "Pad Thai",              price: 10.99, desc: "Rice noodles, shrimp, egg, bean sprouts, peanuts" },
      { id: "nh2", name: "Beef Pho",              price: 11.99, desc: "Rich beef broth, rice noodles, fresh herbs" },
      { id: "nh3", name: "Kung Pao Noodles",      price: 10.49, desc: "Wok-tossed noodles, chicken, peanuts, chili" },
      { id: "nh4", name: "Pork Dumplings (6pc)",  price: 7.99,  desc: "Pan-fried dumplings with ginger dipping sauce" },
      { id: "nh5", name: "Spring Rolls (4pc)",    price: 6.49,  desc: "Crispy rolls with vegetables and sweet chili" },
      { id: "nh6", name: "Bubble Tea",            price: 4.49,  desc: "Choice of taro, matcha, or classic milk tea" },
    ]
  },
  "taco-fiesta": {
    name: "Taco Fiesta",
    items: [
      { id: "tf1", name: "Street Tacos (x3)",     price: 9.99,  desc: "Corn tortillas, carne asada, onion, cilantro" },
      { id: "tf2", name: "Chicken Burrito",       price: 11.49, desc: "Grilled chicken, rice, beans, pico, sour cream" },
      { id: "tf3", name: "Loaded Nachos",         price: 10.99, desc: "Tortilla chips, cheese, jalapeños, guacamole" },
      { id: "tf4", name: "Guacamole & Chips",     price: 5.99,  desc: "Fresh avocado guac, lime, cilantro, salt" },
      { id: "tf5", name: "Queso Dip",             price: 4.99,  desc: "Warm cheese dip with chorizo and salsa verde" },
      { id: "tf6", name: "Churros",               price: 4.49,  desc: "Fried dough, cinnamon sugar, chocolate dipping" },
    ]
  },
  "green-garden": {
    name: "Green Garden",
    items: [
      { id: "gg1", name: "Buddha Bowl",           price: 12.49, desc: "Quinoa, roasted veg, tahini, chickpeas, microgreens" },
      { id: "gg2", name: "Caesar Salad",          price: 10.99, desc: "Romaine, parmesan, croutons, house dressing" },
      { id: "gg3", name: "Avocado Toast",         price: 8.99,  desc: "Sourdough, smashed avocado, poached egg, chili flakes" },
      { id: "gg4", name: "Green Smoothie Bowl",   price: 9.49,  desc: "Spinach, banana, granola, fresh berries, coconut" },
      { id: "gg5", name: "Vegan Wrap",            price: 9.99,  desc: "Hummus, falafel, roasted peppers, cucumber, lettuce" },
      { id: "gg6", name: "Fresh Juice",           price: 5.49,  desc: "Cold-pressed daily blend or orange juice" },
    ]
  }
};

/* --------------------------------------------------
   STATE
-------------------------------------------------- */
let cart = []; // { id, name, price, qty, restaurantId }

/* --------------------------------------------------
   UTILITY FUNCTIONS
-------------------------------------------------- */
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function formatPrice(n) {
  return n.toFixed(2);
}

/* --------------------------------------------------
   NAVBAR – Hamburger Toggle
-------------------------------------------------- */
const hamburger  = document.getElementById("hamburger");
const navLinks   = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("open");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

/* --------------------------------------------------
   MENU MODAL
-------------------------------------------------- */
const modalOverlay = document.getElementById("modal-overlay");
const menuModal    = document.getElementById("menu-modal");
const modalTitle   = document.getElementById("modal-title");
const menuContainer= document.getElementById("menu-items-container");
const closeModal   = document.getElementById("close-modal");

function openModal(restaurantId) {
  const data = menuData[restaurantId];
  if (!data) return;

  modalTitle.textContent = data.name + " — Menu";
  menuContainer.innerHTML = "";

  data.items.forEach(item => {
    const el = document.createElement("div");
    el.className = "menu-item";
    el.innerHTML = `
      <div class="menu-item-info">
        <h3>${item.name}</h3>
        <p class="item-desc">${item.desc}</p>
      </div>
      <span class="item-price">$${formatPrice(item.price)}</span>
      <button class="btn-add-to-cart"
        data-id="${item.id}"
        data-name="${item.name}"
        data-price="${item.price}"
        data-restaurant="${restaurantId}">
        + Add
      </button>
    `;
    menuContainer.appendChild(el);
  });

  // Bind add-to-cart inside modal
  menuContainer.querySelectorAll(".btn-add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      addToCart({
        id: btn.dataset.id,
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        restaurantId: btn.dataset.restaurant
      });

      // Visual feedback on button
      const orig = btn.textContent;
      btn.textContent = "✓ Added";
      btn.style.background = "var(--clr-success)";
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.background = "";
      }, 900);
    });
  });

  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeMenuModal() {
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

// Open modal from "View Menu" buttons
document.querySelectorAll(".btn-view-menu").forEach(btn => {
  btn.addEventListener("click", () => openModal(btn.dataset.restaurant));
});

closeModal.addEventListener("click", closeMenuModal);

// Close on overlay click (outside modal box)
modalOverlay.addEventListener("click", e => {
  if (e.target === modalOverlay) closeMenuModal();
});

// Close on Escape key
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (modalOverlay.classList.contains("open")) closeMenuModal();
    if (cartSidebar.classList.contains("open")) closeCart();
  }
});

/* --------------------------------------------------
   CART FUNCTIONS
-------------------------------------------------- */
function addToCart({ id, name, price, restaurantId }) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, restaurantId, qty: 1 });
  }
  renderCart();
  showToast(`🛒 ${name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else renderCart();
}

function getCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = cart.length > 0 ? 2.99 : 0;
  const grand    = subtotal + delivery;
  return { subtotal, delivery, grand };
}

function renderCart() {
  const cartItemsEl    = document.getElementById("cart-items");
  const cartCountEl    = document.getElementById("cart-count");
  const cartTotalEl    = document.getElementById("cart-total");
  const cartGrandEl    = document.getElementById("cart-grand-total");
  const deliveryFeeEl  = document.getElementById("delivery-fee");
  const checkoutTotEl  = document.getElementById("checkout-total");
  const checkoutBtn    = document.getElementById("btn-checkout");

  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  cartCountEl.textContent = totalQty;

  const { subtotal, delivery, grand } = getCartTotals();
  cartTotalEl.textContent     = formatPrice(subtotal);
  deliveryFeeEl.textContent   = `$${formatPrice(delivery)}`;
  cartGrandEl.textContent     = formatPrice(grand);
  checkoutTotEl.textContent   = formatPrice(grand);
  checkoutBtn.disabled        = cart.length === 0;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-cart">
        <span>🍽️</span>
        <p>Your cart is empty</p>
        <small>Add items from a restaurant to get started!</small>
      </div>`;
    return;
  }

  cartItemsEl.innerHTML = "";
  cart.forEach(item => {
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name" title="${item.name}">${item.name}</div>
        <div class="cart-item-price">$${formatPrice(item.price)}</div>
      </div>
      <div class="cart-qty">
        <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
      </div>
      <button class="remove-btn" data-id="${item.id}" aria-label="Remove ${item.name}">×</button>
    `;
    cartItemsEl.appendChild(el);
  });

  // Bind qty and remove buttons
  cartItemsEl.querySelectorAll(".qty-btn").forEach(btn => {
    btn.addEventListener("click", () => changeQty(btn.dataset.id, parseInt(btn.dataset.delta)));
  });
  cartItemsEl.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => removeFromCart(btn.dataset.id));
  });
}

/* --------------------------------------------------
   CART SIDEBAR – Open / Close
-------------------------------------------------- */
const cartSidebar  = document.getElementById("cart-sidebar");
const cartOverlay  = document.getElementById("cart-overlay");
const cartToggle   = document.getElementById("cart-toggle");
const closeCartBtn = document.getElementById("close-cart");

function openCart() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

cartToggle.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

/* --------------------------------------------------
   CHECKOUT BUTTON
-------------------------------------------------- */
document.getElementById("btn-checkout").addEventListener("click", () => {
  if (cart.length === 0) return;
  const { grand } = getCartTotals();
  showToast(`✅ Order placed! Total: $${formatPrice(grand)}`);
  cart = [];
  renderCart();
  closeCart();
});

/* --------------------------------------------------
   INITIAL RENDER
-------------------------------------------------- */
renderCart();
