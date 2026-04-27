// Cart Item component
function createCartItemElement(item) {
  const el = document.createElement('div');
  el.className = 'cart-item';
  el.id = `cart-item-${item.productId}`;

  el.innerHTML = `
    <img class="cart-item-image" src="${item.product.image}" alt="${item.product.name}"
         onerror="this.src='https://via.placeholder.com/80x80/1a2332/94a3b8?text=Item'">
    <div class="cart-item-info">
      <div class="cart-item-name">${item.product.name}</div>
      <div class="cart-item-price">₹${item.product.price} / ${item.product.unit}</div>
    </div>
    <div class="qty-control">
      <button class="qty-btn" onclick="handleUpdateQty(${item.productId}, ${item.quantity - 1})">−</button>
      <span class="qty-value">${item.quantity}</span>
      <button class="qty-btn" onclick="handleUpdateQty(${item.productId}, ${item.quantity + 1})">+</button>
    </div>
    <span class="cart-item-subtotal">₹${item.subtotal.toFixed(2)}</span>
    <button class="cart-item-remove" onclick="handleRemoveItem(${item.productId})" title="Remove item">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      </svg>
    </button>
  `;

  return el;
}

async function handleUpdateQty(productId, newQty) {
  try {
    if (newQty < 1) {
      await handleRemoveItem(productId);
      return;
    }
    await api.updateCartItem(productId, newQty);
    await loadCartPage();
    updateCartBadge();
  } catch (e) {
    showToast('Failed to update quantity', 'error');
  }
}

async function handleRemoveItem(productId) {
  try {
    await api.removeFromCart(productId);
    showToast('Item removed from cart');
    await loadCartPage();
    updateCartBadge();
  } catch (e) {
    showToast('Failed to remove item', 'error');
  }
}
