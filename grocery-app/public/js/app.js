// Main App — Router and initialization
window.currentPage = 'home';

function navigateTo(page) {
  window.currentPage = page;
  setActiveNav(page);
  window.scrollTo({ top: 0, behavior: 'smooth' });

  switch (page) {
    case 'home':
      loadHomePage();
      break;
    case 'cart':
      loadCartPage();
      break;
    case 'checkout':
      loadCheckoutPage();
      break;
    case 'orders':
      loadOrdersPage();
      break;
    default:
      loadHomePage();
  }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  updateCartBadge();
  navigateTo('home');
});
