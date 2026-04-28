// Ticker data
const products = [
  'Organic Bagels','Cacao-Nectar Bar, Oregon Peppermint','Strawberry Vanilla Sparkling Tonic',
  'Fig and Olive Crackers','San Pellegrino Sparkling Water','Sea Salt & Vinegar Potato Crisps',
  'Larabar Chocolate Chip Cookie Dough','Sourlittles','Grade A Raw Pure Jersey Milk',
  'Late July Thin & Crispy Organic Tortilla'
];

const meals = [
  'Veggie Spaghetti Squash','Chhole (Chickpea Curry)','Lentil and Spinach Soup',
  'Stuffed Bell Peppers with Rice','Mediterranean Quinoa Salad'
];

const goodFlags = [
  'Cholesterol-Free','High Fibre','No MSG','Organic Ingredients','Low PFAS',
  'Plant-Based','Gluten-Free','100% Whole Grain','Non-GMO','Rich in Antioxidants'
];

const badFlags = [
  'Artificial Colors','Sodium Nitrite','TBHQ','Monosodium Glutamate','Potassium Sorbate',
  'BHA','Carrageenan','Potassium Bromate','Aspartame','Saccharin','Palm Oil','Sodium Benzoate','Xanthan Gum'
];

function buildTicker(el, items, doubled = true) {
  const set = doubled ? [...items, ...items] : items;
  el.innerHTML = set.map(t => `<span class="ticker-item"><span class="dot"></span>${t}</span>`).join('');
}

function buildMiniTicker(el, items) {
  const set = [...items, ...items];
  el.innerHTML = set.map(t => `<span class="mini-ticker-item">${t}</span>`).join('');
}

function buildFlagTicker(el, items, cls) {
  const set = [...items, ...items, ...items];
  el.innerHTML = set.map(t => `<span class="flag-chip ${cls}">${t}</span>`).join('');
}

buildTicker(document.getElementById('tickerMain'), products);
buildMiniTicker(document.getElementById('miniTicker1'), products);
buildMiniTicker(document.getElementById('miniTicker2'), meals);
buildFlagTicker(document.getElementById('flagsGood'), goodFlags, 'green-chip');
buildFlagTicker(document.getElementById('flagsBad'), badFlags, 'red-chip');

// FAQ
function toggleFaq(el) {
  const item = el.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// Scroll-based fade-in for non-hero elements
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.step-card, .benefit-card, .testi-card, .pricing-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});