// Header component — scroll effects and badge updates
function initHeader() {
  const header = document.getElementById('main-header');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  });

  // Search handler
  const searchInput = document.getElementById('search-input');
  let searchTimeout;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      if (window.currentPage === 'home') {
        loadHomePage({ search: e.target.value });
      }
    }, 300);
  });
}

async function updateCartBadge() {
  try {
    const result = await api.getCart();
    const badge = document.getElementById('cart-badge');
    const count = result.data.itemCount;
    badge.textContent = count;
    badge.classList.toggle('visible', count > 0);
    badge.classList.add('bounce');
    setTimeout(() => badge.classList.remove('bounce'), 400);
  } catch (e) {
    // Silently fail
  }
}

function setActiveNav(page) {
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  const navBtn = document.getElementById(`nav-${page}`);
  if (navBtn) navBtn.classList.add('active');
}
