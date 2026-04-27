// Product Card component
function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.id = `product-${product.id}`;

  const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');

  card.innerHTML = `
    <div class="product-card-image-wrap">
      <img class="product-card-image" src="${product.image}" alt="${product.name}" loading="lazy"
           onerror="this.src='https://via.placeholder.com/400x300/1a2332/94a3b8?text=${encodeURIComponent(product.name)}'">
      <span class="product-card-category">${product.category}</span>
    </div>
    <div class="product-card-body">
      <h3 class="product-card-name">${product.name}</h3>
      <p class="product-card-desc">${product.description}</p>
      <div class="product-card-meta">
        <span class="product-card-price">₹${product.price} <span class="unit">/ ${product.unit}</span></span>
        <span class="product-card-rating">★ ${product.rating}</span>
      </div>
    </div>
    <div class="product-card-actions">
      <button class="btn-add-cart" id="add-btn-${product.id}" onclick="handleAddToCart(${product.id}, this, event)">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        Add to Cart
      </button>
    </div>
  `;

  return card;
}

async function handleAddToCart(productId, btn, event) {
  event.stopPropagation();
  try {
    const result = await api.addToCart(productId);
    if (result.success) {
      btn.classList.add('added');
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Added!`;
      showToast(result.message);
      updateCartBadge();

      setTimeout(() => {
        btn.classList.remove('added');
        btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> Add to Cart`;
      }, 1500);
    }
  } catch (e) {
    showToast('Failed to add item', 'error');
  }
}
