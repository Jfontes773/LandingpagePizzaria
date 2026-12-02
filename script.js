/* ===== MENU MOBILE ===== */
const menuBtn = document.querySelector('#menu-btn');
const navbar = document.querySelector('#navbar');

menuBtn.addEventListener('click', () => {
  navbar.classList.toggle('active');
});

document.querySelectorAll('.navbar a').forEach((link) => {
  link.addEventListener('click', () => navbar.classList.remove('active'));
});

/* ===== UTILITÁRIOS ===== */
const WHATSAPP = '5562998593820';
const STORAGE_KEY = 'cartGula';

const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const escapeHtml = (str) =>
  str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ===== CARDÁPIO (dados) ===== */
const SIZES = [
  { key: 'P', label: 'P (4 fatias)' },
  { key: 'M', label: 'M (6 fatias)' },
  { key: 'G', label: 'Grande (8 fatias)' },
  { key: 'XG', label: 'XG (12 fatias)' },
  { key: 'GG', label: 'GG (16 fatias)' },
];

// preços por tamanho de cada grupo de sabores
const TIERS = {
  trad: { P: 30, M: 40, G: 50, XG: 70, GG: 90 },
  esp: { P: 35, M: 45, G: 55, XG: 75, GG: 95 },
  prem: { P: 40, M: 50, G: 60, XG: 80, GG: 110 },
};

const CATEGORIES = [
  { id: 'trad', tab: 'Tradicionais', title: 'Pizzas tradicionais', blurb: 'Os sabores clássicos, do jeito que todo mundo gosta.', photo: 'images/pizza_item_1.jpg', tiers: [{ tier: 'trad' }] },
  { id: 'esp', tab: 'Especiais', title: 'Pizzas especiais', blurb: 'Recheios mais completos para quem quer variar.', photo: 'images/pizza_item_2.jpg', tiers: [{ tier: 'esp' }] },
  { id: 'prem', tab: 'Premium', title: 'Pizzas premium', blurb: 'Nossos recheios mais elaborados.', photo: 'images/pizza_item_3.jpg', tiers: [{ tier: 'prem' }] },
  { id: 'doces', tab: 'Doces', title: 'Pizzas doces', blurb: 'Para fechar a noite com sobremesa.', photo: 'images/pizza_item_5.jpg', tiers: [{ label: 'Doces especiais', tier: 'esp' }, { label: 'Doces premium', tier: 'prem' }] },
  { id: 'bebidas', tab: 'Bebidas', title: 'Bebidas', blurb: 'Refrigerantes e sucos para acompanhar.', photo: 'images/promo_1.jpg' },
  { id: 'sucos', tab: 'Sucos', title: 'Sucos', blurb: 'Copão de 400 ml.' },
  { id: 'cremes', tab: 'Cremes', title: 'Cremes', blurb: 'Copão de 400 ml.' },
];

const ITEMS = [];
const pizza = (num, name, desc, cat, tier) => ITEMS.push({ id: 'p' + num, num, name, desc, cat, tier });
const simple = (id, name, desc, price, cat) => ITEMS.push({ id, name, desc, price, cat });

// Tradicionais
pizza(1, 'Calabresa', 'Molho, mussarela, calabresa, cebola e orégano.', 'trad', 'trad');
pizza(2, 'Queijo', 'Molho, mussarela, tomate, azeitona e orégano.', 'trad', 'trad');
pizza(3, 'Presunto', 'Molho, mussarela, presunto, tomate, milho e orégano.', 'trad', 'trad');
pizza(4, 'Margherita', 'Molho, mussarela, tomate, manjericão fresco e orégano.', 'trad', 'trad');
pizza(5, 'Bacon', 'Molho, mussarela, bacon, cebola e orégano.', 'trad', 'trad');

// Especiais
pizza(6, 'Quatro queijos', 'Molho, mussarela, catupiry, cheddar, provolone e orégano.', 'esp', 'esp');
pizza(7, 'Vegetariana', 'Molho, mussarela, brócolis, tomate, milho, ervilha, azeitona, ovo, manjericão e orégano.', 'esp', 'esp');
pizza(8, 'Portuguesa', 'Molho, mussarela, presunto, milho, ervilha, pimentão, ovo e orégano.', 'esp', 'esp');
pizza(9, 'Hot-dog', 'Molho, mussarela, salsicha, milho, ervilha, azeitona, batata palha e orégano.', 'esp', 'esp');
pizza(10, 'Americana', 'Molho, mussarela, bacon, ovo e orégano.', 'esp', 'esp');
pizza(11, 'Barbacon', 'Molho, mussarela, bacon, barbecue e orégano.', 'esp', 'esp');
pizza(12, 'Catubresa', 'Molho, mussarela, calabresa, catupiry e orégano.', 'esp', 'esp');
pizza(13, 'Brasileira', 'Molho, mussarela, tomate, milho, azeitona, manjericão fresco e orégano.', 'esp', 'esp');
pizza(14, 'Brócolis com alho', 'Molho, mussarela, brócolis, alho frito granulado e orégano.', 'esp', 'esp');
pizza(15, 'Calabacon', 'Molho, mussarela, calabresa, bacon e orégano.', 'esp', 'esp');
pizza(16, 'Cheddar & bacon', 'Molho, mussarela, bacon, cheddar e orégano.', 'esp', 'esp');
pizza(17, 'Da roça', 'Molho, mussarela, presunto, bacon, milho e orégano.', 'esp', 'esp');
pizza(18, 'Risolli', 'Molho, mussarela, milho, creme de leite, catupiry e orégano.', 'esp', 'esp');

// Premium
pizza(24, 'À moda', 'Molho, mussarela, presunto, calabresa, bacon, tomate, milho, azeitona e orégano.', 'prem', 'prem');
pizza(25, 'Abadiense', 'Molho, mussarela, frango, milho, tomate, cheddar, catupiry original, bacon e orégano.', 'prem', 'prem');
pizza(26, 'Baiana', 'Molho, mussarela, calabresa, pimenta calabresa, ovo cozido e orégano.', 'prem', 'prem');
pizza(27, 'Brobacon', 'Molho, mussarela, brócolis, bacon e orégano.', 'prem', 'prem');
pizza(28, 'Caipira', 'Molho, mussarela, frango, bacon, ovo e orégano.', 'prem', 'prem');
pizza(29, 'Carne seca', 'Molho, mussarela, carne seca, tomate, cebola e orégano.', 'prem', 'prem');
pizza(30, 'Costela com barbecue', 'Molho, mussarela, costela desfiada, barbecue, azeitona e orégano.', 'prem', 'prem');
pizza(31, 'Costela com catupiry original', 'Molho, mussarela, costela desfiada, catupiry original, azeitona e orégano.', 'prem', 'prem');
pizza(32, 'Do chef', 'Molho, mussarela, provolone, bacon e orégano.', 'prem', 'prem');
pizza(33, 'Do pai', 'Molho, mussarela, frango, cheddar, bacon, cebola e orégano.', 'prem', 'prem');
pizza(34, 'Frango catupiry', 'Molho, mussarela, frango, catupiry original, milho e orégano.', 'prem', 'prem');
pizza(35, 'Frango com bacon', 'Molho, mussarela, frango, bacon e orégano.', 'prem', 'prem');
pizza(36, 'Frango supreme', 'Molho, mussarela, frango, cream cheese, bacon e orégano.', 'prem', 'prem');
pizza(37, 'Lombo com bacon', 'Molho, mussarela, lombo canadense, cream cheese, bacon, cebola e orégano.', 'prem', 'prem');
pizza(38, 'Lombo com cream cheese', 'Molho, mussarela, lombo canadense, cream cheese, azeitona e orégano.', 'prem', 'prem');
pizza(39, 'Portuguesa 2', 'Molho, mussarela, lombo canadense, tomate, pimentão, ovo, azeitona, cebola e orégano.', 'prem', 'prem');
pizza(40, 'Strogonoff', 'Molho, mussarela, frango, catupiry original, creme de leite, batata palha, azeitona e orégano.', 'prem', 'prem');
pizza(41, 'Tanto faz', 'Molho, mussarela, calabresa, bacon, barbecue e orégano.', 'prem', 'prem');

// Doces especiais
pizza(19, 'Chocolate', 'Molho doce, mussarela e chocolate ao leite.', 'doces', 'esp');
pizza(20, 'Prestígio', 'Molho doce, mussarela, chocolate ao leite e coco ralado.', 'doces', 'esp');
pizza(21, 'Choconana', 'Molho doce, mussarela, chocolate ao leite, banana e canela.', 'doces', 'esp');
pizza(22, 'Churros', 'Molho doce, mussarela, doce de leite, canela e açúcar.', 'doces', 'esp');
pizza(23, 'Brigadeiro', 'Molho doce, mussarela, chocolate ao leite e granulado.', 'doces', 'esp');

// Doces premium
pizza(42, '2 Amores', 'Molho doce, mussarela, chocolate preto e branco.', 'doces', 'prem');
pizza(43, 'Chocobacon', 'Molho doce, mussarela, chocolate ao leite e pedaços de bacon.', 'doces', 'prem');
pizza(44, "M&M's", "Molho doce, mussarela, chocolate ao leite e chocolate M&M's.", 'doces', 'prem');
pizza(45, 'Nutella', 'Molho doce, mussarela e Nutella.', 'doces', 'prem');
pizza(46, 'Romeu e Julieta', 'Molho doce, mussarela e goiabada em cubos.', 'doces', 'prem');
pizza(47, 'Sensação', 'Molho doce, mussarela, chocolate ao leite e morango.', 'doces', 'prem');

// Bebidas
simple('b1', 'Jaó Guaraná 2L', '', 10, 'bebidas');
simple('b2', 'Coca-Cola 2L', '', 14, 'bebidas');
simple('b3', 'Guaraná 2L', '', 14, 'bebidas');
simple('b4', 'Mineiro 1,5L', '', 10, 'bebidas');
simple('b5', 'Guaraná 1,5L Zero', '', 10, 'bebidas');
simple('b6', 'Lá Fruit suco 1L (uva)', '', 10, 'bebidas');
simple('b7', 'Lá Fruit suco 1L (maracujá)', '', 10, 'bebidas');

// Sucos
simple('s1', 'Suco de laranja', 'Copão de 400 ml.', 7, 'sucos');
simple('s2', 'Suco de maracujá', 'Copão de 400 ml.', 7, 'sucos');
simple('s3', 'Suco de abacaxi', 'Copão de 400 ml.', 5, 'sucos');
simple('s4', 'Suco de manga', 'Copão de 400 ml.', 5, 'sucos');
simple('s5', 'Suco de goiaba', 'Copão de 400 ml.', 5, 'sucos');
simple('s6', 'Suco de acerola com laranja', 'Copão de 400 ml.', 5, 'sucos');
simple('s7', 'Suco de limão', 'Copão de 400 ml.', 5, 'sucos');

// Cremes
simple('c1', 'Creme de abacaxi', 'Copão de 400 ml.', 12.99, 'cremes');
simple('c2', 'Creme de morango', 'Copão de 400 ml.', 12.99, 'cremes');
simple('c3', 'Creme de maracujá', 'Copão de 400 ml.', 12.99, 'cremes');
simple('c4', 'Creme de manga', 'Copão de 400 ml.', 12.99, 'cremes');

/* ===== CARDÁPIO (tela) ===== */
const tabsEl = document.querySelector('#menu-tabs');
const panelEl = document.querySelector('#menu-panel');

function headHtml(cat) {
  const groups = (cat.tiers || [])
    .map(
      (t) => `
      <div class="size-group">
        ${t.label ? `<strong>${t.label}</strong>` : ''}
        <div class="size-chips">
          ${SIZES.map((s) => `<span>${s.label}: <b>${brl(TIERS[t.tier][s.key])}</b></span>`).join('')}
        </div>
      </div>`
    )
    .join('');

  return `
    <div class="panel-head">
      ${cat.photo ? `<img src="${cat.photo}" alt="" />` : ''}
      <div>
        <h2>${cat.title}</h2>
        <p>${cat.blurb}</p>
        ${groups}
      </div>
    </div>`;
}

function itemHtml(item) {
  const isPizza = Boolean(item.tier);
  const title = isPizza
    ? `<span class="num">${item.num}</span>${escapeHtml(item.name)}`
    : escapeHtml(item.name);

  const select = isPizza
    ? `<select aria-label="Tamanho de ${escapeHtml(item.name)}">
         ${SIZES.map((s) => `<option value="${s.key}"${s.key === 'G' ? ' selected' : ''}>${s.label}</option>`).join('')}
       </select>`
    : '';

  const price = isPizza ? TIERS[item.tier].G : item.price;

  // foto provisória: repete as 6 fotos disponíveis entre as pizzas
  const photo = isPizza
    ? `<img class="item-img" src="images/pizza_item_${((item.num - 1) % 6) + 1}.jpg" alt="" loading="lazy" />`
    : '';

  return `
    <article class="item" data-id="${item.id}">
      <div class="item-top">
        ${photo}
        <div>
          <h3>${title}</h3>
          ${item.desc ? `<p>${escapeHtml(item.desc)}</p>` : ''}
        </div>
      </div>
      <div class="item-buy">
        ${select}
        <span class="item-price">${brl(price)}</span>
        <a href="#cart" class="btn add-cart">Adicionar</a>
      </div>
    </article>`;
}

function renderPanel(catId) {
  const cat = CATEGORIES.find((c) => c.id === catId);
  const items = ITEMS.filter((i) => i.cat === catId);
  panelEl.innerHTML = headHtml(cat) + `<div class="items">${items.map(itemHtml).join('')}</div>`;

  tabsEl.querySelectorAll('.tab').forEach((tab) => {
    tab.setAttribute('aria-selected', tab.dataset.cat === catId ? 'true' : 'false');
  });
}

tabsEl.innerHTML = CATEGORIES.map(
  (c) => `<button type="button" class="tab" role="tab" data-cat="${c.id}">${c.tab}</button>`
).join('');

tabsEl.addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if (tab) renderPanel(tab.dataset.cat);
});

// troca de tamanho atualiza o preço do cartão
panelEl.addEventListener('change', (e) => {
  const select = e.target.closest('select');
  if (!select) return;
  const card = select.closest('.item');
  const item = ITEMS.find((i) => i.id === card.dataset.id);
  card.querySelector('.item-price').textContent = brl(TIERS[item.tier][select.value]);
});

/* ===== CARRINHO ===== */
let cart = [];

try {
  cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch (e) {
  cart = [];
}

const itemsEl = document.querySelector('#cart-items');
const totalEl = document.querySelector('#cart-total');
const countEl = document.querySelector('#cart-count');
const checkoutEl = document.querySelector('#checkout');
const clearEl = document.querySelector('#clear-cart');
const notesEl = document.querySelector('#cart-notes');

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (e) {}
}

function cartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateWhatsappLink() {
  const delivery = document.querySelector('input[name="delivery"]:checked');
  const notes = notesEl.value.trim();

  let msg = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
  cart.forEach((item) => {
    msg += `• ${item.qty}x ${item.name} - ${brl(item.price * item.qty)}\n`;
  });
  msg += `\nTotal: ${brl(cartTotal())}`;
  if (delivery) msg += `\nReceber por: ${delivery.value}`;
  if (notes) msg += `\nObservações: ${notes}`;

  checkoutEl.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

function render() {
  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Seu carrinho está vazio. Escolha uma pizza no cardápio.</p>';
  } else {
    itemsEl.innerHTML = cart
      .map(
        (item, i) => `
        <div class="cart-item">
          <span class="item-name">${escapeHtml(item.name)}</span>
          <div class="qty">
            <button type="button" data-action="minus" data-index="${i}" aria-label="Diminuir quantidade">−</button>
            <span>${item.qty}</span>
            <button type="button" data-action="plus" data-index="${i}" aria-label="Aumentar quantidade">+</button>
          </div>
          <span>${brl(item.price * item.qty)}</span>
          <button type="button" class="remove" data-action="remove" data-index="${i}" aria-label="Remover item">×</button>
        </div>`
      )
      .join('');
  }

  totalEl.textContent = brl(cartTotal());
  countEl.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

  const hasItems = cart.length > 0;
  checkoutEl.style.display = hasItems ? 'inline-block' : 'none';
  clearEl.style.display = hasItems ? 'inline-block' : 'none';

  updateWhatsappLink();
  save();
}

itemsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;

  const i = Number(btn.dataset.index);
  const action = btn.dataset.action;

  if (action === 'plus') cart[i].qty++;
  if (action === 'minus') {
    cart[i].qty--;
    if (cart[i].qty <= 0) cart.splice(i, 1);
  }
  if (action === 'remove') cart.splice(i, 1);

  render();
});

clearEl.addEventListener('click', () => {
  cart = [];
  render();
});

notesEl.addEventListener('input', updateWhatsappLink);
document.querySelectorAll('input[name="delivery"]').forEach((r) => r.addEventListener('change', updateWhatsappLink));

// adicionar ao carrinho (funciona para os itens criados dinamicamente)
panelEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-cart');
  if (!btn) return;

  const card = btn.closest('.item');
  const item = ITEMS.find((i) => i.id === card.dataset.id);

  let name = item.name;
  let price = item.price;
  let key = item.id;

  if (item.tier) {
    const sizeKey = card.querySelector('select').value;
    const size = SIZES.find((s) => s.key === sizeKey);
    name = `${item.num}. ${item.name} - ${size.label}`;
    price = TIERS[item.tier][sizeKey];
    key = `${item.id}-${sizeKey}`;
  }

  const existing = cart.find((c) => c.key === key);
  if (existing) existing.qty++;
  else cart.push({ key, name, price, qty: 1 });

  render();
});

/* ===== INÍCIO ===== */
renderPanel('trad');
render();
