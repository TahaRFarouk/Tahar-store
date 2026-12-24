const $ = (id) => document.getElementById(id);

// The browser remembers the language and the cart. Some browsers block storage,
// so every read and write is protected.
function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* The shop still works, it just does not remember. */ }
}

let language = load('Tahar-language', 'en');
if (!TEXTS[language]) language = 'en';
let category = 'all';
const cart = new Map(); // product id -> quantity
for (const [id, quantity] of Object.entries(load('Tahar-cart', {}))) {
  if (PRODUCTS.some((product) => product.id === id) && Number.isInteger(quantity) && quantity > 0) cart.set(id, quantity);
}

const text = (key) => TEXTS[language][key];
const money = (amount) => String(amount).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0' + (language === 'ar' ? 'دج' : 'DA');

// Create an element: make('button', { textContent: 'Buy' })
function make(tag, properties = {}, ...children) {
  const element = Object.assign(document.createElement(tag), properties);
  element.append(...children);
  return element;
}

function showTexts() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-text]').forEach((element) => { element.textContent = text(element.dataset.text); });
  document.querySelectorAll('[data-lang]').forEach((button) => button.setAttribute('aria-pressed', button.dataset.lang === language));
}

function showCategories() {
  $('categories').replaceChildren(...Object.entries(text('categories')).map(([id, label]) => {
    const button = make('button', { type: 'button', textContent: label });
    button.dataset.category = id;
    button.setAttribute('aria-pressed', id === category);
    return button;
  }));
}

// Lowercase and without accents, so "ceramique" also finds "céramique".
const simple = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function showProducts() {
  const words = simple($('search').value.trim());
  const visible = PRODUCTS.filter((product) =>
    (category === 'all' || product.category === category) && simple(product.name[language]).includes(words));

  $('products').replaceChildren(...visible.map((product) => {
    const item = make('li');
    // Safe here: the drawings come from products.js, never from a visitor.
    item.innerHTML = `<svg class="picture" viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="${product.background}"/>${product.drawing}</svg>`;
    const button = make('button', { type: 'button', textContent: text('add') });
    button.dataset.add = product.id;
    button.setAttribute('aria-label', `${text('add')}: ${product.name[language]}`);
    item.append(
      make('h2', { textContent: product.name[language] }),
      make('p', { className: 'price', textContent: money(product.price) }),
      button
    );
    return item;
  }));
  $('no-results').hidden = visible.length > 0;
}

function cartTotal() {
  return PRODUCTS.reduce((sum, product) => sum + product.price * (cart.get(product.id) ?? 0), 0);
}

function showCart() {
  const inCart = PRODUCTS.filter((product) => cart.has(product.id));
  $('cart-count').textContent = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  $('cart-total').textContent = money(cartTotal());
  $('cart-empty').hidden = inCart.length > 0 || !$('thanks').hidden;
  $('checkout').hidden = inCart.length === 0;

  $('cart-list').replaceChildren(...inCart.map((product) => {
    const step = (label, sign, change) => {
      const button = make('button', { type: 'button', textContent: sign });
      button.setAttribute('aria-label', `${text(label)}: ${product.name[language]}`);
      button.dataset.change = change;
      button.dataset.product = product.id;
      return button;
    };
    const quantity = cart.get(product.id);
    return make('li', {},
      make('span', { textContent: product.name[language] }),
      make('strong', { textContent: money(product.price * quantity) }),
      make('div', { className: 'quantity' }, step('less', '−', -1), make('span', { textContent: quantity }), step('more', '+', 1))
    );
  }));
}

function changeCart(id, change) {
  const quantity = Math.min(99, (cart.get(id) ?? 0) + change);
  if (quantity > 0) cart.set(id, quantity);
  else cart.delete(id);
  save('Tahar-cart', Object.fromEntries(cart));
  $('thanks').hidden = true;
  showCart();
}

function showEverything() {
  showTexts();
  showCategories();
  showProducts();
  showCart();
  $('form-error').textContent = '';
}

document.querySelector('.languages').addEventListener('click', (event) => {
  if (!event.target.dataset.lang) return;
  language = event.target.dataset.lang;
  save('Tahar-language', language);
  $('search').value = '';
  $('thanks').hidden = true;
  showEverything();
});

$('categories').addEventListener('click', (event) => {
  if (!event.target.dataset.category) return;
  category = event.target.dataset.category;
  showCategories();
  showProducts();
  $('categories').querySelector(`[data-category="${category}"]`).focus();
});

$('search').addEventListener('input', showProducts);

$('products').addEventListener('click', (event) => {
  if (event.target.dataset.add) changeCart(event.target.dataset.add, 1);
});

$('cart-list').addEventListener('click', (event) => {
  const { product, change } = event.target.dataset;
  if (!product) return;
  changeCart(product, Number(change));
  // The list was drawn again, so put the keyboard focus back on the same button.
  ($('cart-list').querySelector(`[data-product="${product}"][data-change="${change}"]`) ?? $('close-cart')).focus();
});

$('open-cart').addEventListener('click', () => $('cart').showModal());
$('close-cart').addEventListener('click', () => $('cart').close());
$('cart').addEventListener('click', (event) => {
  if (event.target === $('cart')) $('cart').close(); // A click on the dark area outside.
});

$('checkout').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target.elements;
  const checks = [
    [form.name, form.name.value.trim().length >= 2, 'errorName'],
    [form.phone, /^0\d{9}$/.test(form.phone.value.replace(/[\s.-]/g, '')), 'errorPhone'],
    [form.city, form.city.value.trim().length >= 2, 'errorCity']
  ];
  const problem = checks.find(([, isFine]) => !isFine);
  $('form-error').textContent = problem ? text(problem[2]) : '';
  if (problem) {
    problem[0].focus();
    return;
  }
  // Functions as replacements, so a "$" typed in the name is shown as it is.
  const { value: name } = form.name;
  const total = money(cartTotal());
  $('thanks').textContent = text('thanks').replace('{name}', () => name.trim()).replace('{total}', () => total);
  $('thanks').hidden = false;
  cart.clear();
  save('Tahar-cart', {});
  event.target.reset();
  showCart();
});

showEverything();
