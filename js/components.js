/* ============================================================
   LUXE SHOP - Shared Components (Header + Footer)
   Injected into each page via JS
   ============================================================ */

function renderHeader(activePage = '') {
  const navItems = [
    { label: 'Home', href: '../index.html', key: 'home' },
    {
      label: 'Products', href: '../pages/products.html', key: 'products',
      children: ['Electronics', 'Fashion', 'Home & Living', 'Sports', 'Beauty']
    },
    {
      label: 'Categories', href: '#', key: 'categories',
      children: ['New Arrivals', 'Best Sellers', 'Sale Items', 'Bundles']
    },
    { label: 'Deals', href: '#', key: 'deals' },
    { label: 'About', href: '#', key: 'about' },
    { label: 'Contact', href: '#', key: 'contact' },
  ];

  const navHTML = navItems.map(item => `
    <li class="nav-item">
      <a href="${item.href}" class="nav-link ${activePage === item.key ? 'active' : ''}">
        ${item.label}
        ${item.children ? '<span class="nav-arrow">▼</span>' : ''}
      </a>
      ${item.children ? `
        <div class="dropdown-menu">
          ${item.children.map(child => `
            <a href="${item.href}" class="dropdown-item">
              <span>›</span> ${child}
            </a>
          `).join('')}
        </div>
      ` : ''}
    </li>
  `).join('');

  return `
    <div class="announcement-bar" id="announcementBar">
      🎉 Free shipping on orders over $50! Use code <strong>LUXESHIP</strong> at checkout.
      <a href="#">Shop Now</a>
      <button class="announcement-close" onclick="document.getElementById('announcementBar').remove()">✕</button>
    </div>
    <header class="site-header" id="siteHeader">
      <div class="container">
        <div class="header-inner">
          <!-- Logo -->
          <a href="../index.html" class="site-logo">
            <div class="logo-icon">✦</div>
            <span class="logo-text">Luxe<span>Shop</span></span>
          </a>
          <!-- Search -->
          <div class="search-bar">
            <input type="text" id="searchInput" placeholder="Search for products, brands..." autocomplete="off" />
            <button onclick="handleSearch()" aria-label="Search">🔍</button>
            <div class="search-suggestions" id="searchSuggestions"></div>
          </div>
          <!-- Actions -->
          <div class="header-actions">
            <button class="header-action-btn" title="Wishlist" onclick="location.href='#'">
              ♡
              <span class="count-badge">3</span>
            </button>
            <button class="header-action-btn" title="Cart" onclick="openCart()">
              🛒
              <span class="count-badge" id="cartCount">2</span>
            </button>
            <button class="header-action-btn" title="Account" onclick="location.href='#'">
              👤
            </button>
          </div>
        </div>
      </div>
    </header>
    <nav class="main-nav">
      <div class="container">
        <ul style="display:flex; align-items:center; margin:0; padding:0; list-style:none; width:100%;">
          ${navHTML}
          <li class="nav-promo" style="margin-left:auto; padding:0 0 0 24px; border-left:1px solid rgba(255,255,255,0.15); display:flex; align-items:center; gap:12px;">
            <span class="nav-promo-text">⚡ Flash Sale — Up to 60% OFF</span>
          </li>
        </ul>
      </div>
    </nav>
  `;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <!-- Brand Column -->
          <div class="footer-brand">
            <a href="../index.html" class="site-logo" style="margin-bottom:16px; display:inline-flex;">
              <div class="logo-icon" style="background:var(--color-accent);">✦</div>
              <span class="logo-text" style="color:white; margin-left:8px;">Luxe<span style="color:var(--color-accent)">Shop</span></span>
            </a>
            <p class="footer-tagline">
              Your premier destination for curated, high-quality products. We bring you the best from around the world, delivered to your doorstep.
            </p>
            <div class="footer-social">
              <a href="#" class="social-btn" title="Facebook">f</a>
              <a href="#" class="social-btn" title="Twitter">𝕏</a>
              <a href="#" class="social-btn" title="Instagram">📸</a>
              <a href="#" class="social-btn" title="Pinterest">P</a>
              <a href="#" class="social-btn" title="YouTube">▶</a>
            </div>
          </div>
          <!-- Quick Links -->
          <div>
            <h4 class="footer-col-title">Quick Links</h4>
            <div class="footer-links">
              <a href="../index.html">Home</a>
              <a href="../pages/products.html">All Products</a>
              <a href="#">New Arrivals</a>
              <a href="#">Best Sellers</a>
              <a href="#">Sale & Offers</a>
              <a href="#">Gift Cards</a>
            </div>
          </div>
          <!-- Customer Service -->
          <div>
            <h4 class="footer-col-title">Customer Service</h4>
            <div class="footer-links">
              <a href="#">Help Center</a>
              <a href="#">Track Your Order</a>
              <a href="#">Returns & Exchanges</a>
              <a href="#">Shipping Policy</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
          <!-- Newsletter -->
          <div>
            <h4 class="footer-col-title">Stay Updated</h4>
            <p style="font-size:0.875rem; color:rgba(255,255,255,0.6); margin-bottom:16px; line-height:1.6;">
              Get exclusive deals and new arrival alerts straight to your inbox.
            </p>
            <div class="footer-newsletter">
              <div class="newsletter-form">
                <input type="email" placeholder="Your email address" />
                <button onclick="subscribeNewsletter(this)">→</button>
              </div>
            </div>
            <div style="margin-top:20px;">
              <p style="font-size:0.75rem; color:rgba(255,255,255,0.5); margin-bottom:10px; font-weight:600; letter-spacing:0.1em; text-transform:uppercase;">Contact</p>
              <p style="font-size:0.8rem; color:rgba(255,255,255,0.6); line-height:1.8;">
                📧 support@luxeshop.com<br>
                📞 +1 (800) 555-LUXE<br>
                📍 123 Fashion Ave, New York
              </p>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="footer-copyright">© 2025 LuxeShop. All rights reserved. Made with ♥</p>
          <div class="footer-payment-icons">
            <span class="payment-icon">VISA</span>
            <span class="payment-icon">MC</span>
            <span class="payment-icon">AMEX</span>
            <span class="payment-icon">PayPal</span>
            <span class="payment-icon">ApplePay</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// Inject header/footer on page load
document.addEventListener('DOMContentLoaded', function () {
  const headerTarget = document.getElementById('header-placeholder');
  const footerTarget = document.getElementById('footer-placeholder');
  const activePage = document.body.dataset.page || '';

  if (headerTarget) headerTarget.innerHTML = renderHeader(activePage);
  if (footerTarget) footerTarget.innerHTML = renderFooter();

  // Sticky header shadow
  const header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    });
  }
});

// --- Search Suggestions ---
const searchTerms = ['Wireless Headphones', 'Smart Watch', 'Running Shoes', 'Leather Jacket', 'Coffee Maker', 'Yoga Mat', 'Sunglasses', 'Laptop Bag', 'Perfume', 'Sneakers'];

function handleSearch() {
  const query = document.getElementById('searchInput')?.value;
  if (query && query.length > 1) {
    alert(`Searching for: "${query}".\n\nIn a real app, this would redirect to the products page with search results.`);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const input = document.getElementById('searchInput');
  const suggestions = document.getElementById('searchSuggestions');
  if (!input || !suggestions) return;

  input.addEventListener('input', function () {
    const val = this.value.toLowerCase();
    if (val.length < 2) { suggestions.innerHTML = ''; suggestions.style.display = 'none'; return; }
    const matches = searchTerms.filter(t => t.toLowerCase().includes(val));
    if (matches.length === 0) { suggestions.style.display = 'none'; return; }
    suggestions.innerHTML = matches.map(m => `<div class="suggestion-item" onclick="selectSuggestion('${m}')">${m}</div>`).join('');
    suggestions.style.cssText = 'display:block; position:absolute; top:100%; left:0; right:0; background:white; border:1px solid var(--color-border); border-radius:var(--radius-sm); box-shadow:var(--shadow-md); z-index:999; margin-top:4px; overflow:hidden;';
    suggestions.querySelectorAll('.suggestion-item').forEach(el => {
      el.style.cssText = 'padding:10px 16px; font-size:0.875rem; cursor:pointer; border-bottom:1px solid var(--color-border); color:var(--color-text);';
      el.addEventListener('mouseenter', () => el.style.background = 'var(--color-off-white)');
      el.addEventListener('mouseleave', () => el.style.background = '');
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-bar')) {
      suggestions.style.display = 'none';
    }
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleSearch();
  });
});

function selectSuggestion(val) {
  const input = document.getElementById('searchInput');
  const suggestions = document.getElementById('searchSuggestions');
  if (input) input.value = val;
  if (suggestions) suggestions.style.display = 'none';
}

// --- Cart State ---
let cartCount = 2;
function openCart() {
  alert(`🛒 Cart (${cartCount} items)\n\nIn a real app, a cart sidebar/modal would open here.`);
}

function addToCart(productName) {
  cartCount++;
  const badge = document.getElementById('cartCount');
  if (badge) badge.textContent = cartCount;
  showToast(`✓ "${productName}" added to cart!`);
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:30px; left:50%; transform:translateX(-50%);
    background:var(--color-primary); color:white; padding:14px 28px;
    border-radius:var(--radius-sm); font-size:0.875rem; font-weight:500;
    z-index:9999; box-shadow:var(--shadow-lg); white-space:nowrap;
    animation: fadeInUp 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function subscribeNewsletter(btn) {
  const input = btn.previousElementSibling;
  if (input && input.value) {
    showToast('✓ Subscribed! Welcome to LuxeShop.');
    input.value = '';
  } else {
    showToast('Please enter your email address.');
  }
}
