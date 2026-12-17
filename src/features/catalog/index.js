import { emit, on } from '../../shared/lib/bus.js';
import { money, escapeHtml } from '../../shared/lib/format.js';
import { products, toneFor } from './products.js';

export function mountCatalog(root) {
  root.innerHTML = `
    <div class="section__head">
      <h2 id="catalogo-titulo" data-reveal>Catálogo completo</h2>
      <p data-reveal style="--i:1">Dezenove sabonetes feitos à mão. Toque em Adicionar para montar o seu pedido; a essência de cada sabonete você escolhe na hora de revisar.</p>
    </div>
    <ul class="catalog">
      ${products.map(renderTile).join('')}
    </ul>
  `;

  const controls = new Map(
    products.map((p) => [p.id, root.querySelector(`[data-product="${p.id}"] [data-controls]`)]),
  );
  products.forEach((p) => renderControls(controls.get(p.id), p.id, 0));

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-act]');
    if (!button) return;
    const id = button.closest('[data-product]').dataset.product;
    const product = products.find((p) => p.id === id);
    if (button.dataset.act === 'add') emit('cart:add', { id: product.id, name: product.name, price: product.price });
    if (button.dataset.act === 'inc') emit('cart:add', { id: product.id, name: product.name, price: product.price });
    if (button.dataset.act === 'dec') emit('cart:decrement', { id });
  });

  on('cart:changed', ({ items }) => {
    for (const p of products) {
      const qty = items.filter((i) => i.productId === p.id).reduce((sum, i) => sum + i.qty, 0);
      renderControls(controls.get(p.id), p.id, qty);
    }
  });
}

function renderTile(product, index) {
  const tone = toneFor(index);
  return `
    <li class="tile" data-product="${product.id}" data-reveal style="--i:${index % 4}">
      <div class="tile__art tone-${tone}">
        ${product.semFoto
          ? '<span class="tile__soon">Foto em breve</span>'
          : `<img src="public/images/produtos/${product.id}.jpg" alt="${escapeHtml(product.alt)}" width="360" height="480" loading="lazy">`}
      </div>
      <div class="tile__body">
        <h3 class="tile__name">${escapeHtml(product.name)}</h3>
        <p class="tile__meta"><strong>${money(product.price)}</strong><span>aprox. ${product.grams} g</span></p>
        <div class="tile__controls" data-controls></div>
      </div>
    </li>
  `;
}

function renderControls(el, id, qty) {
  if (!el) return;
  if (qty === 0) {
    el.innerHTML = `<button type="button" class="tile__add" data-act="add">Adicionar</button>`;
    return;
  }
  el.innerHTML = `
    <div class="tile__stepper" role="group" aria-label="Quantidade">
      <button type="button" data-act="dec" aria-label="Diminuir">−</button>
      <output aria-live="polite">${qty}</output>
      <button type="button" data-act="inc" aria-label="Aumentar">+</button>
    </div>
  `;
}
