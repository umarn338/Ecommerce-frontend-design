/* ============================================================
   LUXE SHOP - Main JavaScript
   Interactivity, Utilities, and Page Behaviours
   ============================================================ */

/* --- Product Data Store --- */
const products = [
  { id: 1,  name: 'Pro Wireless Headphones',     category: 'Electronics', price: 149, original: 199, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80', rating: 4.8, reviews: 234, badge: 'sale',  discount: '25%' },
  { id: 2,  name: 'Minimalist Smart Watch',       category: 'Electronics', price: 299, original: 399, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80', rating: 4.9, reviews: 187, badge: 'new',   discount: '25%' },
  { id: 3,  name: 'Premium Leather Jacket',       category: 'Fashion',     price: 189, original: 280, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80', rating: 4.7, reviews: 92,  badge: 'hot',   discount: '33%' },
  { id: 4,  name: 'Trail Running Shoes',          category: 'Sports',      price: 125, original: 175, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80', rating: 4.6, reviews: 310, badge: 'sale',  discount: '29%' },
  { id: 5,  name: 'Artisan Coffee Maker',         category: 'Home',        price: 89,  original: 120, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80', rating: 4.5, reviews: 156, badge: null,   discount: '26%' },
  { id: 6,  name: 'Designer Sunglasses',          category: 'Fashion',     price: 210, original: 310, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80', rating: 4.8, reviews: 78,  badge: 'new',   discount: '32%' },
  { id: 7,  name: 'Premium Yoga Mat',             category: 'Sports',      price: 65,  original: 90,  image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80', rating: 4.7, reviews: 203, badge: null,   discount: '28%' },
  { id: 8,  name: 'Scented Luxury Candles (Set)', category: 'Home',        price: 48,  original: 70,  image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80', rating: 4.9, reviews: 441, badge: 'hot',  discount: '31%' },
  { id: 9,  name: 'Mechanical Keyboard',          category: 'Electronics', price: 179, original: 229, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80', rating: 4.6, reviews: 128, badge: null,   discount: '22%' },
  { id: 10, name: 'Floral Perfume Eau de Parfum', category: 'Beauty',      price: 95,  original: 140, image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80', rating: 4.8, reviews: 316, badge: 'sale',  discount: '32%' },
  { id: 11, name: 'Canvas Laptop Backpack',       category: 'Fashion',     price: 79,  original: 110, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80', rating: 4.5, reviews: 189, badge: null,   discount: '28%' },
  { id: 12, name: 'Ceramic Plant Pot Set',        category: 'Home',        price: 42,  original: 60,  image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&q=80', rating: 4.7, reviews: 97,  badge: 'new',  discount: '30%' },
];

/* --- Utility: Build Product Card HTML --- */
function buildProductCard(product, linkPrefix = '') {
  const badgeHTML = product.badge
    ? `<span class="badge badge-${product.badge}">${product.badge.toUpperCase()}</span>`
    : '';

  const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

  return `
    <div class="product-card animate-fade-up">
      <a href="${linkPrefix}pages/product-detail.html?id=${product.id}">
        <div class="product-card-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <div class="product-card-badges">${badgeHTML}</div>
          <div class="product-card-actions">
            <button class="card-action-btn" title="Wishlist" onclick="event.preventDefault(); showToast('Added to wishlist!')">♡</button>
            <button class="card-action-btn" title="Quick View" onclick="event.preventDefault(); window.location='${linkPrefix}pages/product-detail.html?id=${product.id}'">👁</button>
          </div>
        </div>
      </a>
      <div class="product-card-body">
        <p class="product-category">${product.category}</p>
        <a href="${linkPrefix}pages/product-detail.html?id=${product.id}">
          <h3 class="product-name">${product.name}</h3>
        </a>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">$${product.price}</span>
          <span class="price-original">$${product.original}</span>
          <span class="price-discount">-${product.discount}</span>
        </div>
        <button class="btn btn-primary btn-sm" style="width:100%; justify-content:center;"
          onclick="addToCart('${product.name}')">
          🛒 Add to Cart
        </button>
      </div>
    </div>
  `;
}

/* --- Scroll Reveal Observer --- */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', initScrollReveal);
