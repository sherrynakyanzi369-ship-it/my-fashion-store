/* ============================================================
   MY FASHION STORE - script.js
   This file makes the website interactive.
   Phases covered here:
   - Phase 4: menu, search, category filtering, UI helpers
   - Phase 5: shopping cart and Local Storage
   - Phase 6: checkout and contact form handling (next)
   ============================================================ */

/* ------------------------------------------------------------
   1. FIND THE IMPORTANT PAGE ELEMENTS
   document.querySelector / getElementById returns one HTML
   element so JavaScript can read it or react to clicks/typing.
   ------------------------------------------------------------ */
var navToggle = document.getElementById('nav-toggle');
var mainNav = document.getElementById('main-nav');
var cartButton = document.getElementById('cart-open');
var cartDrawer = document.getElementById('cart-drawer');
var cartClose = document.getElementById('cart-close');
var cartContinue = document.getElementById('cart-continue');
var overlay = document.getElementById('overlay');

var searchInput = document.getElementById('product-search');
var filterButtons = document.querySelectorAll('.filter-button');
var productCards = document.querySelectorAll('.product-card');
var resultsText = document.getElementById('results-text');
var emptyState = document.getElementById('empty-state');
var clearFiltersButton = document.getElementById('clear-filters');
var categoryCards = document.querySelectorAll('.category-card[data-category]');
var footerFilterLinks = document.querySelectorAll('[data-footer-filter]');

var cartList = document.getElementById('cart-list');
var cartEmpty = document.getElementById('cart-empty');
var cartFooter = document.getElementById('cart-footer');
var cartCount = document.getElementById('cart-count');
var cartTitleCount = document.getElementById('cart-title-count');
var cartSubtotal = document.getElementById('cart-subtotal');
var cartTotal = document.getElementById('cart-total');

var checkoutButton = document.getElementById('checkout-open');
var checkoutModal = document.getElementById('checkout-modal');
var checkoutClose = document.getElementById('checkout-close');
var checkoutForm = document.getElementById('checkout-form');
var checkoutItems = document.getElementById('checkout-items');
var checkoutSubtotal = document.getElementById('checkout-subtotal');
var checkoutShipping = document.getElementById('checkout-shipping');
var checkoutTotal = document.getElementById('checkout-total');
var checkoutStatus = document.getElementById('checkout-status');

var contactForm = document.getElementById('contact-form');
var contactStatus = document.getElementById('contact-status');
var newsletterForm = document.getElementById('newsletter-form');
var newsletterStatus = document.getElementById('newsletter-status');

var toast = document.getElementById('toast');

/* ------------------------------------------------------------
   2. MOBILE NAVIGATION MENU
   The "hamburger" button shows/hides the nav on small screens.
   ------------------------------------------------------------ */
function openNav() {
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Close navigation menu');
  mainNav.classList.add('is-open');

  // Move keyboard focus to the first menu link
  window.setTimeout(function () {
    if (mainNav.classList.contains('is-open')) {
      var firstLink = mainNav.querySelector('a[href]');
      if (firstLink) {
        firstLink.focus();
      }
    }
  }, 50);
}

function closeNav(returnFocus) {
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open navigation menu');
  mainNav.classList.remove('is-open');

  // Return focus to the hamburger button (unless a link sends focus elsewhere)
  if (returnFocus !== false) {
    window.setTimeout(function () {
      if (!mainNav.classList.contains('is-open')) {
        navToggle.focus();
      }
    }, 50);
  }
}

if (navToggle && mainNav) {
  navToggle.addEventListener('click', function () {
    var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  // Close the mobile menu when a nav link is clicked, then
  // move focus to the section so keyboard users are not stranded
  var navLinks = mainNav.querySelectorAll('a[href^="#"]');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      var href = link.getAttribute('href');
      closeNav(false);
      setActiveNavLink(href);

      var target = document.querySelector(href);
      if (target) {
        target.focus({ preventScroll: true });
      }
    });
  });
}

/* Highlight the current nav link (simple visual feedback) */
function setActiveNavLink(hash) {
  var links = document.querySelectorAll('.main-nav a');
  links.forEach(function (link) {
    link.classList.toggle('is-active', link.getAttribute('href') === hash);
  });
}

/* ------------------------------------------------------------
   3. CART DRAWER OPEN/CLOSE
   ------------------------------------------------------------ */
function openCart() {
  cartDrawer.hidden = false;
  overlay.hidden = false;
  // A tiny delay lets the browser paint "displayed" before we animate in
  window.setTimeout(function () {
    cartDrawer.classList.add('is-open');
    overlay.classList.add('is-open');
  }, 20);
  cartDrawer.setAttribute('aria-hidden', 'false');
  cartButton.setAttribute('aria-expanded', 'true');
  cartButton.setAttribute('aria-label', 'Close shopping bag (' + getCartItemCount() + ' items)');
  document.body.classList.add('no-scroll');

  // Move keyboard focus into the drawer
  window.setTimeout(function () {
    if (cartDrawer.classList.contains('is-open') && cartClose) {
      cartClose.focus();
    }
  }, 60);
}

function closeCart(returnFocus) {
  cartDrawer.classList.remove('is-open');
  // Only hide the overlay if the checkout modal is not open
  var checkoutIsOpen = checkoutModal && checkoutModal.classList.contains('is-open');
  if (!checkoutIsOpen) {
    overlay.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartButton.setAttribute('aria-expanded', 'false');
  cartButton.setAttribute('aria-label', 'Open shopping bag (' + getCartItemCount() + ' items)');
  // Wait for the slide-out animation, then fully hide the element
  window.setTimeout(function () {
    if (!cartDrawer.classList.contains('is-open')) {
      cartDrawer.hidden = true;
      if (!checkoutIsOpen) {
        overlay.hidden = true;
        if (returnFocus !== false) {
          cartButton.focus();
        }
      }
    }
  }, 350);
}

/* Keep Tab / Shift+Tab inside an open dialog */
function getFocusableElements(container) {
  var selector = 'a[href], button:not([disabled]), input:not([disabled]), ' +
    'select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  return Array.prototype.slice.call(container.querySelectorAll(selector))
    .filter(function (element) {
      return element.offsetWidth > 0 || element.offsetHeight > 0;
    });
}

function keepFocusInside(event, container) {
  if (event.key !== 'Tab') {
    return;
  }

  var focusable = getFocusableElements(container);
  if (focusable.length === 0) {
    return;
  }

  var first = focusable[0];
  var last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

if (cartDrawer) {
  cartDrawer.addEventListener('keydown', function (event) {
    keepFocusInside(event, cartDrawer);
  });
}
if (checkoutModal) {
  checkoutModal.addEventListener('keydown', function (event) {
    keepFocusInside(event, checkoutModal);
  });
}

if (cartButton) {
  cartButton.addEventListener('click', openCart);
}
if (cartClose) {
  cartClose.addEventListener('click', closeCart);
}
if (cartContinue) {
  cartContinue.addEventListener('click', closeCart);
}
if (overlay) {
  overlay.addEventListener('click', function () {
    // Close whichever panel is open: checkout first, otherwise the cart
    if (checkoutModal && checkoutModal.classList.contains('is-open')) {
      closeCheckout();
      return;
    }
    closeCart();
  });
}

/* Escape key closes the top-most panel */
document.addEventListener('keydown', function (event) {
  if (event.key !== 'Escape') {
    return;
  }

  if (checkoutModal && checkoutModal.classList.contains('is-open')) {
    closeCheckout();
  } else if (cartDrawer && cartDrawer.classList.contains('is-open')) {
    closeCart();
  } else if (mainNav && mainNav.classList.contains('is-open')) {
    closeNav();
  }
});

// Any link inside the cart marked with data-close-cart should close it
document.addEventListener('click', function (event) {
  var closeLink = event.target.closest('[data-close-cart]');
  if (closeLink) {
    closeCart(false);
    var href = closeLink.getAttribute('href');
    var target = href && href.charAt(0) === '#' ? document.querySelector(href) : null;
    if (target) {
      target.focus({ preventScroll: true });
    }
  }
});

/* ------------------------------------------------------------
   4. PRODUCT SEARCH AND CATEGORY FILTERING
   We keep two "state" values: the active category and the
   current search text. Every time either changes, we re-check
   each product card and show/hide it.
   ------------------------------------------------------------ */
var activeCategory = 'all';
var searchTerm = '';

function normalizeText(text) {
  return text.toLowerCase().trim();
}

function applyFilters() {
  var visibleCount = 0;
  var normalizedSearch = normalizeText(searchTerm);

  productCards.forEach(function (card) {
    var cardCategory = card.dataset.category; // e.g. "Women"
    var cardName = normalizeText(card.dataset.name || '');

    var matchesCategory = (activeCategory === 'all') || (cardCategory === activeCategory);
    var matchesSearch = cardName.indexOf(normalizedSearch) !== -1;
    var shouldShow = matchesCategory && matchesSearch;

    card.hidden = !shouldShow;

    if (shouldShow) {
      visibleCount += 1;
    }
  });

  updateResultsText(visibleCount);
  updateEmptyState(visibleCount);
}

function updateResultsText(visibleCount) {
  var total = productCards.length;
  var label = visibleCount === 1 ? 'piece' : 'pieces';
  var categoryLabel = activeCategory === 'all' ? 'all categories' : activeCategory;

  if (searchTerm.trim() !== '') {
    resultsText.textContent = 'Showing ' + visibleCount + ' of ' + total + ' ' + label +
      ' in ' + categoryLabel + ' for "' + searchTerm.trim() + '".';
  } else {
    resultsText.textContent = 'Showing ' + visibleCount + ' of ' + total + ' ' + label +
      ' in ' + categoryLabel + '.';
  }
}

function updateEmptyState(visibleCount) {
  emptyState.hidden = visibleCount !== 0;
}

function setActiveCategory(category) {
  activeCategory = category;

  // Update the "pressed" look of the filter buttons
  filterButtons.forEach(function (button) {
    var isActive = button.dataset.filter === category;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  applyFilters();
}

// Filter buttons (All / Women / Men / Shoes / Bags / Accessories)
filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    setActiveCategory(button.dataset.filter);
  });
});

// Live search: runs on every key press
if (searchInput) {
  searchInput.addEventListener('input', function (event) {
    searchTerm = event.target.value;
    applyFilters();
  });
}

// "Clear filters" button shown in the empty state
if (clearFiltersButton) {
  clearFiltersButton.addEventListener('click', function () {
    searchTerm = '';
    if (searchInput) {
      searchInput.value = '';
    }
    setActiveCategory('all');
    searchInput.focus();
  });
}

/* ------------------------------------------------------------
   5. CATEGORY CARDS AND FOOTER LINKS
   Clicking a category card or footer shop link should jump to
   the shop and activate that category filter.
   ------------------------------------------------------------ */
function goToCategory(category) {
  setActiveCategory(category);
  var shopSection = document.getElementById('shop');
  if (shopSection) {
    shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

categoryCards.forEach(function (card) {
  card.addEventListener('click', function (event) {
    event.preventDefault(); // we handle the scroll ourselves
    var category = card.dataset.category;
    goToCategory(category);
    setActiveNavLink('#shop');
  });
});

footerFilterLinks.forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault();
    var category = link.dataset.footerFilter;
    goToCategory(category);
    setActiveNavLink('#shop');
  });
});

/* ------------------------------------------------------------
   6. SMALL TOAST MESSAGE
   ------------------------------------------------------------ */
var toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(function () {
    toast.classList.remove('is-visible');
  }, 2200);
}

/* ------------------------------------------------------------
   7. SHOPPING CART (state + Local Storage)
   "cart" is an array of objects. Each object looks like:
   { id, name, price, image, quantity }
   We save it to Local Storage so it survives a page refresh.
   ------------------------------------------------------------ */
var CART_KEY = 'mfs_cart';
var cart = loadCart();

function loadCart() {
  // Local Storage stores text. We save JSON text and parse it back.
  try {
    var saved = localStorage.getItem(CART_KEY);
    if (!saved) {
      return [];
    }
    var parsed = JSON.parse(saved);
    // Make sure we got an array; otherwise start fresh
    if (!Array.isArray(parsed)) {
      return [];
    }
    // Keep only entries that look like real cart items
    return parsed
      .filter(function (item) {
        return item && item.id && item.name &&
          !isNaN(Number(item.price)) && Number(item.quantity) > 0;
      })
      .map(function (item) {
        return {
          id: String(item.id),
          name: String(item.name),
          price: Number(item.price),
          image: String(item.image || ''),
          quantity: Math.floor(Number(item.quantity))
        };
      });
  } catch (error) {
    // If saved data is broken, don't crash the site
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatPrice(amount) {
  return '$' + Number(amount).toFixed(2);
}

function getCartItemCount() {
  var total = 0;
  cart.forEach(function (item) {
    total += item.quantity;
  });
  return total;
}

function getCartTotal() {
  var total = 0;
  cart.forEach(function (item) {
    total += item.price * item.quantity;
  });
  return total;
}

function findCartItem(productId) {
  return cart.find(function (item) {
    return item.id === productId;
  });
}

function addToCart(product) {
  var existing = findCartItem(product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  showToast(product.name + ' added to your bag.');
}

function increaseQuantity(productId) {
  var item = findCartItem(productId);
  if (!item) {
    return;
  }
  item.quantity += 1;
  saveCart();
  renderCart();
}

function decreaseQuantity(productId) {
  var item = findCartItem(productId);
  if (!item) {
    return;
  }

  if (item.quantity > 1) {
    item.quantity -= 1;
  } else {
    // If quantity would go below 1, remove the item instead
    cart = cart.filter(function (cartItem) {
      return cartItem.id !== productId;
    });
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(function (item) {
    return item.id !== productId;
  });
  saveCart();
  renderCart();
}

/* Build the cart HTML from the cart array (single source of truth) */
function renderCart() {
  cartList.innerHTML = '';

  if (cart.length === 0) {
    cartEmpty.hidden = false;
    cartFooter.hidden = true;
  } else {
    cartEmpty.hidden = true;
    cartFooter.hidden = false;

    cart.forEach(function (item) {
      var li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML =
        '<img class="cart-item-media" src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" width="68" height="86">' +
        '<div class="cart-item-info">' +
          '<p class="cart-item-name">' + escapeHtml(item.name) + '</p>' +
          '<p class="cart-item-price">' + formatPrice(item.price) + '</p>' +
          '<div class="cart-item-actions">' +
            '<div class="qty-control" aria-label="Quantity controls for ' + escapeHtml(item.name) + '">' +
              '<button type="button" class="qty-button qty-decrease" data-id="' + escapeHtml(item.id) + '" aria-label="Decrease quantity of ' + escapeHtml(item.name) + '">-</button>' +
              '<span class="qty-value" aria-label="Quantity">' + item.quantity + '</span>' +
              '<button type="button" class="qty-button qty-increase" data-id="' + escapeHtml(item.id) + '" aria-label="Increase quantity of ' + escapeHtml(item.name) + '">+</button>' +
            '</div>' +
            '<button type="button" class="remove-item" data-id="' + escapeHtml(item.id) + '" aria-label="Remove ' + escapeHtml(item.name) + ' from bag">Remove</button>' +
            '<span class="cart-item-total">' + formatPrice(item.price * item.quantity) + '</span>' +
          '</div>' +
        '</div>';
      cartList.appendChild(li);
    });
  }

  var count = getCartItemCount();
  var total = getCartTotal();
  cartCount.textContent = String(count);
  cartTitleCount.textContent = '(' + count + ')';
  cartSubtotal.textContent = formatPrice(total);
  cartTotal.textContent = formatPrice(total);
  cartButton.setAttribute('aria-label', (cartDrawer.classList.contains('is-open') ? 'Close' : 'Open') + ' shopping bag (' + count + ' items)');
}

// Small safety helper: prevent product names from breaking our HTML
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* Handle clicks inside the cart list (event delegation).
   One listener on the list handles +, -, and Remove for every item,
   even items added later. */
if (cartList) {
  cartList.addEventListener('click', function (event) {
    var increaseButton = event.target.closest('.qty-increase');
    var decreaseButton = event.target.closest('.qty-decrease');
    var removeButton = event.target.closest('.remove-item');

    if (increaseButton) {
      increaseQuantity(increaseButton.dataset.id);
      return;
    }

    if (decreaseButton) {
      decreaseQuantity(decreaseButton.dataset.id);
      return;
    }

    if (removeButton) {
      removeFromCart(removeButton.dataset.id);
    }
  });
}

/* ------------------------------------------------------------
   8. "ADD TO BAG" BUTTONS
   Read product info from the card's data-* attributes.
   ------------------------------------------------------------ */
var addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    var card = button.closest('.product-card');
    if (!card) {
      return;
    }

    var product = {
      id: card.dataset.id,
      name: card.dataset.name,
      price: Number(card.dataset.price),
      image: card.querySelector('img').getAttribute('src')
    };

    addToCart(product);
    openCart();
  });
});

/* ------------------------------------------------------------
   9. CHECKOUT
   The checkout modal reads from the same "cart" array.
   ------------------------------------------------------------ */

// Simple email check: something@something.something
var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Show a message under a form and colour it green or red
function setFormMessage(statusElement, message, type) {
  statusElement.textContent = message;
  statusElement.classList.remove('is-error', 'is-success');
  if (type === 'error') {
    statusElement.classList.add('is-error');
  } else if (type === 'success') {
    statusElement.classList.add('is-success');
  }
}

// Check every field marked "required" (and email format).
// Returns true when the form is valid.
function validateRequiredFields(form, statusElement) {
  var fields = form.querySelectorAll('[required]');
  var firstInvalid = null;

  fields.forEach(function (field) {
    var value = String(field.value || '').trim();
    var invalid = value === '';

    if (!invalid && field.type === 'email' && !EMAIL_PATTERN.test(value)) {
      invalid = true;
    }

    field.classList.toggle('is-invalid', invalid);
    field.setAttribute('aria-invalid', invalid ? 'true' : 'false');

    if (invalid && !firstInvalid) {
      firstInvalid = field;
    }
  });

  if (firstInvalid) {
    setFormMessage(statusElement, 'Please check the highlighted fields and try again.', 'error');
    firstInvalid.focus();
    return false;
  }

  return true;
}

// Remove the red outline after the shopper starts fixing a field
function clearInvalidState(form) {
  form.querySelectorAll('.is-invalid').forEach(function (field) {
    field.classList.remove('is-invalid');
    field.setAttribute('aria-invalid', 'false');
  });
}

// Build the order summary inside the checkout modal
function renderCheckoutSummary() {
  checkoutItems.innerHTML = '';
  checkoutItems.hidden = cart.length === 0;

  cart.forEach(function (item) {
    var li = document.createElement('li');
    li.className = 'checkout-item';
    li.innerHTML =
      '<span class="checkout-item-name">' + escapeHtml(item.name) + ' &times; ' + item.quantity + '</span>' +
      '<span>' + formatPrice(item.price * item.quantity) + '</span>';
    checkoutItems.appendChild(li);
  });

  var subtotal = getCartTotal();
  var shipping = subtotal === 0 ? 0 : (subtotal >= 75 ? 0 : 8);

  checkoutSubtotal.textContent = formatPrice(subtotal);
  checkoutShipping.textContent = subtotal === 0 ? '\u2014' : (shipping === 0 ? 'Free' : formatPrice(shipping));
  checkoutTotal.textContent = formatPrice(subtotal + shipping);
}

// Counts order attempts so a cancelled order cannot complete later
var checkoutAttempt = 0;

function openCheckout() {
  if (!checkoutModal) {
    return;
  }

  if (cart.length === 0) {
    showToast('Your bag is empty. Add a piece first.');
    return;
  }

  // Slide the cart drawer away, but keep the dark overlay for the modal
  cartDrawer.classList.remove('is-open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartButton.setAttribute('aria-expanded', 'false');
  cartButton.setAttribute('aria-label', 'Open shopping bag (' + getCartItemCount() + ' items)');
  window.setTimeout(function () {
    if (!cartDrawer.classList.contains('is-open')) {
      cartDrawer.hidden = true;
    }
  }, 350);

  renderCheckoutSummary();
  clearInvalidState(checkoutForm);
  setFormMessage(checkoutStatus, '', '');

  checkoutModal.hidden = false;
  overlay.hidden = false;
  window.setTimeout(function () {
    checkoutModal.classList.add('is-open');
    overlay.classList.add('is-open');
  }, 20);

  checkoutModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');

  // Move keyboard focus into the form once the modal is visible
  window.setTimeout(function () {
    if (!checkoutModal.classList.contains('is-open')) {
      return;
    }
    var firstNameField = document.getElementById('checkout-name');
    if (firstNameField) {
      firstNameField.focus();
    }
  }, 60);
}

function closeCheckout() {
  if (!checkoutModal) {
    return;
  }

  // Cancel any order that is still "processing"
  checkoutAttempt += 1;
  var submitButton = checkoutForm ? checkoutForm.querySelector('button[type="submit"]') : null;
  if (submitButton) {
    submitButton.disabled = false;
    submitButton.textContent = 'Place order';
  }

  checkoutModal.classList.remove('is-open');
  checkoutModal.setAttribute('aria-hidden', 'true');
  overlay.classList.remove('is-open');
  document.body.classList.remove('no-scroll');

  window.setTimeout(function () {
    if (!checkoutModal.classList.contains('is-open')) {
      var cartIsOpen = cartDrawer && cartDrawer.classList.contains('is-open');
      checkoutModal.hidden = true;
      if (!cartIsOpen) {
        overlay.hidden = true;
        cartButton.focus();
      }
    }
  }, 300);
}

function handleCheckoutSubmit(event) {
  event.preventDefault();

  var submitButton = checkoutForm.querySelector('button[type="submit"]');
  if (submitButton.disabled) {
    return;
  }

  if (cart.length === 0) {
    setFormMessage(checkoutStatus, 'Your bag is empty. Add a piece first.', 'error');
    return;
  }

  if (!validateRequiredFields(checkoutForm, checkoutStatus)) {
    return;
  }

  var customerName = document.getElementById('checkout-name').value.trim();
  var attempt = checkoutAttempt + 1;
  checkoutAttempt = attempt;

  submitButton.disabled = true;
  submitButton.textContent = 'Placing order...';
  setFormMessage(checkoutStatus, '', '');

  // This is a demo: we simulate a short delay instead of contacting a server
  window.setTimeout(function () {
    // If the shopper closed or reopened the modal, cancel this attempt
    if (attempt !== checkoutAttempt || !checkoutModal.classList.contains('is-open')) {
      submitButton.disabled = false;
      submitButton.textContent = 'Place order';
      return;
    }

    var orderNumber = 'MFS-' + Math.floor(100000 + Math.random() * 900000);

    cart = [];
    saveCart();
    renderCart();
    renderCheckoutSummary();
    checkoutForm.reset();
    clearInvalidState(checkoutForm);

    submitButton.disabled = false;
    submitButton.textContent = 'Place order';
    setFormMessage(
      checkoutStatus,
      'Thank you, ' + customerName + '! Order ' + orderNumber +
        ' has been placed. (Demo: no payment was taken.)',
      'success'
    );
    showToast('Order placed. Thank you, ' + customerName + '!');

    window.setTimeout(function () {
      closeCheckout();
    }, 2600);
  }, 900);
}

if (checkoutButton) {
  checkoutButton.addEventListener('click', openCheckout);
}
if (checkoutClose) {
  checkoutClose.addEventListener('click', closeCheckout);
}
if (checkoutForm) {
  checkoutForm.addEventListener('submit', handleCheckoutSubmit);
}

/* ------------------------------------------------------------
   10. CONTACT FORM AND NEWSLETTER
   Both are demo forms: they validate, then show a friendly
   success message (no server is contacted).
   ------------------------------------------------------------ */
function handleContactSubmit(event) {
  event.preventDefault();

  var submitButton = contactForm.querySelector('button[type="submit"]');
  if (submitButton.disabled) {
    return;
  }

  if (!validateRequiredFields(contactForm, contactStatus)) {
    return;
  }

  var customerName = document.getElementById('contact-name').value.trim();

  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';
  setFormMessage(contactStatus, '', '');

  window.setTimeout(function () {
    contactForm.reset();
    clearInvalidState(contactForm);
    submitButton.disabled = false;
    submitButton.textContent = 'Send message';
    setFormMessage(
      contactStatus,
      'Thank you, ' + customerName + '! Your message has been sent. ' +
        'We will reply within one working day.',
      'success'
    );
    showToast('Message sent. Thank you!');
  }, 800);
}

function handleNewsletterSubmit(event) {
  event.preventDefault();

  if (!validateRequiredFields(newsletterForm, newsletterStatus)) {
    return;
  }

  newsletterForm.reset();
  clearInvalidState(newsletterForm);
  setFormMessage(
    newsletterStatus,
    'You are on the list. Welcome to My Fashion Store.',
    'success'
  );
  showToast('Subscribed. Welcome to the list!');
}

if (contactForm) {
  contactForm.addEventListener('submit', handleContactSubmit);
}
if (newsletterForm) {
  newsletterForm.addEventListener('submit', handleNewsletterSubmit);
}

// As soon as the shopper edits a field, remove its red invalid state
[checkoutForm, contactForm, newsletterForm].forEach(function (form) {
  if (!form) {
    return;
  }

  function clearFieldState(event) {
    if (event.target.matches('input, select, textarea')) {
      event.target.classList.remove('is-invalid');
      event.target.setAttribute('aria-invalid', 'false');
    }
  }

  form.addEventListener('input', clearFieldState);
  form.addEventListener('change', clearFieldState);
});

/* ------------------------------------------------------------
   11. INITIAL PAGE SETUP
   Run once when the script loads.
   ------------------------------------------------------------ */
applyFilters();
renderCart();
renderCheckoutSummary();
