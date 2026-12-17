const CART_KEY = 'smart-cart';

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function writeCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  document.dispatchEvent(new CustomEvent('cartupdated'));
}

function addToCart(productId, quantity = 1) {
  const cart = readCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.quantity += quantity;
  else cart.push({ id: productId, quantity });
  writeCart(cart);
  const product = window.SmartProducts.products.find((item) => item.id === productId);
  window.SmartUI.toast(`${product?.name || 'Product'} added to cart successfully!`);
}

function updateQuantity(productId, quantity) {
  const cart = readCart().map((item) => item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item);
  writeCart(cart);
}

function removeFromCart(productId) {
  writeCart(readCart().filter((item) => item.id !== productId));
  const product = window.SmartProducts.products.find((item) => item.id === productId);
  window.SmartUI.toast(`${product?.name || 'Product'} removed from cart.`);
}

function cartDetails() {
  return readCart().map((item) => {
    const product = window.SmartProducts.products.find((candidate) => candidate.id === item.id);
    return product ? { ...product, quantity: item.quantity } : null;
  }).filter(Boolean);
}

function cartTotals() {
  const items = cartDetails();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 49;
  return { items, subtotal, delivery, total: subtotal + delivery };
}

function updateCartCount() {
  const count = readCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('[data-cart-count]').forEach((element) => { element.textContent = count; });
}

function renderCartPage() {
  const cartList = document.querySelector('[data-cart-list]');
  const summary = document.querySelector('[data-cart-summary]');
  if (!cartList || !summary) return;
  const { items, subtotal, delivery, total } = cartTotals();
  if (!items.length) {
    cartList.innerHTML = '<div class="empty-cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 9h14l-1 11H6L5 9Z"/><path d="M9 9a3 3 0 0 1 6 0"/></svg><h3>Your cart is waiting for something good.</h3><p>Explore our handpicked collections and add a few favourites.</p><a class="btn btn-primary" href="products.html">Start shopping</a></div>';
  } else {
    cartList.innerHTML = `<h2>Your bag <span class="result-count">(${items.reduce((sum, item) => sum + item.quantity, 0)} items)</span></h2>${items.map((item) => `<div class="cart-item"><div class="cart-item-image"><img src="${item.image}" alt="${item.name}"></div><div><h3>${item.name}</h3><p>${item.brand} · ${item.stock}</p><div class="quantity-control"><button type="button" data-quantity-action="decrease" data-product-id="${item.id}">−</button><input value="${item.quantity}" aria-label="Quantity for ${item.name}" data-quantity-input="${item.id}" inputmode="numeric"><button type="button" data-quantity-action="increase" data-product-id="${item.id}">+</button></div></div><div class="item-total">${window.SmartProducts.formatPrice(item.price * item.quantity)}<button class="remove-item" type="button" data-remove-product="${item.id}">Remove</button></div></div>`).join('')}`;
    cartList.querySelectorAll('[data-quantity-action]').forEach((button) => button.addEventListener('click', () => {
      const id = button.dataset.productId;
      const current = readCart().find((item) => item.id === id)?.quantity || 1;
      updateQuantity(id, button.dataset.quantityAction === 'increase' ? current + 1 : Math.max(1, current - 1));
    }));
    cartList.querySelectorAll('[data-quantity-input]').forEach((input) => input.addEventListener('change', () => updateQuantity(input.dataset.quantityInput, Number(input.value) || 1)));
    cartList.querySelectorAll('[data-remove-product]').forEach((button) => button.addEventListener('click', () => removeFromCart(button.dataset.removeProduct)));
  }
  summary.innerHTML = `<h2>Order summary</h2><div class="summary-row"><span>Subtotal</span><strong>${window.SmartProducts.formatPrice(subtotal)}</strong></div><div class="summary-row"><span>Delivery</span><strong>${delivery ? window.SmartProducts.formatPrice(delivery) : 'FREE'}</strong></div><div class="free-delivery">${delivery ? `Add ${window.SmartProducts.formatPrice(499 - subtotal)} more for free delivery.` : 'You have unlocked free delivery.'}</div><div class="summary-row total"><span>Total</span><strong>${window.SmartProducts.formatPrice(total)}</strong></div><a class="btn btn-primary full-btn ${items.length ? '' : 'disabled'}" href="${items.length ? 'checkout.html' : 'products.html'}">Proceed to checkout</a><p class="result-count" style="text-align:center;margin:13px 0 0">Taxes included where applicable</p>`;
}

window.SmartCart = { add: addToCart, update: updateQuantity, remove: removeFromCart, details: cartDetails, totals: cartTotals };
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCartPage();
  document.addEventListener('cartupdated', () => {
    updateCartCount();
    renderCartPage();
    renderCheckoutSummary();
  });
});

function renderCheckoutSummary() {
  const target = document.querySelector('[data-checkout-summary]');
  if (!target) return;
  const { items, subtotal, delivery, total } = cartTotals();
  target.innerHTML = `<h2>Order summary</h2>${items.map((item) => `<div class="cart-mini"><img src="${item.image}" alt="${item.name}"><div><h3>${item.name}</h3><span>Qty ${item.quantity}</span></div><strong style="margin-left:auto;font-size:12px">${window.SmartProducts.formatPrice(item.price * item.quantity)}</strong></div>`).join('') || '<p class="result-count">Your cart is empty. Add an item before checkout.</p>'}<div class="summary-row"><span>Subtotal</span><strong>${window.SmartProducts.formatPrice(subtotal)}</strong></div><div class="summary-row"><span>Delivery</span><strong>${delivery ? window.SmartProducts.formatPrice(delivery) : 'FREE'}</strong></div><div class="summary-row total"><span>Total</span><strong>${window.SmartProducts.formatPrice(total)}</strong></div>`;
}
document.addEventListener('DOMContentLoaded', renderCheckoutSummary);
