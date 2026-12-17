function toast(message) {
  let element = document.querySelector('.toast');
  if (!element) {
    element = document.createElement('div');
    element.className = 'toast';
    document.body.appendChild(element);
  }
  element.textContent = message;
  element.classList.add('show');
  window.clearTimeout(window.__smartToastTimer);
  window.__smartToastTimer = window.setTimeout(() => element.classList.remove('show'), 2800);
}

function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === page || (page === 'index.html' && href === 'index.html')) link.classList.add('active');
  });
}

function setupMobileMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const links = document.querySelector('.nav-links');
  toggle?.addEventListener('click', () => links?.classList.toggle('open'));
}

function setupSearch() {
  const input = document.querySelector('[data-global-search]');
  const button = document.querySelector('[data-global-search-button]');
  const submit = () => {
    const query = input?.value.trim() || '';
    window.location.href = `products.html${query ? `?search=${encodeURIComponent(query)}` : ''}`;
  };
  input?.addEventListener('keydown', (event) => { if (event.key === 'Enter') submit(); });
  button?.addEventListener('click', submit);
}

const WISHLIST_KEY = 'smart-wishlist';

function readWishlist() {
  try {
    const stored = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function writeWishlist(ids) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
  document.dispatchEvent(new CustomEvent('wishlistupdated'));
}

function isWishlisted(productId) {
  return readWishlist().includes(productId);
}

function syncWishlistHearts() {
  document.querySelectorAll('[data-wishlist]').forEach((button) => {
    const saved = isWishlisted(button.dataset.wishlist);
    button.classList.toggle('saved', saved);
    button.style.color = saved ? 'var(--orange-600)' : '';
  });
}

function setupButtons() {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('.add-to-cart');
    if (target) window.SmartCart.add(target.dataset.productId, 1);
    const wishlist = event.target.closest('[data-wishlist]');
    if (wishlist) {
      const productId = wishlist.dataset.wishlist;
      const product = window.SmartProducts.products.find((item) => item.id === productId);
      const savedIds = readWishlist();
      if (savedIds.includes(productId)) {
        writeWishlist(savedIds.filter((id) => id !== productId));
        toast(`${product?.name || 'Product'} removed from your wishlist.`);
      } else {
        writeWishlist([...savedIds, productId]);
        toast(`${product?.name || 'Product'} added to your wishlist successfully!`);
      }
    }
  });
  document.addEventListener('wishlistupdated', syncWishlistHearts);
}

function setupNewsletter() {
  document.querySelectorAll('[data-newsletter]').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.reset();
    toast('You are on the list. Watch your inbox for the next S MART drop.');
  }));
}

function setupAuth() {
  document.querySelectorAll('[data-auth-form]').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = form.querySelector('.form-message');
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const password = form.querySelector('[name="password"]');
    const confirm = form.querySelector('[name="confirm-password"]');
    if (confirm && password.value !== confirm.value) {
      message.textContent = 'Passwords do not match. Please try again.';
      message.classList.add('show');
      return;
    }
    message.textContent = form.dataset.authForm === 'register' ? 'Account created for this demo. Taking you to the shop…' : 'Welcome back. Taking you to the shop…';
    message.classList.add('show');
    window.setTimeout(() => { window.location.href = 'products.html'; }, 900);
  }));
  document.querySelectorAll('[data-password-toggle]').forEach((toggle) => toggle.addEventListener('change', () => {
    const input = document.querySelector(toggle.dataset.passwordToggle);
    if (input) input.type = toggle.checked ? 'text' : 'password';
  }));
}

function setupCheckout() {
  const form = document.querySelector('[data-checkout-form]');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!window.SmartCart.totals().items.length) {
      toast('Your cart is empty. Add a product before checking out.');
      return;
    }
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    localStorage.setItem('smart-last-order', `SM${Math.floor(100000 + Math.random() * 899999)}`);
    localStorage.removeItem('smart-cart');
    window.location.href = 'order-success.html';
  });
}

function setupContactAndReviewForms() {
  document.querySelectorAll('[data-feedback-form]').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const message = form.querySelector('.form-message');
    message.textContent = form.dataset.feedbackForm === 'review' ? 'Thanks for sharing your experience. Your review is now pending approval.' : 'Thanks for reaching out. Our team will reply within one business day.';
    message.classList.add('show');
    form.reset();
  }));
}

function renderWishlistPage() {
  const grid = document.querySelector('[data-wishlist-grid]');
  if (!grid) return;
  const products = readWishlist()
    .map((id) => window.SmartProducts.products.find((item) => item.id === id))
    .filter(Boolean);
  const count = document.querySelector('[data-wishlist-count]');
  if (count) count.textContent = `${products.length} item${products.length === 1 ? '' : 's'} saved`;
  if (!products.length) {
    grid.innerHTML = '<div class="empty-cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20.8 8.9c0 5.3-8.8 10.1-8.8 10.1S3.2 14.2 3.2 8.9A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.8 2.5Z"/></svg><h3>Your wishlist is empty.</h3><p>Tap the heart on any product to save it here for later.</p><a class="btn btn-primary" href="products.html">Browse products</a></div>';
    return;
  }
  window.SmartProducts.renderProductCards(grid, products);
  syncWishlistHearts();
}

window.SmartUI = { toast };
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  setupMobileMenu();
  setupSearch();
  setupButtons();
  setupNewsletter();
  setupAuth();
  setupCheckout();
  setupContactAndReviewForms();
  syncWishlistHearts();
  renderWishlistPage();
  const catalogSearch = document.querySelector('[data-catalog-search]');
  const query = new URLSearchParams(window.location.search).get('search');
  if (catalogSearch && query) { catalogSearch.value = query; catalogSearch.dispatchEvent(new Event('input')); }
  const orderNumber = document.querySelector('[data-order-number]');
  if (orderNumber) orderNumber.textContent = localStorage.getItem('smart-last-order') || 'SM241204';
});
