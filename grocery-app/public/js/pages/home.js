// Home Page — Product listing with categories, search, and sort
const CATEGORIES = [
  { key: 'all', label: 'All', icon: '🏪' },
  { key: 'fruits', label: 'Fruits', icon: '🍎' },
  { key: 'vegetables', label: 'Vegetables', icon: '🥦' },
  { key: 'dairy', label: 'Dairy', icon: '🥛' },
  { key: 'bakery', label: 'Bakery', icon: '🍞' },
  { key: 'beverages', label: 'Beverages', icon: '🥤' },
  { key: 'snacks', label: 'Snacks', icon: '🍿' }
];

let currentCategory = 'all';
let currentSort = '';

async function loadHomePage(options = {}) {
  const app = document.getElementById('app');

  const params = {};
  if (currentCategory && currentCategory !== 'all') params.category = currentCategory;
  if (currentSort) params.sort = currentSort;
  if (options.search) params.search = options.search;

  // Build page structure only if not already on home
  if (window.currentPage !== 'home' || !document.querySelector('.hero-section')) {
    app.innerHTML = `
      <section class="hero-section">
        <h1>Fresh Groceries,<br>Delivered to You</h1>
        <p>Shop premium quality groceries from the comfort of your home</p>
      </section>

      <div class="category-bar" id="category-bar"></div>

      <div class="sort-bar">
        <span class="results-count" id="results-count">Loading...</span>
        <select class="sort-select" id="sort-select" onchange="handleSortChange(this.value)">
          <option value="">Sort by</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Best Rating</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>

      <div class="product-grid" id="product-grid">
        <div class="loading-spinner"><div class="spinner"></div></div>
      </div>
    `;

    renderCategories();
  }

  // Set sort select value
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.value = currentSort;

  try {
    const result = await api.getProducts(params);
    const grid = document.getElementById('product-grid');
    const countEl = document.getElementById('results-count');

    if (result.data.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1">
          <div class="empty-state-icon">🔍</div>
          <h3>No products found</h3>
          <p>Try adjusting your search or category filters</p>
          <button class="btn-continue-shopping" onclick="currentCategory='all'; currentSort=''; loadHomePage()">
            Show All Products
          </button>
        </div>
      `;
    } else {
      grid.innerHTML = '';
      result.data.forEach(product => {
        grid.appendChild(createProductCard(product));
      });
    }

    countEl.innerHTML = `Showing <span>${result.count}</span> products`;
  } catch (e) {
    document.getElementById('product-grid').innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1">
        <div class="empty-state-icon">⚠️</div>
        <h3>Failed to load products</h3>
        <p>Please check your connection and try again</p>
      </div>
    `;
  }
}

function renderCategories() {
  const bar = document.getElementById('category-bar');
  if (!bar) return;

  bar.innerHTML = CATEGORIES.map(cat => `
    <button class="category-chip ${cat.key === currentCategory ? 'active' : ''}"
            id="cat-${cat.key}"
            onclick="handleCategoryChange('${cat.key}')">
      <span class="chip-icon">${cat.icon}</span>${cat.label}
    </button>
  `).join('');
}

function handleCategoryChange(category) {
  currentCategory = category;
  renderCategories();
  loadHomePage();
}

function handleSortChange(sort) {
  currentSort = sort;
  loadHomePage();
}

function filterByCategory(category) {
  currentCategory = category;
  currentSort = '';
  navigateTo('home');
}
