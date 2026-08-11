const MENU = {
  'Hot Drink': [
    {id:'h1', name:'tea', desc:'Rich in antioxidants, refreshing. Boosts alertness and reduces fatigue.', price:10, icon:'assets/tea.png'},
    {id:'h2', name:'coffee', desc:'Improves focus and energy, helps increase concentration', price:20, icon:'assets/coffee.png'},
    {id:'h3', name:'cold coffee', desc:'Instant energy, cooling beverage', price:50, icon:'assets/cold-coffee.png'},
    {id:'h4', name:'boost', desc:'High in vitamins and minerals, provides energy and nutrition', price:15, icon:'assets/boost.png'},
    {id:'h5', name:'horlicks', desc:'Contains calcium and vitamins, supports bone health', price:15, icon:'assets/horlicks.png'},
    {id:'h6', name:'lemon tea', desc:'Rich in Vitamin C and immunity', price:20, icon:'assets/lemon-tea.png'},
    {id:'h7', name:'black tea (or) coffee', desc:'Low calorie, antioxidant-rich, refreshes without milk', price:15, icon:'assets/black-tea.png'},
    {id:'h8', name:'sukku malli coffee', desc:'Traditional herbal drink, helps digestion and relieves cold', price:20, icon:'assets/sukku-malli-coffee.png'},
    {id:'h9', name:'hot badam milk', desc:'Rich in protein and healthy fats, improves strength and immunity', price:20, icon:'assets/hot-badam-milk.png'},
    {id:'h10', name:'cappuccino', desc:'Energy boost, rich coffee flavor, relaxing hot drink', price:40, icon:'assets/cappuccino.png'},
  ],
  'Fresh Juice': [
    {id:'j1', name:'lemon', desc:'Vitamin C, hydration. Refreshes and boosts immunity', price:25, icon:'assets/lemon-juice.png'},
    {id:'j2', name:'orange', desc:'High in Vitamin C, supports immune health', price:60, icon:'assets/orange.png'},
    {id:'j3', name:'pomegranate', desc:'Rich in antioxidants, good for heart health', price:70, icon:'assets/pomegranate.png'},
    {id:'j4', name:'mosambi', desc:'Hydrating, Vitamin C, refreshes and aids digestion', price:50, icon:'assets/mosambi.png'},
    {id:'j5', name:'pineapple', desc:'Contains bromelain, helps digestion', price:50, icon:'assets/pineapple.png'},
    {id:'j6', name:'apple', desc:'Rich in antioxidants, supports overall health', price:60, icon:'assets/apple.png'},
    {id:'j7', name:'watermelon', desc:'Hydrating, keeps the body cool', price:40, icon:'assets/watermelon.png'},
    {id:'j8', name:'muskmelon', desc:'Rich in Vitamin A & C, hydrates and cools the body', price:50, icon:'assets/muskmelon.png'},
    {id:'j9', name:'red banana', desc:'High in potassium, gives energy and supports digestion', price:50, icon:'assets/red-banana.png'},
    {id:'j10', name:'badam (or) rose milk', desc:'Good source of calcium, refreshing and nutritious, cooling', price:40, icon:'assets/badam-rose-milk.png'},
  ],
  'Cool Drink': [
    {id:'c1', name:'lemon soda salt', desc:'Refreshing, helps reduce tiredness after meals', price:30, icon:'assets/lemon-soda-salt.png'},
    {id:'c2', name:'lemon soda sweet', desc:'Refreshing, helps reduce tiredness after meals', price:35, icon:'assets/lemon-soda-sweet.png'},
    {id:'c3', name:'mint mojito', desc:'Cooling and refreshing, helps digestion', price:40, icon:'assets/mint-mojito.png'},
  ],
  'Milk Shake': [
    {id:'m1', name:'vanilla shake', desc:'Energy and calcium, filling beverage', price:60, icon:'assets/vanilla-shake.png'},
    {id:'m2', name:'chocolate shake', desc:'Energy and calcium, filling beverage', price:80, icon:'assets/chocolate-shake.png'},
    {id:'m3', name:'butterscotch shake', desc:'Energy and calcium, filling beverage', price:70, icon:'assets/butterscotch-shake.png'},
    {id:'m4', name:'strawberry shake', desc:'Energy and calcium, filling beverage', price:60, icon:'assets/strawberry-shake.png'},
    {id:'m5', name:'oreo milk shake', desc:'Energy and calcium, filling beverage', price:90, icon:'assets/oreo-milk-shake.png'},
    {id:'m6', name:'pista milk shake', desc:'Energy and calcium, filling beverage', price:60, icon:'assets/pista-milk-shake.png'},
  ],
  Meggie: [
    {id:'mg1', name:'veg meggie', desc:'Classic noodles, quick and tasty', price:50, icon:'assets/veg-meggie.png'},
    {id:'mg2', name:'cheese meggie', desc:'Loaded with melted cheese', price:70, icon:'assets/cheese-meggie.png'},
    {id:'mg3', name:'chicken meggie', desc:'Noodles with tender chicken', price:80, icon:'assets/chicken-meggie.png'},
  ],
  'Ice Scoop': [
    {id:'i1', name:'vanilla', desc:'Classic, creamy scoop', price:50, icon:'assets/vanilla-scoop.png'},
    {id:'i2', name:'chocolate', desc:'Rich and cocoa-forward', price:60, icon:'assets/chocolate-scoop.png'},
    {id:'i3', name:'butterscotch', desc:'Sweet and nutty', price:50, icon:'assets/butterscotch-scoop.png'},
    {id:'i4', name:'strawberry', desc:'Fruity and fresh', price:50, icon:'assets/strawberry-scoop.png'},
    {id:'i5', name:'pista', desc:'Nutty pistachio flavor', price:50, icon:'assets/pista-scoop.png'},
  ],
  Bingo: [
    {id:'b1', name:'bingo chicken', desc:'Crispy chicken bites', price:50, icon:'assets/bingo-chicken.png'},
    {id:'b2', name:'chicken loaded', desc:'Loaded with extra toppings', price:70, icon:'assets/chicken-loaded.png'},
  ],
  'Thattu Vadai': [
    {id:'tv1', name:'thattu vadai set', desc:'Classic crispy vadai set', price:30, icon:'assets/thattu-vadai-set.png'},
    {id:'tv2', name:'egg thattu vadai set', desc:'Vadai set topped with egg', price:50, icon:'assets/egg-thattu-vadai-set.png'},
  ],
  Bun: [
    {id:'bn1', name:'palkova bun', desc:'Soft bun with sweet palkova', price:40, icon:'assets/palkova-bun.png'},
    {id:'bn2', name:'badam milk bun', desc:'Bun soaked in badam milk', price:60, icon:'assets/badam-milk-bun.png'},
    {id:'bn3', name:'bun butter jam', desc:'Classic bun, butter and jam', price:40, icon:'assets/bun-butter-jam.png'},
  ],
  Snacks: [
    {id:'s1', name:'french fries', desc:'Quick energy snack', price:70, icon:'assets/french-fries.png'},
    {id:'s2', name:'loaded fries', desc:'Filling, sharing snack', price:99, icon:'assets/loaded-fries.png'},
    {id:'s3', name:'momos fry', desc:'Good source of protein, snack or light meal', price:60, icon:'assets/momos-fry.png'},
    {id:'s4', name:'chicken momos fry', desc:'Good source of protein, especially chicken', price:80, icon:'assets/chicken-momos-fry.png'},
  ],
  Sandwich: [
    {id:'sw1', name:'veg sandwich', desc:'Contains vegetables and fiber, light meal', price:50, icon:'assets/veg-sandwich.png'},
    {id:'sw2', name:'chicken sandwich', desc:'High in protein, filling meal', price:70, icon:'assets/chicken-sandwich.png'},
    {id:'sw3', name:'bread omlette', desc:'Protein-rich breakfast or snack', price:40, icon:'assets/bread-omlette.png'},
    {id:'sw4', name:'cheese bread omlette', desc:'Protein and calcium, hearty meal', price:55, icon:'assets/cheese-bread-omlette.png'},
    {id:'sw5', name:'bun omlette', desc:'Protein and carbohydrates, quick snack', price:50, icon:'assets/bun-omlette.png'},
  ],
};

const IDLE_RESET_MS = 25000; // kiosk: return to a fresh order after inactivity on the confirm screen

let activeCat = 'Hot Drink';
let cart = {}; // id -> qty
let idleTimer = null;

const tabsEl = document.getElementById('tabs');
const menuEl = document.getElementById('menu');
const drawerBody = document.getElementById('drawerBody');
const emptyState = document.getElementById('emptyState');
const orderRowsEl = document.getElementById('orderRows');
const checkoutBtn = document.getElementById('checkoutBtn');
const confirmEl = document.getElementById('confirm');

function allItems(){
  return Object.values(MENU).flat();
}
function findItem(id){
  return allItems().find(i => i.id === id);
}

function iconMarkup(item){
  const initial = item.name.trim().charAt(0);
  return `<img src="${item.icon}" alt="${item.name}" class="menu-item-icon"
            onerror="this.outerHTML='<span class=&quot;icon-fallback&quot;>${initial}</span>'" />`;
}

function renderTabs(){
  tabsEl.innerHTML = '';
  Object.keys(MENU).forEach(cat => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tab' + (cat === activeCat ? ' active' : '');
    b.textContent = cat;
    b.setAttribute('aria-pressed', cat === activeCat);
    b.onclick = () => { activeCat = cat; renderTabs(); renderMenu(); };
    tabsEl.appendChild(b);
  });
}

function renderMenu(){
  menuEl.innerHTML = '';
  MENU[activeCat].forEach(item => {
    const qty = cart[item.id] || 0;
    const row = document.createElement('div');
    row.className = 'item';
    row.innerHTML = `
      ${iconMarkup(item)}
      <div class="info">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="price">₹${item.price}</div>
      </div>
      <div class="controls"></div>
    `;
    const controls = row.querySelector('.controls');
    if(qty === 0){
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'add-btn';
      btn.setAttribute('aria-label', `Add ${item.name}`);
      btn.textContent = '+';
      btn.onclick = () => changeQty(item.id, 1);
      controls.appendChild(btn);
    } else {
      controls.innerHTML = `
        <div class="stepper">
          <button type="button" data-act="minus" aria-label="Remove one ${item.name}">−</button>
          <span>${qty}</span>
          <button type="button" data-act="plus" aria-label="Add one more ${item.name}">+</button>
        </div>`;
      controls.querySelector('[data-act="minus"]').onclick = () => changeQty(item.id, -1);
      controls.querySelector('[data-act="plus"]').onclick = () => changeQty(item.id, 1);
    }
    menuEl.appendChild(row);
  });
}

function changeQty(id, delta){
  cart[id] = (cart[id] || 0) + delta;
  if(cart[id] <= 0) delete cart[id];
  renderMenu();
  renderOrderPane();
}

function cartCount(){
  return Object.values(cart).reduce((a,b) => a+b, 0);
}
function cartSubtotal(){
  return Object.entries(cart).reduce((sum,[id,qty]) => sum + findItem(id).price * qty, 0);
}

function renderOrderPane(){
  const count = cartCount();
  const subtotal = cartSubtotal();

  document.getElementById('cart-count').textContent = count + (count === 1 ? ' item' : ' items');
  document.getElementById('foot-subtotal').textContent = '₹' + subtotal;
  document.getElementById('foot-total').textContent = '₹' + subtotal;
  checkoutBtn.disabled = count === 0;

  emptyState.classList.toggle('hidden', count > 0);

  orderRowsEl.innerHTML = Object.entries(cart).map(([id, qty]) => {
    const item = findItem(id);
    return `<div class="drawer-row">
      <span class="name">${item.name} × ${qty}</span>
      <span class="line-price">₹${item.price * qty}</span>
    </div>`;
  }).join('');
}

checkoutBtn.onclick = () => {
  if(cartCount() === 0) return;
  const orderNo = Math.floor(100 + Math.random()*900);
  document.getElementById('orderNo').textContent = 'ORDER #' + orderNo;
  confirmEl.classList.add('open');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(startNewOrder, IDLE_RESET_MS);
};

function startNewOrder(){
  clearTimeout(idleTimer);
  cart = {};
  renderMenu();
  renderOrderPane();
  confirmEl.classList.remove('open');
}
document.getElementById('newOrderBtn').onclick = startNewOrder;

renderTabs();
renderMenu();
renderOrderPane();
