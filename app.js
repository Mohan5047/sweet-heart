/**
 * MOHANN'S SWEET HEART - ARTISANAL SWEET BAKERY
 * Master Patissier: Chef Mohannn
 * Location: Anangur, Thiruchengode - 637304
 * Contact: mohaneshv32007@gmail.com | Instagram: @_mohanx.__
 * Currency: Indian Rupees (₹)
 */

// --- 1. BAKERY PRODUCTS DATA (IN INDIAN RUPEES ₹) ---
const BAKERY_PRODUCTS = [
  {
    id: 1,
    name: "Noir Black Truffle Triangle Slice",
    category: "desserts",
    categoryLabel: "Plated Dessert",
    eggless: true,
    price: 420.00,
    portion: "Plated Slice (Single Serving)",
    rating: 4.99,
    reviews: 448,
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
    description: "Chef Mohannn's signature deep obsidian black cocoa triangle cake slice on fine porcelain, topped with velvety white French chantilly cream cascading from the top."
  },
  {
    id: 2,
    name: "Parisian Opera 24K Gold",
    category: "cakes",
    categoryLabel: "Signature Cake",
    eggless: false,
    price: 1250.00,
    portion: "1 Kg (Serves 8-10)",
    rating: 4.95,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80",
    description: "Traditional almond Joconde biscuit soaked in espresso syrup, dark chocolate ganache, coffee buttercream, and 24K edible gold leaf."
  },
  {
    id: 3,
    name: "Pistachio Rose Mille-Feuille",
    category: "pastries",
    categoryLabel: "French Pastry",
    eggless: true,
    price: 350.00,
    portion: "Individual Pastry",
    rating: 4.92,
    reviews: 184,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    description: "72-hour caramelized puff pastry sheets layered with roasted pistachio mousseline and delicate Damask rose petals."
  },
  {
    id: 4,
    name: "Mohann's Royal Macaron Box (12 pcs)",
    category: "macarons",
    categoryLabel: "Macaron Box",
    eggless: false,
    price: 750.00,
    portion: "Box of 12 Assorted",
    rating: 4.99,
    reviews: 490,
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80",
    description: "Handcrafted macarons: Tahitian Vanilla, Lavender Honey, Salted Caramel, Rose Raspberry, Sandalwood Earl Grey, and Belgian Cocoa."
  },
  {
    id: 5,
    name: "Madagascar Vanilla Bean Choux",
    category: "pastries",
    categoryLabel: "French Pastry",
    eggless: false,
    price: 280.00,
    portion: "Set of 2 Éclairs",
    rating: 4.89,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=800&q=80",
    description: "Crisp craquelin choux puffs brimming with organic Madagascar bourbon vanilla diplomate cream and powdered sugar snow."
  },
  {
    id: 6,
    name: "Fleur de Sel Caramel Soufflé",
    category: "desserts",
    categoryLabel: "Plated Dessert",
    eggless: false,
    price: 420.00,
    portion: "Single Serving",
    rating: 4.96,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80",
    description: "Freshly risen warm French soufflé served with Guérande sea salt butterscotch poured tableside in our Anangur salon."
  },
  {
    id: 7,
    name: "Sandalwood Honey Peach Cake",
    category: "cakes",
    categoryLabel: "Signature Cake",
    eggless: true,
    price: 950.00,
    portion: "1 Kg (Serves 8-10)",
    rating: 4.97,
    reviews: 160,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    description: "Subtle aroma of natural sandalwood essence paired with poached orchard peaches, chantilly cream, and light vanilla sponge."
  },
  {
    id: 8,
    name: "Grand Raspberry Tartlet",
    category: "pastries",
    categoryLabel: "French Pastry",
    eggless: true,
    price: 320.00,
    portion: "Individual Tartlet",
    rating: 4.93,
    reviews: 205,
    image: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&w=800&q=80",
    description: "Sweet almond pastry crust filled with velvety almond cream, lemon curd, and towering fresh hand-picked red raspberries."
  }
];

// --- 2. STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('mohann_sweetheart_cart')) || [];
let activeCategory = 'all';
let searchQuery = '';
let egglessOnly = false;
let sortMode = 'featured';

// --- 3. DOM ELEMENTS ---
const productsGrid = document.getElementById('productsGrid');
const filterPills = document.querySelectorAll('.filter-pill');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartOpenBtn = document.getElementById('cartOpenBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartCountBadge = document.getElementById('cartCountBadge');
const mobCartBadge = document.getElementById('mobCartBadge');
const cartTotalItems = document.getElementById('cartTotalItems');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const cartFooter = document.getElementById('cartFooter');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');
const drawerClose = document.getElementById('drawerClose');
const toastContainer = document.getElementById('toastContainer');
const quickModalOverlay = document.getElementById('quickModalOverlay');
const quickModalContent = document.getElementById('quickModalContent');

// --- 4. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  renderProducts();
  setupFilterListeners();
  setupCartListeners();
  setupMobileDrawer();
  updateCartUI();
  setupScrollSpy();
  initVipFormValidation();
});

// --- 4.1 PRELOADER / STARTING SPLASH LOGIC ---
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('progressBar');
  const preloaderStatus = document.getElementById('preloaderStatus');
  const enterSiteBtn = document.getElementById('enterSiteBtn');

  if (!preloader) return;

  // Prevent scroll during intro
  document.body.style.overflow = 'hidden';

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 12;
    if (progress > 100) progress = 100;

    if (progressBar) progressBar.style.width = `${progress}%`;

    if (progress < 40) {
      if (preloaderStatus) preloaderStatus.textContent = "Baking sweet experiences...";
    } else if (progress < 80) {
      if (preloaderStatus) preloaderStatus.textContent = "Chef Mohannn crafting delicacies...";
    } else {
      if (preloaderStatus) preloaderStatus.textContent = "Welcome to Mohann's Sweet Heart!";
    }

    if (progress >= 100) {
      clearInterval(interval);
      if (enterSiteBtn) {
        enterSiteBtn.style.opacity = '1';
        enterSiteBtn.style.transform = 'translateY(0)';
      }
      // Auto-reveal webpage smoothly after a brief pause
      setTimeout(() => {
        dismissPreloader();
      }, 700);
    }
  }, 130);

  // Clicking anywhere on preloader dismisses immediately
  preloader.addEventListener('click', (e) => {
    dismissPreloader();
  });
}

function dismissPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader || preloader.classList.contains('fade-out')) return;

  preloader.classList.add('fade-out');
  document.body.style.overflow = '';
  setTimeout(() => {
    preloader.style.display = 'none';
  }, 850);
}

// --- 5. RENDER PRODUCTS GRID (INR ₹) ---
function renderProducts() {
  if (!productsGrid) return;

  const query = searchQuery.trim().toLowerCase();
  let filteredProducts = BAKERY_PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesEggless = !egglessOnly || p.eggless;
    const matchesQuery = !query || p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.categoryLabel.toLowerCase().includes(query);
    return matchesCategory && matchesEggless && matchesQuery;
  });

  if (sortMode === 'price-asc') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortMode === 'price-desc') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortMode === 'rating') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML = `
      <div class="menu-empty-state">
        <i class="fa-solid fa-cake-candles"></i>
        <h3>No matching delicacies found</h3>
        <p>Try clearing your search or switching category filters to see all of Chef Mohannn's bakes.</p>
        <button type="button" class="btn btn-primary" onclick="resetMenuFilters()">Show All Delights</button>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filteredProducts.map(product => `
    <div class="product-card" data-id="${product.id}">
      <div class="product-img-box">
        <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
        <span class="product-category-tag">${product.categoryLabel}</span>
        ${product.eggless ? '<span class="eggless-pill"><i class="fa-solid fa-leaf"></i> 100% Eggless</span>' : ''}
        <button class="product-quick-btn" onclick="openQuickView(${product.id})" title="Quick Preview" aria-label="Preview ${product.name}">
          <i class="fa-solid fa-eye"></i>
        </button>
      </div>

      <div class="product-content">
        <div class="product-meta">
          <div class="product-rating">
            <i class="fa-solid fa-star"></i>
            <span>${product.rating}</span>
          </div>
          <span class="product-portion">${product.portion}</span>
        </div>

        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.description}</p>

        <div class="product-footer">
          <span class="product-price">₹${product.price.toFixed(2)}</span>
          <button class="btn-add-cart" onclick="addToCart(${product.id})">
            <i class="fa-solid fa-plus"></i>
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function resetMenuFilters() {
  activeCategory = 'all';
  searchQuery = '';
  egglessOnly = false;
  sortMode = 'featured';

  const searchInput = document.getElementById('menuSearchInput');
  const clearBtn = document.getElementById('menuSearchClear');
  const eggBtn = document.getElementById('egglessFilterToggle');
  const sortSelect = document.getElementById('menuSortSelect');

  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.style.display = 'none';
  if (eggBtn) {
    eggBtn.classList.remove('active');
    eggBtn.setAttribute('aria-pressed', 'false');
  }
  if (sortSelect) sortSelect.value = 'featured';
  filterPills.forEach(p => p.classList.toggle('active', p.getAttribute('data-category') === 'all'));
  renderProducts();
}

// --- 6. CATEGORY FILTER, SEARCH & SORT ---
function setupFilterListeners() {
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.getAttribute('data-category');
      renderProducts();
    });
  });

  const searchInput = document.getElementById('menuSearchInput');
  const clearBtn = document.getElementById('menuSearchClear');
  const eggBtn = document.getElementById('egglessFilterToggle');
  const sortSelect = document.getElementById('menuSortSelect');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      if (clearBtn) clearBtn.style.display = searchQuery ? 'block' : 'none';
      renderProducts();
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      clearBtn.style.display = 'none';
      renderProducts();
    });
  }

  if (eggBtn) {
    eggBtn.addEventListener('click', () => {
      egglessOnly = !egglessOnly;
      eggBtn.classList.toggle('active', egglessOnly);
      eggBtn.setAttribute('aria-pressed', String(egglessOnly));
      renderProducts();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      sortMode = sortSelect.value;
      renderProducts();
    });
  }
}

// --- 7. CART ENGINE ---
function setupCartListeners() {
  if (cartOpenBtn) cartOpenBtn.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
}

function openCart() {
  cartDrawer.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

function addToCart(productId) {
  const product = BAKERY_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      categoryLabel: product.categoryLabel,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`Added <strong>${product.name}</strong> to your bag.`);
}

function addToCartDirect(name, price, image, categoryLabel) {
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: Date.now(),
      name: name,
      price: price,
      image: image,
      categoryLabel: categoryLabel,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  openCart();
  showToast(`Added <strong>${name}</strong> to your bag.`);
}

function updateQuantity(id, delta) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  showToast("Item removed from bag.");
}

function clearCart() {
  if (cart.length === 0) return;
  cart = [];
  saveCart();
  updateCartUI();
  showToast("Your bakery bag has been cleared.");
}

function saveCart() {
  localStorage.setItem('mohann_sweetheart_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const freeThreshold = 499;

  if (cartCountBadge) cartCountBadge.textContent = totalCount;
  if (mobCartBadge) mobCartBadge.textContent = totalCount;
  if (cartTotalItems) cartTotalItems.textContent = totalCount;
  if (cartTotalPrice) cartTotalPrice.textContent = `₹${totalPrice.toFixed(2)}`;

  const deliveryText = document.getElementById('deliveryProgressText');
  const deliveryFill = document.getElementById('deliveryProgressFill');
  if (deliveryText && deliveryFill) {
    const pct = Math.min(100, (totalPrice / freeThreshold) * 100);
    deliveryFill.style.width = `${pct}%`;
    if (totalPrice >= freeThreshold) {
      deliveryText.innerHTML = '<i class="fa-solid fa-circle-check" style="color:#2e7d32;"></i> Complimentary Sandalwood Delivery Unlocked!';
    } else {
      const remaining = (freeThreshold - totalPrice).toFixed(2);
      deliveryText.textContent = `Add ₹${remaining} more for complimentary delivery`;
    }
  }

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart-state">
        <div class="empty-cart-icon"><i class="fa-solid fa-cake-candles"></i></div>
        <p class="empty-cart-title">Your Sweet Bag is Empty</p>
        <p class="empty-cart-desc">Explore Chef Mohannn's signature cakes and fresh pastries to treat yourself!</p>
        <a href="#specialties" class="btn btn-primary" onclick="closeCart()">Browse Delights</a>
      </div>
    `;
    if (cartFooter) cartFooter.style.display = 'none';
  } else {
    if (cartFooter) cartFooter.style.display = 'block';
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div>
            <h4 class="cart-item-name">${item.name}</h4>
            <span class="cart-item-price">₹${(item.price * item.qty).toFixed(2)}</span>
          </div>
          <div class="cart-qty-ctrl">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-del" onclick="removeFromCart(${item.id})" aria-label="Remove item">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `).join('');
  }
}

// --- 8. QUICK VIEW MODAL (INR ₹) ---
function openQuickView(productId) {
  const product = BAKERY_PRODUCTS.find(p => p.id === productId);
  if (!product || !quickModalOverlay || !quickModalContent) return;

  quickModalContent.innerHTML = `
    <div class="modal-img-col">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="modal-info-col">
      <span class="section-tag" style="align-self: flex-start; margin-bottom: 0.75rem;">${product.categoryLabel}</span>
      <h3 class="product-name" style="font-size: 1.5rem; margin-bottom: 0.5rem;">${product.name}</h3>
      <div class="product-meta" style="margin-bottom: 1rem;">
        <span class="product-rating"><i class="fa-solid fa-star"></i> ${product.rating} (${product.reviews} reviews)</span>
        <span class="product-portion">${product.portion}</span>
      </div>
      <p class="product-desc" style="font-size: 0.95rem; margin-bottom: 1.5rem;">${product.description}</p>
      <div class="product-footer" style="padding-top: 1.25rem;">
        <span class="product-price" style="font-size: 1.6rem;">₹${product.price.toFixed(2)}</span>
        <button class="btn btn-primary" onclick="addToCart(${product.id}); closeQuickModal();">
          <i class="fa-solid fa-plus"></i> Add to Bag
        </button>
      </div>
    </div>
  `;

  quickModalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuickModal() {
  if (!quickModalOverlay) return;
  quickModalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (quickModalOverlay) {
  quickModalOverlay.addEventListener('click', (e) => {
    if (e.target === quickModalOverlay) closeQuickModal();
  });
}

// --- 9. MOBILE NAVIGATION DRAWER ---
function setupMobileDrawer() {
  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  const mobileLinks = document.querySelectorAll('.mobile-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

function openDrawer() {
  mobileDrawer.classList.add('active');
  drawerOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  mobileDrawer.classList.remove('active');
  drawerOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// --- 10. NOTIFICATIONS & FORMS ---
function showToast(message) {
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.innerHTML = `<i class="fa-solid fa-sparkles"></i> <div>${message}</div>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function handleReservation(event) {
  event.preventDefault();
  const name = document.getElementById('resName').value;
  const date = document.getElementById('resDate').value;
  showToast(`Thank you, <strong>${name}</strong>! Chef Mohannn has received your inquiry for <strong>${date}</strong> in Anangur, Thiruchengode. We will contact you shortly!`);
  event.target.reset();
}

function handleNewsletter(event) {
  event.preventDefault();
  const email = document.getElementById('newsEmail').value;
  showToast(`Welcome to Mohann's Sweet Heart! Exclusive offers sent to <strong>${email}</strong>.`);
  event.target.reset();
}

function handleCheckout() {
  if (cart.length === 0) return;
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  showToast("Preparing your order in Anangur, Thiruchengode...");
  setTimeout(() => {
    alert(`Thank you for your order with Mohann's Sweet Heart!\nTotal: ₹${total.toFixed(2)}\nChef Mohannn is freshly preparing your delights.`);
    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
  }, 1000);
}

// --- 11. SCROLL SPY & STICKY HEADER ---
function setupScrollSpy() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('backToTopBtn');

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    if (navbar) {
      if (scrollY > 50) {
        navbar.style.boxShadow = '0 10px 25px rgba(102, 70, 39, 0.08)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}

// --- 12. VIP CLUB CLIENT-SIDE FORM VALIDATION ---
function initVipFormValidation() {
  const form = document.getElementById('vipRegistrationForm');
  if (!form) return;

  const fields = {
    fullName: document.getElementById('valFullName'),
    email: document.getElementById('valEmail'),
    phone: document.getElementById('valPhone'),
    password: document.getElementById('valPassword'),
    confirmPassword: document.getElementById('valConfirmPassword'),
    terms: document.getElementById('valTerms')
  };

  const setFieldState = (groupId, statusId, errorId, isValid, message) => {
    const group = document.getElementById(groupId);
    const statusEl = document.getElementById(statusId);
    const errorEl = document.getElementById(errorId);
    if (!group || !errorEl) return isValid;

    group.classList.toggle('is-valid', isValid);
    group.classList.toggle('is-invalid', !isValid);
    if (statusEl) {
      statusEl.innerHTML = isValid
        ? '<i class="fa-solid fa-circle-check"></i>'
        : '<i class="fa-solid fa-circle-exclamation"></i>';
    }
    errorEl.textContent = isValid ? '' : message;
    return isValid;
  };

  const updatePasswordStrength = (pwd) => {
    const checks = {
      ruleMinLen: pwd.length >= 8,
      ruleUpper: /[A-Z]/.test(pwd),
      ruleLower: /[a-z]/.test(pwd),
      ruleNumber: /[0-9]/.test(pwd),
      ruleSpecial: /[^A-Za-z0-9]/.test(pwd)
    };

    let metCount = 0;
    Object.entries(checks).forEach(([ruleId, met]) => {
      if (met) metCount += 1;
      const item = document.getElementById(ruleId);
      if (!item) return;
      item.classList.toggle('met', met);
      const icon = item.querySelector('.rule-icon');
      if (icon) {
        icon.className = met ? 'fa-solid fa-circle-check rule-icon' : 'fa-solid fa-circle-notch rule-icon';
      }
    });

    const pct = metCount * 20;
    const fill = document.getElementById('strengthFill');
    const scoreEl = document.getElementById('strengthScore');
    const textEl = document.getElementById('strengthText');
    const tagEl = document.getElementById('passwordStrengthTag');
    const levels = [
      { label: 'Not Evaluated', color: '#C8A27A', hint: 'Enter at least 8 characters' },
      { label: 'Very Weak', color: '#c62828', hint: 'Add uppercase, digits, and symbols' },
      { label: 'Weak', color: '#e65100', hint: 'Getting closer — add missing rules' },
      { label: 'Fair', color: '#f9a825', hint: 'Almost there for VIP security' },
      { label: 'Strong', color: '#558b2f', hint: 'Solid password strength' },
      { label: 'Excellent', color: '#2e7d32', hint: 'Maximum account protection' }
    ];
    const level = levels[metCount];
    if (fill) {
      fill.style.width = `${pct}%`;
      fill.style.backgroundColor = level.color;
    }
    if (scoreEl) scoreEl.textContent = `${pct}%`;
    if (textEl) textEl.textContent = level.hint;
    if (tagEl) tagEl.textContent = `Security: ${level.label}`;
    return metCount === 5;
  };

  const validators = {
    fullName: () => {
      const val = fields.fullName.value.trim();
      const ok = /^[A-Za-z\s]{3,}$/.test(val);
      return setFieldState('groupFullName', 'statusFullName', 'valFullNameError', ok, 'Enter at least 3 letters using alphabets and spaces only.');
    },
    email: () => {
      const val = fields.email.value.trim();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      return setFieldState('groupEmail', 'statusEmail', 'valEmailError', ok, 'Please enter a valid email address (e.g., name@domain.com).');
    },
    phone: () => {
      const digits = fields.phone.value.replace(/\D/g, '');
      const ok = /^[6-9]\d{9}$/.test(digits);
      return setFieldState('groupPhone', 'statusPhone', 'valPhoneError', ok, 'Enter a valid 10-digit Indian mobile number starting with 6–9.');
    },
    password: () => {
      const ok = updatePasswordStrength(fields.password.value);
      return setFieldState('groupPassword', 'statusPassword', 'valPasswordError', ok, 'Password must satisfy all 5 security requirements below.');
    },
    confirmPassword: () => {
      const pwd = fields.password.value;
      const confirm = fields.confirmPassword.value;
      const ok = confirm.length > 0 && confirm === pwd;
      return setFieldState('groupConfirmPassword', 'statusConfirmPassword', 'valConfirmPasswordError', ok, 'Passwords do not match.');
    },
    terms: () => {
      const ok = fields.terms.checked;
      return setFieldState('groupTerms', null, 'valTermsError', ok, 'Please accept the VIP Terms & Privacy Policy to continue.');
    }
  };

  Object.keys(validators).forEach(key => {
    const el = fields[key];
    if (!el) return;
    const evt = key === 'terms' ? 'change' : 'input';
    el.addEventListener(evt, () => {
      validators[key]();
      if (key === 'password' && fields.confirmPassword.value.length > 0) {
        validators.confirmPassword();
      }
    });
  });

  const bindToggle = (btnId, inputEl) => {
    const btn = document.getElementById(btnId);
    if (!btn || !inputEl) return;
    btn.addEventListener('click', () => {
      const isHidden = inputEl.type === 'password';
      inputEl.type = isHidden ? 'text' : 'password';
      btn.innerHTML = isHidden ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
    });
  };
  bindToggle('togglePasswordBtn', fields.password);
  bindToggle('toggleConfirmPasswordBtn', fields.confirmPassword);

  const resetFormState = () => {
    form.reset();
    document.querySelectorAll('.val-group').forEach(g => g.classList.remove('is-valid', 'is-invalid'));
    document.querySelectorAll('.status-indicator').forEach(s => { s.innerHTML = ''; });
    document.querySelectorAll('.val-error-message').forEach(e => { e.textContent = ''; });
    updatePasswordStrength('');
  };

  document.getElementById('valResetBtn')?.addEventListener('click', resetFormState);

  document.getElementById('btnTestValid')?.addEventListener('click', () => {
    fields.fullName.value = 'Mohanesh V';
    fields.email.value = 'mohaneshv32007@gmail.com';
    fields.phone.value = '9876543210';
    fields.password.value = 'SweetHeart@2026';
    fields.confirmPassword.value = 'SweetHeart@2026';
    fields.terms.checked = true;
    Object.values(validators).forEach(fn => fn());
  });

  document.getElementById('btnTestInvalid')?.addEventListener('click', () => {
    fields.fullName.value = 'M1';
    fields.email.value = 'invalid-email';
    fields.phone.value = '12345';
    fields.password.value = 'weak';
    fields.confirmPassword.value = 'mismatch';
    fields.terms.checked = false;
    Object.values(validators).forEach(fn => fn());
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const allValid = Object.values(validators).map(fn => fn()).every(Boolean);
    if (!allValid) {
      showToast('Please fix the highlighted VIP registration fields.');
      return;
    }
    const memberName = fields.fullName.value.trim();
    showToast(`Welcome to Chef Mohannn's VIP Club, <strong>${memberName}</strong>! Your 15% voucher is ready.`);
    resetFormState();
  });
}
