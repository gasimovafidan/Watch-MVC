'use strict';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function setMenu(isOpen) {
  navigation.classList.toggle('is-open', isOpen);
  menuButton.setAttribute('aria-expanded', isOpen);
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.product-item')];

function applyFilter(category) {
  for (const button of filters) {
    button.setAttribute('aria-pressed', button.dataset.filter === category);
  }
  for (const card of cards) {
    card.hidden = category !== 'Hamısı' && card.dataset.category !== category;
  }
}

for (const button of filters) {
  button.addEventListener('click', () => applyFilter(button.dataset.filter));
}

const initialFilter = new URLSearchParams(location.search).get('kateqoriya');
if (filters.some((button) => button.dataset.filter === initialFilter)) {
  applyFilter(initialFilter);
}

for (const tablist of document.querySelectorAll('[role="tablist"]')) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const vertical = tablist.getAttribute('aria-orientation') === 'vertical';

  function chooseTab(selectedTab) {
    for (const tab of tabs) {
      const isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', isSelected);
      tab.tabIndex = isSelected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !isSelected;
    }
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => chooseTab(tab));
    tab.addEventListener('keydown', (event) => {
      const currentIndex = tabs.indexOf(tab);
      const previousKey = vertical ? 'ArrowUp' : 'ArrowLeft';
      const nextKey = vertical ? 'ArrowDown' : 'ArrowRight';
      const destinations = {
        [previousKey]: (currentIndex + tabs.length - 1) % tabs.length,
        [nextKey]: (currentIndex + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      const target = tabs[destinations[event.key]];
      chooseTab(target);
      target.focus();
    });
  }
}

const cartKey = 'vaxt-cart';
const dialog = document.querySelector('#cart');
const cartItems = document.querySelector('.cart-items');
const cartTotal = document.querySelector('.cart-total');
const cartCount = document.querySelector('.cart-count');
const status = document.querySelector('#site-status');

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey));
    if (!Array.isArray(saved)) return new Map();
    return new Map(saved.filter((entry) => {
      if (!Array.isArray(entry) || entry.length !== 2) return false;
      const [id, item] = entry;
      return /^\d+$/.test(id) && item && typeof item.name === 'string'
        && Number.isSafeInteger(item.price) && item.price > 0
        && Number.isSafeInteger(item.quantity) && item.quantity > 0;
    }));
  } catch {
    return new Map();
  }
}

let cart = loadCart();

function renderCart() {
  cartItems.replaceChildren();
  let quantity = 0;
  let total = 0;
  for (const [id, item] of cart) {
    quantity += item.quantity;
    total += item.price * item.quantity;

    const row = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = item.name + ' × ' + item.quantity;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.dataset.remove = id;
    remove.textContent = 'Çıxar';
    remove.setAttribute('aria-label', item.name + ' saatını səbətdən çıxar');
    row.append(label, remove);
    cartItems.append(row);
  }
  cartCount.textContent = quantity;
  cartTotal.textContent = quantity ? 'Cəmi ' + total + ' ₼' : 'Səbət boşdur.';
}

function updateCart() {
  try {
    localStorage.setItem(cartKey, JSON.stringify([...cart]));
  } catch {
    // The cart still works on the current page when browser storage is unavailable.
  }
  renderCart();
}

document.querySelector('.cart-toggle').addEventListener('click', () => dialog.showModal());
cartItems.addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  const id = button.dataset.remove;
  const item = cart.get(id);
  if (item.quantity > 1) item.quantity -= 1;
  else cart.delete(id);
  updateCart();
  (cartItems.querySelector('[data-remove="' + id + '"]')
    ?? cartItems.querySelector('button')
    ?? dialog.querySelector('.close-cart')).focus();
});
for (const button of document.querySelectorAll('.add-to-cart')) {
  button.addEventListener('click', () => {
    const id = button.dataset.product;
    const card = button.closest('.product-item');
    const name = card.dataset.name;
    const price = Number.parseInt(card.querySelector('.product-price').textContent, 10);
    const item = cart.get(id) ?? { name, price, quantity: 0 };
    item.quantity += 1;
    cart.set(id, item);
    updateCart();
    status.textContent = name + ' səbətə əlavə edildi. Say ' + item.quantity + '.';
  });
}
window.addEventListener('storage', (event) => {
  if (event.key === cartKey || event.key === null) {
    cart = loadCart();
    renderCart();
  }
});
renderCart();

const subscribe = document.querySelector('#subscribe-form');
subscribe?.addEventListener('submit', (event) => {
  event.preventDefault();
  const result = document.querySelector('#subscribe-status');
  const email = document.querySelector('#email').value.trim().toLowerCase();
  try {
    const addresses = JSON.parse(localStorage.getItem('vaxt-subscriptions') ?? '[]');
    if (addresses.includes(email)) {
      result.textContent = 'Bu ünvan artıq bu brauzerdə yadda saxlanılıb.';
      return;
    }
    localStorage.setItem('vaxt-subscriptions', JSON.stringify([...addresses, email]));
    subscribe.reset();
    result.textContent = 'Ünvanınız bu brauzerdə yadda saxlanıldı.';
  } catch {
    result.textContent = 'Brauzer ünvanı yadda saxlaya bilmədi.';
  }
});

if (window.jQuery?.fn.owlCarousel) {
  const $ = window.jQuery;
  $('.hero-rotator').addClass('owl-carousel').owlCarousel({
    items: 1, rewind: true, dots: true, autoplay: false,
  });
  $('.reviews').addClass('owl-carousel').owlCarousel({
    items: 1, rewind: true, dots: true, autoHeight: true,
  });
  $('.gallery').addClass('owl-carousel').owlCarousel({
    rewind: true, margin: 2, dots: false,
    responsive: { 0: { items: 2 }, 650: { items: 3 }, 950: { items: 5 } },
  });

  for (const carousel of document.querySelectorAll('.owl-carousel')) {
    const dots = [...carousel.querySelectorAll('.owl-dot')];
    carousel.querySelector('.owl-dots')?.setAttribute('role', 'group');
    dots.forEach((dot, index) => dot.setAttribute('aria-label', 'Slayd ' + (index + 1)));

    function syncCarouselAccessibility() {
      for (const item of carousel.querySelectorAll('.owl-item')) {
        const active = item.classList.contains('active');
        item.inert = !active;
      }
      for (const dot of dots) {
        dot.setAttribute('aria-pressed', dot.classList.contains('active'));
      }
    }

    $(carousel).on('translated.owl.carousel refreshed.owl.carousel', syncCarouselAccessibility);
    syncCarouselAccessibility();
  }
}
