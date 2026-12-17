import { emit, on } from '../../shared/lib/bus.js';
import { money, escapeHtml } from '../../shared/lib/format.js';
import { essences } from '../../shared/data/essences.js';

const STORAGE_KEY = 'essencia-serena:cart:v1';

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};
const save = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* modo privado ou sem armazenamento: o carrinho vale só nesta visita */
  }
};

export function mountCart(root) {
  let items = load();

  root.innerHTML = `
    <button type="button" class="cart-fab" data-fab hidden>
      Meu pedido <span data-fab-qty></span><span data-fab-total></span>
    </button>
    <div class="toast" role="status" aria-live="polite" data-toast hidden>
      <p data-toast-text></p>
      <button type="button" data-toast-open>Ver pedido</button>
    </div>
    <dialog class="cart" aria-labelledby="cart-title">
      <div class="cart__panel">
        <header class="cart__head">
          <h2 id="cart-title">Meu pedido</h2>
          <button type="button" class="cart__close" data-close aria-label="Fechar">Fechar</button>
        </header>
        <div class="cart__body" data-body></div>
        <footer class="cart__foot">
          <p class="cart__total"><span>Total</span><strong data-total></strong></p>
          <p class="cart__note" data-note hidden>Sabonetes personalizados têm valor combinado no WhatsApp.</p>
          <div data-slot="checkout"></div>
        </footer>
      </div>
    </dialog>
  `;

  const dialog = root.querySelector('dialog');
  const body = root.querySelector('[data-body]');
  const fab = root.querySelector('[data-fab]');
  const toast = root.querySelector('[data-toast]');
  let toastTimer;
  const showToast = (text) => {
    root.querySelector('[data-toast-text]').textContent = text;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('is-on'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2600);
  };
  root.querySelector('[data-toast-open]').addEventListener('click', () => { toast.classList.remove('is-on'); dialog.showModal(); });

  const open = () => dialog.showModal();
  const close = () => dialog.close();

  fab.addEventListener('click', open);
  root.querySelector('[data-close]').addEventListener('click', close);
  dialog.addEventListener('click', (event) => { if (event.target === dialog) close(); });
  on('cart:open', open);

  on('cart:add', ({ id, name, price }) => {
    const line = items.find((i) => i.productId === id);
    if (line) {
      line.qty += 1;
      line.essences.push('');
    } else {
      items.push({ key: id, productId: id, name, price, qty: 1, essences: [''] });
    }
    commit();
    pulse();
    showToast(`${name} entrou no seu pedido.`);
  });

  on('cart:decrement', ({ id }) => {
    const line = items.find((i) => i.productId === id);
    if (line) removeUnit(line);
    commit();
  });

  on('cart:add-custom', ({ description }) => {
    items.push({ key: `custom-${Date.now()}`, custom: true, name: 'Sabonete personalizado', description, price: null, qty: 1, essences: [] });
    commit();
    pulse();
    open();
  });

  body.addEventListener('click', (event) => {
    const button = event.target.closest('[data-act]');
    if (!button) return;
    const line = items.find((i) => i.key === button.closest('[data-key]').dataset.key);
    if (!line) return;
    if (button.dataset.act === 'inc') { line.qty += 1; line.essences.push(''); }
    if (button.dataset.act === 'dec') removeUnit(line);
    if (button.dataset.act === 'remove') items = items.filter((i) => i !== line);
    commit();
  });

  body.addEventListener('change', (event) => {
    const select = event.target.closest('select[data-unit]');
    if (!select) return;
    const line = items.find((i) => i.key === select.closest('[data-key]').dataset.key);
    if (line) line.essences[Number(select.dataset.unit)] = select.value;
    save(items);
    notify();
  });

  function removeUnit(line) {
    line.qty -= 1;
    line.essences.pop();
    if (line.qty <= 0) items = items.filter((i) => i !== line);
  }

  function pulse() {
    fab.classList.remove('is-pulse');
    void fab.offsetWidth;
    fab.classList.add('is-pulse');
  }

  function snapshot() {
    const priced = items.filter((i) => !i.custom);
    return {
      items: items.map((i) => ({ ...i, essences: [...i.essences] })),
      totalQty: items.reduce((sum, i) => sum + i.qty, 0),
      total: priced.reduce((sum, i) => sum + i.price * i.qty, 0),
      hasQuote: items.some((i) => i.custom),
    };
  }

  function notify() {
    emit('cart:changed', snapshot());
  }

  function commit() {
    save(items);
    render();
    notify();
  }

  function render() {
    const state = snapshot();
    fab.hidden = state.totalQty === 0;
    root.querySelector('[data-fab-qty]').textContent = `(${state.totalQty})`;
    root.querySelector('[data-fab-total]').textContent = state.total ? money(state.total) : '';
    root.querySelector('[data-total]').textContent = state.total || !state.hasQuote ? money(state.total) : 'a combinar';
    root.querySelector('[data-note]').hidden = !state.hasQuote;

    if (items.length === 0) {
      body.innerHTML = `<p class="cart__empty">Seu pedido está vazio. Volte ao catálogo e toque em Adicionar nos sabonetes que você gostou.</p>`;
      return;
    }
    // Não recria os <select> se só o total mudou: o foco do teclado não pode se perder.
    body.innerHTML = items.map(renderLine).join('');
  }

  render();
  queueMicrotask(notify);
}

function renderLine(line) {
  if (line.custom) {
    return `
      <article class="line" data-key="${line.key}">
        <div class="line__top">
          <h3>${line.name}</h3>
          <button type="button" class="line__remove" data-act="remove">Remover</button>
        </div>
        <p class="line__desc">${escapeHtml(line.description)}</p>
        <p class="line__price">Valor combinado no WhatsApp</p>
      </article>`;
  }
  const options = (selected) =>
    `<option value="">Escolher depois no WhatsApp</option>` +
    essences.map((e) => `<option${e === selected ? ' selected' : ''}>${e}</option>`).join('');

  return `
    <article class="line" data-key="${line.key}">
      <div class="line__top">
        <h3>${escapeHtml(line.name)}</h3>
        <button type="button" class="line__remove" data-act="remove">Remover</button>
      </div>
      <div class="line__qty">
        <div class="stepper" role="group" aria-label="Quantidade de ${escapeHtml(line.name)}">
          <button type="button" data-act="dec" aria-label="Diminuir">−</button>
          <output>${line.qty}</output>
          <button type="button" data-act="inc" aria-label="Aumentar">+</button>
        </div>
        <p class="line__price">${money(line.price * line.qty)}</p>
      </div>
      <div class="line__essences">
        ${line.essences
          .map(
            (selected, index) => `
          <label>
            <span>${line.qty > 1 ? `Essência do sabonete ${index + 1}` : 'Essência'}</span>
            <select data-unit="${index}">${options(selected)}</select>
          </label>`,
          )
          .join('')}
      </div>
    </article>`;
}
