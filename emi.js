// ==========================================
// MOCK DATA: CURATED LIFESTYLE CATALOG
// ==========================================
const PRODUCTS = [
  {
    id: 1,
    title: "Vase Organique en Terre Cuite",
    price: 49.00,
    oldPrice: 65.00,
    category: "decor",
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    reviewsCount: 34,
    isNew: false,
    isSale: true
  },
  {
    id: 2,
    title: "Coussin en Lin Lavé Sauge",
    price: 35.00,
    category: "living",
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    reviewsCount: 52,
    isNew: true,
    isSale: false
  },
  {
    id: 3,
    title: "Masse en Grès Artisanal (Lot de 2)",
    price: 28.00,
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
    rating: 4.6,
    reviewsCount: 19,
    isNew: false,
    isSale: false
  },
  {
    id: 4,
    title: "Cuillères de Service en Noyer",
    price: 24.00,
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
    reviewsCount: 12,
    isNew: false,
    isSale: false
  },
  {
    id: 5,
    title: "Bougie Parfumée Cire de Soja Amber",
    price: 22.00,
    category: "decor",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80",
    rating: 5.0,
    reviewsCount: 68,
    isNew: true,
    isSale: false
  },
  {
    id: 6,
    title: "Parure de Lit en Coton Biologique",
    price: 110.00,
    oldPrice: 135.00,
    category: "living",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
    reviewsCount: 45,
    isNew: false,
    isSale: true
  },
  {
    id: 7,
    title: "Horloge Murale Ronde Minimaliste",
    price: 55.00,
    category: "decor",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=600&q=80",
    rating: 4.5,
    reviewsCount: 22,
    isNew: false,
    isSale: false
  },
  {
    id: 8,
    title: "Théière Céramique Japonaise",
    price: 75.00,
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    reviewsCount: 31,
    isNew: true,
    isSale: false
  }
];

// ==========================================
// STATE MANAGEMENT
// ==========================================
let cart = [];
let currentCategory = "all";
let currentSort = "featured";

// ==========================================
// DOM ELEMENT REFERENCES
// ==========================================
let productsGrid, cartItemsContainer, cartCountEl, cartTotalEl, cartOverlay, cartDrawer;
let searchInput;

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Bind elements
  productsGrid = document.getElementById("products-grid");
  cartItemsContainer = document.getElementById("cart-items");
  cartCountEl = document.getElementById("cart-count");
  cartTotalEl = document.getElementById("cart-total");
  cartOverlay = document.getElementById("cart-overlay");
  cartDrawer = document.getElementById("cart-drawer");
  searchInput = document.getElementById("search-input");

  // Load cart from localStorage if exists
  const savedCart = localStorage.getItem("emis_shop_cart");
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
      updateCartUI();
    } catch (e) {
      cart = [];
    }
  }

  // Load theme preference
  initTheme();

  // Multi-page helpers
  highlightActiveNav();
  bindMobileMenuClose();

  // Apply URL params (e.g. boutique.html?cat=kitchen)
  applyUrlParams();

  // Initial Product Render (featured on home, full catalog on boutique)
  renderProducts();

  // Scroll Header Effect
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Attach search event (boutique page)
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      renderProducts();
    });
  }

  // Attach sort event (boutique page)
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      currentSort = sortSelect.value;
      renderProducts();
    });
  }

  // Attach filter tabs (boutique page)
  document.querySelectorAll(".filter-tab[data-category]").forEach(tab => {
    tab.addEventListener("click", () => {
      filterCategory(tab.dataset.category, tab);
    });
  });

  // Attach theme toggle
  const themeBtn = document.getElementById("theme-btn");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

  // Attach cart drawer triggers
  const cartBtn = document.getElementById("cart-btn");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  if (cartBtn) cartBtn.addEventListener("click", toggleCartDrawer);
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", toggleCartDrawer);
  if (cartOverlay) cartOverlay.addEventListener("click", toggleCartDrawer);
  const checkoutBtn = document.getElementById("checkout-action-btn");
  if (checkoutBtn) checkoutBtn.addEventListener("click", checkout);

  // Attach mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      document.getElementById("nav-menu").classList.toggle("active");
    });
  }

  // Attach newsletter form (all pages)
  bindNewsletterForm();

  // Attach contact form (contact page)
  bindContactForm();

  // Attach FAQ accordion (faq page)
  bindFaq();

  // Create Toast container if not exists
  if (!document.querySelector(".toast-container")) {
    const container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
});

// ==========================================
// MULTI-PAGE HELPERS
// ==========================================
function highlightActiveNav() {
  const page = document.body.dataset.page || "accueil";
  document.querySelectorAll(".nav-link[data-nav]").forEach(link => {
    if (link.dataset.nav === page) {
      link.classList.add("active");
    }
  });
}

function bindMobileMenuClose() {
  document.querySelectorAll(".nav-menu .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("nav-menu");
      if (menu) menu.classList.remove("active");
    });
  });
}

function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);

  const cat = params.get("cat");
  if (cat && ["living", "kitchen", "decor", "all"].includes(cat)) {
    currentCategory = cat;
    const tab = document.querySelector(`.filter-tab[data-category="${cat}"]`);
    if (tab) {
      document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
    }
  }

  const q = params.get("q");
  if (q && searchInput) {
    searchInput.value = q;
  }
}

// ==========================================
// RENDER PRODUCTS
// ==========================================
function renderProducts() {
  if (!productsGrid) return;

  const isFeatured = productsGrid.dataset.featured === "true";

  // Filter products by category
  let filtered = PRODUCTS.filter(p => {
    const matchesCategory = currentCategory === "all" || p.category === currentCategory;
    const searchVal = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const matchesSearch = p.title.toLowerCase().includes(searchVal) || p.category.toLowerCase().includes(searchVal);
    return matchesCategory && matchesSearch;
  });

  // Sort products
  if (currentSort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    // default/featured: new first, then sale, then by rating
    filtered.sort((a, b) => {
      if (a.isNew && !b.isNew) return -1;
      if (!a.isNew && b.isNew) return 1;
      return b.rating - a.rating;
    });
  }

  // Featured section on the home page shows only 4 pieces
  if (isFeatured) {
    filtered = filtered.slice(0, 4);
  }

  // Update results count (boutique page)
  const resultsCount = document.getElementById("results-count");
  if (resultsCount) {
    resultsCount.textContent = `${filtered.length} produit${filtered.length > 1 ? "s" : ""}`;
  }

  // Clear grid
  productsGrid.innerHTML = "";

  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 0; color: var(--text-secondary);">
        <p style="font-size: 1.25rem; font-family: var(--font-heading); margin-bottom: 0.5rem;">Aucun produit trouvé</p>
        <p style="font-size: 0.95rem; opacity: 0.7;">Essayez de modifier votre recherche ou de changer de filtre.</p>
      </div>
    `;
    return;
  }

  // Render cards
  filtered.forEach(p => {
    const card = document.createElement("article");
    card.className = "product-card";

    // Badge
    let badgeHtml = "";
    if (p.isNew) {
      badgeHtml = `<span class="product-badge">Nouveau</span>`;
    } else if (p.isSale) {
      badgeHtml = `<span class="product-badge sale">Promo</span>`;
    }

    // Price tags
    let priceHtml = `<span class="product-price">${p.price.toFixed(2)} €</span>`;
    if (p.oldPrice) {
      priceHtml = `<span class="product-price">${p.price.toFixed(2)} € <del>${p.oldPrice.toFixed(2)} €</del></span>`;
    }

    // Stars rating
    let starsHtml = "";
    const fullStars = Math.floor(p.rating);
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        starsHtml += `<svg style="width:14px;height:14px;fill:currentColor;" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
      } else {
        starsHtml += `<svg style="width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
      }
    }

    card.innerHTML = `
      ${badgeHtml}
      <div class="product-image-container">
        <img class="product-img" src="${p.image}" alt="${p.title}" loading="lazy">
        <div class="product-actions">
          <button class="product-act-btn" onclick="addToCart(${p.id})" title="Ajouter au panier" aria-label="Ajouter au panier">
            <svg style="width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2;" viewBox="0 0 24 24">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${translateCategory(p.category)}</span>
        <h3 class="product-title">${p.title}</h3>
        <div class="product-rating">
          ${starsHtml}
          <span>(${p.reviewsCount})</span>
        </div>
        <div class="product-footer">
          ${priceHtml}
          <button class="add-to-cart-btn" onclick="addToCart(${p.id})">
            <svg style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14"></path>
            </svg>
            Ajouter
          </button>
        </div>
      </div>
    `;

    productsGrid.appendChild(card);
  });
}

function translateCategory(cat) {
  switch (cat) {
    case "living": return "Salon";
    case "kitchen": return "Cuisine & Art de la table";
    case "decor": return "Décoration";
    default: return cat;
  }
}

// ==========================================
// CATEGORY FILTER & SORT
// ==========================================
function filterCategory(category, element) {
  currentCategory = category;

  // Update active tab styles
  if (element) {
    document.querySelectorAll(".filter-tab").forEach(tab => tab.classList.remove("active"));
    element.classList.add("active");
  }

  renderProducts();
}

// ==========================================
// CART DYNAMIC FUNCTIONALITIES
// ==========================================
function toggleCartDrawer() {
  if (cartDrawer && cartOverlay) {
    cartDrawer.classList.toggle("active");
    cartOverlay.classList.toggle("active");

    // Toggle body scroll to prevent interaction background
    if (cartDrawer.classList.contains("active")) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }

  // Save cart
  localStorage.setItem("emis_shop_cart", JSON.stringify(cart));

  // UI Updates
  updateCartUI();
  showToast(`"${product.title}" ajouté au panier.`);

  // Animate the cart button bag icon
  const cartIconBtn = document.querySelector("#cart-btn svg");
  if (cartIconBtn) {
    cartIconBtn.style.transform = "scale(1.2)";
    setTimeout(() => {
      cartIconBtn.style.transform = "";
    }, 200);
  }
}

function removeFromCart(productId) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  cart = cart.filter(item => item.id !== productId);

  // Save cart
  localStorage.setItem("emis_shop_cart", JSON.stringify(cart));

  updateCartUI();
  showToast(`Produit retiré du panier.`);
}

function updateQty(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    // Save cart
    localStorage.setItem("emis_shop_cart", JSON.stringify(cart));
    updateCartUI();
  }
}

function updateCartUI() {
  // Count items
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  if (cartCountEl) {
    cartCountEl.textContent = totalCount;
    cartCountEl.style.display = totalCount > 0 ? "flex" : "none";
  }

  // Items container
  if (!cartItemsContainer) return;
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart-msg">
        <svg style="width: 48px; height: 48px; stroke: currentColor; fill: none; stroke-width: 1.5;" viewBox="0 0 24 24">
          <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
        </svg>
        <p style="font-family: var(--font-heading); font-size: 1.2rem;">Votre panier est vide</p>
        <p style="font-size: 0.85rem; max-width: 200px;">Explorez nos pièces d'exception et commencez vos achats.</p>
      </div>
    `;
    if (cartTotalEl) cartTotalEl.textContent = "0.00 €";
    return;
  }

  let subtotal = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;

    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <img class="cart-item-img" src="${item.image}" alt="${item.title}">
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.title}</h4>
        <p class="cart-item-price">${item.price.toFixed(2)} €</p>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Retirer" aria-label="Retirer">
        <svg style="width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2;" viewBox="0 0 24 24">
          <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
        </svg>
      </button>
    `;
    cartItemsContainer.appendChild(itemEl);
  });

  if (cartTotalEl) {
    cartTotalEl.textContent = subtotal.toFixed(2) + " €";
  }
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(message) {
  const container = document.querySelector(".toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <svg style="width:20px;height:20px;color:var(--color-primary);fill:none;stroke:currentColor;stroke-width:2;" viewBox="0 0 24 24">
      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Auto remove toast after 3s
  setTimeout(() => {
    toast.classList.add("removing");
    toast.addEventListener("transitionend", () => {
      toast.remove();
    });
  }, 3000);
}

// ==========================================
// THEME SWITCHER (DARK MODE)
// ==========================================
function initTheme() {
  const savedTheme = localStorage.getItem("emis_shop_theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.body.classList.add("dark-mode");
    updateThemeToggleIcon(true);
  } else {
    document.body.classList.remove("dark-mode");
    updateThemeToggleIcon(false);
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("emis_shop_theme", isDark ? "dark" : "light");
  updateThemeToggleIcon(isDark);

  showToast(isDark ? "Mode sombre activé." : "Mode clair activé.");
}

function updateThemeToggleIcon(isDark) {
  const themeBtn = document.getElementById("theme-btn");
  if (!themeBtn) return;

  if (isDark) {
    // Sun icon
    themeBtn.innerHTML = `
      <svg style="width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2;" viewBox="0 0 24 24">
        <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 7a5 5 0 100 10 5 5 0 000-10z"></path>
      </svg>
    `;
    themeBtn.title = "Passer au mode clair";
  } else {
    // Moon icon
    themeBtn.innerHTML = `
      <svg style="width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2;" viewBox="0 0 24 24">
        <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
      </svg>
    `;
    themeBtn.title = "Passer au mode sombre";
  }
}

// ==========================================
// NEWSLETTER FORM (all pages)
// ==========================================
function bindNewsletterForm() {
  const form = document.getElementById("newsletter-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector(".newsletter-input");
    if (input) input.value = "";
    showToast("Merci pour votre inscription à la newsletter !");
  });
}

// ==========================================
// CONTACT FORM (contact page)
// ==========================================
function bindContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Merci pour votre message, nous vous répondrons sous 24h.");
    form.reset();
  });
}

// ==========================================
// FAQ ACCORDION (faq page)
// ==========================================
function bindFaq() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach(item => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      items.forEach(i => {
        i.classList.remove("open");
        const q = i.querySelector(".faq-question");
        if (q) q.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

// ==========================================
// CHECKOUT (demo)
// ==========================================
function checkout() {
  if (cart.length === 0) return;
  alert("Merci pour votre commande ! (Ceci est une démonstration, aucun paiement réel n'a été effectué)");
  cart = [];
  localStorage.removeItem("emis_shop_cart");
  updateCartUI();
  toggleCartDrawer();
  showToast("Commande validée avec succès !");
}
