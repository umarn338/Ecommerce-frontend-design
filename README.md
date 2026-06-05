# LuxeShop — eCommerce Frontend Design

A premium, fully responsive eCommerce website built with **HTML5, CSS3, and Vanilla JavaScript**. Designed with a refined, luxury aesthetic and packed with real interactivity.

---

## 📁 Project Structure

```
ecommerce-frontend-design/
├── index.html                  # Home Page
├── pages/
│   ├── products.html           # Product Listing Page
│   └── product-detail.html     # Product Detail Page
├── css/
│   ├── style.css               # Global design system, components, utilities
│   ├── home.css                # Home page specific styles
│   ├── products.css            # Product listing page styles
│   └── product-detail.css      # Product detail page styles
├── js/
│   ├── components.js           # Shared Header, Footer, Cart logic
│   └── main.js                 # Product data, utilities, interactivity
└── README.md
```

---

## 🚀 Features

### Week 1 — Header & Footer
- Sticky header with logo, search bar (with live suggestions), and action icons
- Main navigation with dropdown menus (hover-activated)
- Announcement bar with dismiss button
- Footer with brand info, links, newsletter signup, social icons, payment badges

### Week 2 — Home & Products Page
- **Hero section** with auto-play slider, CTA buttons, and animated stats
- **Trust bar** with free shipping, returns, security badges
- **Category grid** with hover zoom & overlay effect
- **Featured products** with filter tabs (by category)
- **Promo banners** (sale + new arrivals)
- **Testimonials** section
- **Product listing** with 3-column grid or list view toggle
- **Sidebar filters**: Category, Price slider, Rating, Offers/Badges
- **Sort dropdown**: Featured, Price, Rating, Reviews
- Pagination and Load More

### Week 3 — Product Detail & Interactivity
- Large image gallery with thumbnail switcher
- Product info: name, rating, price with savings badge
- **Size selector** (fashion/sports categories)
- **Color swatch** picker
- **Quantity control** (+/−)
- Add to Cart with visual feedback, Buy Now button, Wishlist toggle
- **Tabbed content**: Description, Specifications, Reviews
- Dynamic reviews with star breakdown bars
- **Review submission form** with interactive star picker
- Related products section
- JavaScript search bar with live autocomplete suggestions
- Cart count badge with toast notifications

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | `#1a1a2e` (Deep Navy) |
| Accent | `#e94560` (Crimson Red) |
| Gold | `#f5a623` |
| Font Display | Playfair Display (serif) |
| Font Body | DM Sans (sans-serif) |

---

## 🛠️ How to Run Locally

1. Clone or download the project
2. Open `index.html` in any modern browser
3. No build tools or dependencies required — pure HTML/CSS/JS

```bash
# Optional: use a local server for best experience
npx serve .
# or
python -m http.server 8000
```

---

## 🔼 How to Push to GitHub

### Step 1 — Create the repository on GitHub
1. Go to [github.com](https://github.com) and log in
2. Click the **"+"** button (top-right) → **"New repository"**
3. Name it exactly: `ecommerce-frontend-design`
4. Set to **Public**
5. Do NOT check "Add a README" (we already have one)
6. Click **"Create repository"**

### Step 2 — Install Git (if not already installed)
- **Windows**: Download from https://git-scm.com/download/win
- **Mac**: Run `xcode-select --install` in Terminal
- **Linux**: `sudo apt install git`

### Step 3 — Open Terminal / Git Bash
Navigate to your project folder:
```bash
cd path/to/ecommerce-frontend-design
```

### Step 4 — Initialize and push
```bash
# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Week 1: Initial project setup — Header, Footer, Design System"

# Add your GitHub repo as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/ecommerce-frontend-design.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 5 — Weekly commits (Week 2, 3)
After completing each week's tasks:
```bash
git add .
git commit -m "Week 2: Home page and Product Listing page complete"
git push

# Week 3:
git add .
git commit -m "Week 3: Product Detail page with full interactivity"
git push
```

### Step 6 — Enable GitHub Pages (optional, to share a live link)
1. Go to your repo on GitHub
2. Click **Settings** → **Pages**
3. Source: **Deploy from a branch** → Branch: `main` → `/ (root)`
4. Click Save — your site will be live at:
   `https://YOUR_USERNAME.github.io/ecommerce-frontend-design/`

---

## ✅ Evaluation Checklist

- [x] Semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`, `article`)
- [x] CSS custom properties (design tokens)
- [x] Flexbox + CSS Grid layouts
- [x] Hover effects on buttons, cards, links
- [x] CSS transitions and animations
- [x] JavaScript interactivity (dropdown, search, cart, filters, tabs, reviews)
- [x] Pixel-accurate spacing and typography
- [x] Organized CSS with comments
- [x] Cross-browser compatible (Chrome, Firefox, Safari, Edge)

---

*Built for the Frontend Development Internship Program | LuxeShop © 2025*
