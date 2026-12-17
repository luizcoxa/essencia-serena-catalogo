import { emit, on } from '../../shared/lib/bus.js';
import { logoHtml } from '../../shared/components/logo.js';

// Fotos próprias do slice: cada slice carrega o que mostra, sem importar de outro.
const tiles = [
  { src: 'instagram/hibisco-negro.jpg', alt: 'Sabonete negro em formato de flor sobre bandeja de madeira, entre hibiscos vermelhos', tone: 'wine', place: 'big', w: 640, h: 640 },
  { src: 'produtos/crisantemo.jpg', alt: 'Sabonete crisântemo amarelo', tone: 'moss', place: 'a' },
  { src: 'produtos/massageador.jpg', alt: 'Sabonete massageador azul-turquesa', tone: 'plum', place: 'b' },
  { src: 'produtos/rosa.jpg', alt: 'Sabonete em formato de rosa branca', tone: 'smoke', place: 'c' },
  { src: 'produtos/favo.jpg', alt: 'Sabonete favo de mel âmbar', tone: 'moss', place: 'd' },
  { src: 'produtos/girassol.jpg', alt: 'Sabonete girassol rosa', tone: 'plum', place: 'e' },
  { src: 'produtos/botanico.jpg', alt: 'Sabonete botânico verde com ervas', tone: 'wine', place: 'f' },
];

const splitWords = (text) =>
  text.split(' ').map((w, i) => `<span class="word"><span style="--w:${i}">${w}</span></span>`).join(' ');

export function mountHero(root) {
  root.className = 'hero';
  root.innerHTML = `
    <div class="hero__left">
      ${logoHtml('hero__logo')}
      <div class="hero__copy">
        <h1 class="hero__title">${splitWords('Sabonetes artesanais que acalmam')}</h1>
        <p class="hero__lead">Autocuidado feito com carinho. Dezenove sabonetes, vinte e cinco essências e sabonetes personalizados, com encomendas para Foz do Iguaçu.</p>
        <a class="btn" href="#catalogo">Ver o catálogo</a>
      </div>
    </div>
    <div class="hero__right">
      <nav class="hero__nav" aria-label="Principal">
        <a href="#catalogo">Catálogo</a>
        <a href="#essencias">Essências</a>
        <a href="#spa">Spa dos pés</a>
        <a href="#contato">Contato</a>
        <button type="button" class="hero__cart" data-cart-open>Meu pedido <span data-cart-count>0</span></button>
      </nav>
      <div class="hero__mosaic" data-parallax="-0.5">
        ${tiles
          .map(
            (t) => `
          <figure class="hero__tile hero__tile--${t.place} tone-${t.tone}">
            <img src="public/images/${t.src}" alt="${t.alt}" width="${t.w || 360}" height="${t.h || 480}" ${t.place === 'big' ? 'fetchpriority="high"' : 'loading="lazy"'}>
          </figure>`,
          )
          .join('')}
      </div>
    </div>
  `;

  root.querySelector('[data-cart-open]').addEventListener('click', () => emit('cart:open'));
  const count = root.querySelector('[data-cart-count]');
  on('cart:changed', ({ totalQty }) => { count.textContent = totalQty; });

  requestAnimationFrame(() => root.classList.add('is-ready'));
}
