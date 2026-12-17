import { on } from '../../shared/lib/bus.js';
import { brand, whatsappLink } from '../../shared/config.js';
import { money } from '../../shared/lib/format.js';

export function buildMessage({ items, total, hasQuote }, customerName = '') {
  const lines = items.map((item) => {
    if (item.custom) return `• Sabonete personalizado: ${item.description} (valor a combinar)`;
    const picked = item.essences.filter(Boolean);
    const counts = picked.reduce((map, e) => map.set(e, (map.get(e) || 0) + 1), new Map());
    const essence = picked.length
      ? ` — essência: ${[...counts].map(([e, n]) => (item.qty > 1 ? `${n} ${e}` : e)).join(', ')}`
      : '';
    return `• ${item.qty}x ${item.name}${essence} (${money(item.price * item.qty)})`;
  });

  return [
    `Olá, ${brand.name}! Gostaria de fazer um pedido:`,
    '',
    ...lines,
    '',
    hasQuote ? `Total dos itens com valor fixo: ${money(total)} (+ personalizados a combinar)` : `Total: ${money(total)}`,
    customerName.trim() ? `\nMeu nome: ${customerName.trim()}` : '',
  ]
    .join('\n')
    .trim();
}

export function mountWhatsappCheckout(root) {
  root.innerHTML = `
    <label class="checkout__name">
      <span>Seu nome (opcional)</span>
      <input type="text" name="nome" autocomplete="given-name" placeholder="Como podemos te chamar?">
    </label>
    <a class="btn checkout__send" target="_blank" rel="noopener" aria-disabled="true">Enviar pedido pelo WhatsApp</a>
  `;
  const input = root.querySelector('input');
  const link = root.querySelector('a');
  let state = { items: [], total: 0, hasQuote: false };

  const refresh = () => {
    const empty = state.items.length === 0;
    link.setAttribute('aria-disabled', String(empty));
    link.href = empty ? whatsappLink() : whatsappLink(buildMessage(state, input.value));
  };

  on('cart:changed', (next) => { state = next; refresh(); });
  input.addEventListener('input', refresh);
  link.addEventListener('click', (event) => {
    if (link.getAttribute('aria-disabled') === 'true') event.preventDefault();
  });
  refresh();
}
