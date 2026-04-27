// Cart Page
async function loadCartPage() {
  const app = document.getElementById('app');

  try {
    const result = await api.getCart();
    const { items, total, itemCount } = result.data;

    if (items.length === 0) {
      app.innerHTML = `
        <div class="page-header">
          <h2>Your Cart</h2>
        </div>
        <div class="empty-state">
          <div class="empty-state-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Start adding some fresh groceries to your cart!</p>
          <button class="btn-continue-shopping" onclick="navigateTo('home')">
            ← Browse Products
          </button>
        </div>
      `;
      return;
    }

    const deliveryFee = total > 500 ? 0 : 49;
    const grandTotal = +(total + deliveryFee).toFixed(2);

    app.innerHTML = `
      <div class="page-header">
        <h2>Your Cart</h2>
        <p>${itemCount} item${itemCount > 1 ? 's' : ''} in your cart</p>
      </div>
      <div class="cart-layout">
        <div class="cart-items-list" id="cart-items-list"></div>
        <div class="cart-summary">
          <h3>Order Summary</h3>
          <div class="summary-row">
            <span class="summary-label">Subtotal (${itemCount} items)</span>
            <span class="summary-value">₹${total.toFixed(2)}</span>
          </div>
          <div class="summary-row">
            <span class="summary-label">Delivery</span>
            <span class="summary-value" style="color: ${deliveryFee === 0 ? 'var(--primary-light)' : 'inherit'}">
              ${deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee.toFixed(2)}
            </span>
          </div>
          ${deliveryFee > 0 ? `<div style="font-size:12px; color: var(--text-muted); padding: 4px 0;">Add ₹${(500 - total).toFixed(2)} more for free delivery</div>` : ''}
          <div class="summary-row total">
            <span class="summary-label">Total</span>
            <span class="summary-value">₹${grandTotal.toFixed(2)}</span>
          </div>
          <button class="btn-checkout" onclick="navigateTo('checkout')">
            Proceed to Checkout →
          </button>
          <button class="btn-clear-cart" onclick="handleClearCart()">
            Clear Cart
          </button>
        </div>
      </div>
    `;

    const list = document.getElementById('cart-items-list');
    items.forEach(item => {
      list.appendChild(createCartItemElement(item));
    });
  } catch (e) {
    app.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">⚠️</div>
        <h3>Failed to load cart</h3>
        <p>Please try again</p>
      </div>
    `;
  }
}

async function handleClearCart() {
  try {
    await api.clearCart();
    showToast('Cart cleared');
    await loadCartPage();
    updateCartBadge();
  } catch (e) {
    showToast('Failed to clear cart', 'error');
  }
}
