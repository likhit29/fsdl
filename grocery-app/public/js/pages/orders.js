// Orders Page
async function loadOrdersPage() {
  const app = document.getElementById('app');

  app.innerHTML = `
    <div class="page-header">
      <h2>Your Orders</h2>
      <p>Track your order history</p>
    </div>
    <div class="orders-list" id="orders-list">
      <div class="loading-spinner"><div class="spinner"></div></div>
    </div>
  `;

  try {
    const result = await api.getOrders();
    const list = document.getElementById('orders-list');

    if (result.data.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📋</div>
          <h3>No orders yet</h3>
          <p>Your order history will appear here after you place an order</p>
          <button class="btn-continue-shopping" onclick="navigateTo('home')">
            ← Start Shopping
          </button>
        </div>
      `;
      return;
    }

    list.innerHTML = '';
    result.data.forEach(order => {
      const date = new Date(order.createdAt).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });

      const card = document.createElement('div');
      card.className = 'order-card';
      card.id = `order-${order.id}`;

      card.innerHTML = `
        <div class="order-card-header">
          <span class="order-card-id">Order <span>#${order.id.slice(0, 8).toUpperCase()}</span></span>
          <span class="order-status ${order.status}">${order.status}</span>
        </div>
        <div class="order-card-items">
          ${order.items.map(item => `
            <div class="order-item-row">
              <span>${item.productName} × ${item.quantity}</span>
              <span>₹${item.subtotal.toFixed(2)}</span>
            </div>
          `).join('')}
        </div>
        <div class="order-card-footer">
          <span class="order-total">₹${order.total.toFixed(2)}</span>
          <span class="order-date">${date}</span>
        </div>
      `;

      list.appendChild(card);
    });
  } catch (e) {
    document.getElementById('orders-list').innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">⚠️</div>
        <h3>Failed to load orders</h3>
        <p>Please try again</p>
      </div>
    `;
  }
}
