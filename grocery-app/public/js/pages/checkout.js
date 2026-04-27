// Checkout Page
async function loadCheckoutPage() {
  const app = document.getElementById('app');

  try {
    const result = await api.getCart();
    const { items, total, itemCount } = result.data;

    if (items.length === 0) {
      navigateTo('cart');
      return;
    }

    const deliveryFee = total > 500 ? 0 : 49;
    const grandTotal = +(total + deliveryFee).toFixed(2);

    app.innerHTML = `
      <div class="page-header">
        <h2>Checkout</h2>
        <p>Complete your order</p>
      </div>
      <div class="checkout-layout">
        <div class="checkout-form" id="checkout-form">
          <h3>📦 Delivery Details</h3>
          <div class="form-group">
            <label for="customer-name">Full Name</label>
            <input type="text" id="customer-name" placeholder="Enter your full name" required>
          </div>
          <div class="form-group">
            <label for="customer-phone">Phone Number</label>
            <input type="tel" id="customer-phone" placeholder="Enter your phone number" required>
          </div>
          <div class="form-group">
            <label for="customer-address">Delivery Address</label>
            <textarea id="customer-address" placeholder="Enter your complete delivery address" required></textarea>
          </div>
          <button class="btn-place-order" id="btn-place-order" onclick="handlePlaceOrder()">
            🛒 Place Order — ₹${grandTotal.toFixed(2)}
          </button>
        </div>

        <div class="cart-summary">
          <h3>Order Summary</h3>
          ${items.map(item => `
            <div class="summary-row">
              <span class="summary-label">${item.product.name} × ${item.quantity}</span>
              <span class="summary-value">₹${item.subtotal.toFixed(2)}</span>
            </div>
          `).join('')}
          <div class="summary-row">
            <span class="summary-label">Delivery</span>
            <span class="summary-value" style="color: ${deliveryFee === 0 ? 'var(--primary-light)' : 'inherit'}">
              ${deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee.toFixed(2)}
            </span>
          </div>
          <div class="summary-row total">
            <span class="summary-label">Total</span>
            <span class="summary-value">₹${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    `;
  } catch (e) {
    app.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">⚠️</div>
        <h3>Failed to load checkout</h3>
        <p>Please try again</p>
      </div>
    `;
  }
}

async function handlePlaceOrder() {
  const customerName = document.getElementById('customer-name').value.trim();
  const phone = document.getElementById('customer-phone').value.trim();
  const address = document.getElementById('customer-address').value.trim();

  if (!customerName || !phone || !address) {
    showToast('Please fill in all delivery details', 'error');
    return;
  }

  const btn = document.getElementById('btn-place-order');
  btn.disabled = true;
  btn.innerHTML = '<div class="spinner" style="width:20px;height:20px;border-width:2px;"></div> Processing...';

  try {
    const result = await api.placeOrder({ customerName, phone, address });

    if (result.success) {
      updateCartBadge();
      showOrderConfirmation(result.data);
    } else {
      showToast(result.message || 'Failed to place order', 'error');
      btn.disabled = false;
      btn.innerHTML = '🛒 Place Order';
    }
  } catch (e) {
    showToast('Failed to place order', 'error');
    btn.disabled = false;
    btn.innerHTML = '🛒 Place Order';
  }
}

function showOrderConfirmation(order) {
  const app = document.getElementById('app');
  const date = new Date(order.createdAt).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  app.innerHTML = `
    <div class="order-confirmation">
      <div class="success-icon">✓</div>
      <h2>Order Placed Successfully!</h2>
      <p class="order-id">Order #${order.id.slice(0, 8).toUpperCase()}</p>

      <div class="order-details-card">
        <h4>Order Details</h4>
        ${order.items.map(item => `
          <div class="order-detail-row">
            <span>${item.productName} × ${item.quantity}</span>
            <span>₹${item.subtotal.toFixed(2)}</span>
          </div>
        `).join('')}
        <div class="order-detail-row" style="border-top: 1px solid var(--border); padding-top: 12px; margin-top: 12px; font-weight: 700;">
          <span>Total</span>
          <span style="color: var(--primary-light); font-size: 18px;">₹${order.total.toFixed(2)}</span>
        </div>
        <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border); font-size: 13px; color: var(--text-muted);">
          <p><strong style="color: var(--text-secondary);">Delivering to:</strong> ${order.customerName}</p>
          <p>${order.address}</p>
          <p>${order.phone}</p>
          <p style="margin-top: 8px;">${date}</p>
        </div>
      </div>

      <button class="btn-continue-shopping" style="margin-top: 32px;" onclick="navigateTo('home')">
        ← Continue Shopping
      </button>
    </div>
  `;
}
