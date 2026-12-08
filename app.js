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
  
  const filteredProducts = activeCategory === 'all' 
    ? BAKERY_PRODUCTS 
    : BAKERY_PRODUCTS.filter(p => p.category === activeCategory);

  productsGrid.innerHTML = filteredProducts.map(product => `
    <div class="product-card" data-id="${product.id}">
      <div class="product-img-box">
        <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
        <span class="product-category-tag">${product.categoryLabel}</span>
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

// --- 6. CATEGORY FILTER ---
function setupFilterListeners() {
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.getAttribute('data-category');
      renderProducts();
    });
  });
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

function saveCart() {
  localStorage.setItem('mohann_sweetheart_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (cartCountBadge) cartCountBadge.textContent = totalCount;
  if (mobCartBadge) mobCartBadge.textContent = totalCount;
  if (cartTotalItems) cartTotalItems.textContent = totalCount;
  if (cartTotalPrice) cartTotalPrice.textContent = `₹${totalPrice.toFixed(2)}`;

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

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    if (navbar) {
      if (scrollY > 50) {
        navbar.style.boxShadow = '0 10px 25px rgba(102, 70, 39, 0.08)';
      } else {
        navbar.style.boxShadow = 'none';
      }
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
