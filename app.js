/* Gerado por scripts/build.mjs a partir de src/. Não edite: rode "node scripts/build.mjs". */
(() => {
const __modules = {};
__modules['src/shared/lib/reveal.js'] = (() => {
// Entrada ao rolar: cada [data-reveal] sobe e aparece uma vez, escalonado por --i.
function observeReveals(root = document) {
  const targets = root.querySelectorAll('[data-reveal]:not(.is-in)');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  targets.forEach((el) => io.observe(el));
}

return { observeReveals };
})();

__modules['src/shared/lib/bus.js'] = (() => {
// Canal de eventos entre slices: ninguém importa outro slice, todos falam por aqui.
const channel = new EventTarget();

const emit = (name, detail) => channel.dispatchEvent(new CustomEvent(name, { detail }));

const on = (name, handler) => {
  const listener = (event) => handler(event.detail);
  channel.addEventListener(name, listener);
  return () => channel.removeEventListener(name, listener);
};

return { emit, on };
})();

__modules['src/shared/config.js'] = (() => {
const brand = {
  name: 'Essência Serena',
  suffix: 'Ateliê',
  tagline: 'Um toque de serenidade para o seu dia',
  whatsappNumber: '5545988135368',
  whatsappLabel: '(45) 98813-5368',
  instagramUser: 'essenciaserena_atelier',
};

const whatsappLink = (text = '') =>
  `https://wa.me/${brand.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

const instagramLink = `https://instagram.com/${brand.instagramUser}`;

return { brand, whatsappLink, instagramLink };
})();

__modules['src/shared/components/logo.js'] = (() => {
const { brand } = __modules['src/shared/config.js'];
// Logo recriado em texto (o arquivo original da marca é só a foto de perfil, 150 px).
const logoHtml = (className = '') => `
  <a class="logo ${className}" href="#inicio" aria-label="${brand.name} ${brand.suffix}, voltar ao início">
    <span class="logo__script" aria-hidden="true">Essência</span>
    <span class="logo__name" aria-hidden="true">SERENA</span>
    <span class="logo__sub" aria-hidden="true">ATELIER</span>
  </a>`;

return { logoHtml };
})();

__modules['src/features/hero/index.js'] = (() => {
const { emit, on } = __modules['src/shared/lib/bus.js'];
const { logoHtml } = __modules['src/shared/components/logo.js'];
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

function mountHero(root) {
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

return { mountHero };
})();

__modules['src/shared/lib/format.js'] = (() => {
const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

const money = (value) => brl.format(value).replace(/\s/g, ' ');

const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

return { money, escapeHtml };
})();

__modules['src/features/catalog/products.js'] = (() => {
// Catálogo da cliente (fonte: apresentação "Formatos sabonetes artesanais").
// price em reais, grams = peso aproximado.
const products = [
  { id: 'massageador', name: 'Sabonete massageador', price: 12.0, grams: 120, alt: 'Sabonete massageador azul-turquesa com relevo de bolinhas' },
  { id: 'girassol', name: 'Sabonete girassol', price: 8.99, grams: 100, alt: 'Sabonete girassol rosa na palma da mão' },
  { id: 'crisantemo', name: 'Sabonete crisântemo', price: 8.99, grams: 100, alt: 'Sabonete crisântemo amarelo' },
  { id: 'flor-de-hibisco', name: 'Sabonete flor de hibisco', price: 8.99, grams: 100, alt: 'Sabonete rosa em formato de flor de hibisco' },
  { id: 'oval', name: 'Sabonete oval', price: 5.0, grams: 50, alt: 'Sabonete oval translúcido marrom-avermelhado' },
  { id: 'rosa', name: 'Sabonete rosa', price: 7.99, grams: 70, alt: 'Sabonete branco em formato de rosa' },
  { id: 'botanico', name: 'Sabonete botânico', price: 8.99, grams: 80, alt: 'Dois sabonetes verdes com ervas, um redondo e um quadrado' },
  { id: 'plumeria', name: 'Sabonete plumméria', price: 5.99, grams: 50, alt: 'Sabonete amarelo em formato de flor plumméria' },
  { id: 'retangular', name: 'Sabonete retangular', price: 8.99, grams: 100, alt: 'Sabonete retangular marrom esfoliante' },
  { id: 'redondo', name: 'Sabonete redondo', price: 5.0, grams: 50, alt: 'Sabonete redondo azul-petróleo com glitter dourado' },
  { id: 'flor', name: 'Sabonete flor', price: 5.99, grams: 60, alt: 'Sabonete marrom em formato de flor' },
  { id: 'cilindrico', name: 'Sabonete cilíndrico', price: 8.0, grams: 80, alt: 'Sabonete cilíndrico verde translúcido' },
  { id: 'favo', name: 'Sabonete favo', price: 10.0, grams: 100, alt: 'Sabonete âmbar em formato de favo de mel' },
  // CONFIRMAR COM A CLIENTE: o catálogo traz "R$109,00", que parece erro de digitação (provável R$10,99).
  { id: 'mel', name: 'Sabonete de mel', price: 10.99, grams: 100, alt: 'Sabonete âmbar redondo com abelha em relevo' },
  { id: 'abelha', name: 'Sabonete abelha', price: 8.0, grams: 80, alt: 'Sabonete âmbar em formato de abelha' },
  { id: 'anjo', name: 'Sabonete anjo', price: 6.99, grams: 50, alt: 'Sabonete amarelo-claro com relevo de anjo' },
  { id: 'hello-kit', name: 'Sabonete Hello kit', price: 3.99, grams: 40, alt: 'Sabonete rosa em formato de gatinha' },
  { id: 'dinossauro', name: 'Sabonete dinossauro', price: 6.99, grams: 60, alt: 'Dois sabonetes de dinossauro verde-menta' },
  // Novidade do Instagram (reel de 21/11/2026). CONFIRMAR COM A CLIENTE: preço e peso são provisórios (padrão do catálogo) e falta a foto (semFoto: true mostra "Foto em breve"; ao ter public/images/produtos/acafrao-mel-cidreira.jpg, remova a flag).
  { id: 'acafrao-mel-cidreira', name: 'Sabonete de açafrão, mel e cidreira', price: 8.99, grams: 100, semFoto: true },
];

const tones = ['plum', 'moss', 'wine', 'smoke'];
const toneFor = (index) => tones[index % tones.length];

return { products, toneFor };
})();

__modules['src/features/catalog/index.js'] = (() => {
const { emit, on } = __modules['src/shared/lib/bus.js'];
const { money, escapeHtml } = __modules['src/shared/lib/format.js'];
const { products, toneFor } = __modules['src/features/catalog/products.js'];
function mountCatalog(root) {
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

return { mountCatalog };
})();

__modules['src/shared/data/essences.js'] = (() => {
// Fragrâncias disponíveis (lista da cliente). Usada pelo slice essences (vitrine) e pelo cart (escolha por item).
// Os grupos são só uma organização visual; a lista original não era agrupada.
const essenceGroups = [
  {
    title: 'Frutadas',
    items: ['Framboesa', 'Pera', 'Uva', 'Melancia', 'Ameixa', 'Pitaya', 'Morango', 'Maracujá', 'Pitanga Preta', 'Limão-siciliano'],
  },
  {
    title: 'Florais',
    items: ['Jasmim', 'Flor de Cerejeira', 'Lírio Branco', 'Orquídea', 'Flor de Laranjeira', 'Rosa Mosqueta', 'Camomila'],
  },
  {
    title: 'Suaves e amadeiradas',
    items: ['Algodão', 'Chá Branco', 'Lavanda Amber', 'Cedro', 'Mel', 'Vitta', 'Wersal Perfumeimports', 'Perfume das Fadas'],
  },
];

const essences = essenceGroups.flatMap((group) => group.items).sort((a, b) => a.localeCompare(b, 'pt-BR'));

return { essenceGroups, essences };
})();

__modules['src/features/essences/index.js'] = (() => {
const { essenceGroups, essences } = __modules['src/shared/data/essences.js'];
const tones = ['plum', 'moss', 'wine'];

function mountEssences(root) {
  const ribbon = essences.map((e) => `<span>${e}</span>`).join('');
  root.innerHTML = `
    <div class="ribbon" aria-hidden="true"><div class="ribbon__track">${ribbon}${ribbon}</div></div>
    <div class="section__head">
      <h2 id="essencias-titulo" data-reveal>Vinte e cinco essências</h2>
      <p data-reveal style="--i:1">Qualquer sabonete do catálogo pode levar a fragrância que você preferir. Escolha no momento de revisar o pedido.</p>
    </div>
    <div class="essences">
      ${essenceGroups
        .map(
          (group, index) => `
        <article class="essences__group tone-${tones[index % tones.length]}" data-reveal style="--i:${index}">
          <h3>${group.title}</h3>
          <ul>${group.items.map((name) => `<li>${name}</li>`).join('')}</ul>
        </article>`,
        )
        .join('')}
    </div>
  `;
}

return { mountEssences };
})();

__modules['src/features/customize/index.js'] = (() => {
const { emit } = __modules['src/shared/lib/bus.js'];
const bases = [
  { id: 'Base transparente', image: 'transparente', text: 'Deixa o sabonete com um visual incrível.' },
  { id: 'Base branca', image: 'branca', text: 'Oferece um aspecto clássico e suave.' },
  { id: 'Base perolada', image: 'perolada', text: 'Dá um brilho especial e um toque sofisticado.' },
];

const colors = [
  { name: 'Rosa', hex: '#f48fb1' },
  { name: 'Roxo', hex: '#7b2d8e' },
  { name: 'Vermelho', hex: '#c62828' },
  { name: 'Laranja', hex: '#f57c1f' },
  { name: 'Amarelo', hex: '#fbc02d' },
  { name: 'Verde', hex: '#4caf2a' },
  { name: 'Azul claro', hex: '#29a3e0' },
  { name: 'Azul escuro', hex: '#1347a6' },
  { name: 'Perolado', hex: '#f2ede4' },
];

const herbs = [
  'Camomila', 'Erva de Cidreira', 'Lavanda', 'Erva Doce', 'Açafrão', 'Hortelã',
  'Hibisco', 'Cravo', 'Canela', 'Argila Preta', 'Argila Rosa', 'Argila Dourada',
  'Sal Grosso', 'Beterraba em Pó', 'Dolomita',
];

function mountCustomize(root) {
  root.innerHTML = `
    <div class="custom">
      <div class="custom__intro" data-reveal>
        <h2 id="personalize-titulo">Personalize seu sabonete</h2>
        <p>Escolha a base, a cor e as ervas e crie um sabonete único, do seu jeito. O valor é combinado com a gente no WhatsApp.</p>
        <figure class="custom__photo tone-moss"><img src="public/images/produtos/mel.jpg" alt="Sabonete âmbar de mel com abelha em relevo, segurado com as duas mãos" width="360" height="480" loading="lazy"></figure>
      </div>

      <form class="custom__form" data-reveal style="--i:1">
        <fieldset>
          <legend>Base</legend>
          <div class="bases">
            ${bases
              .map(
                (b, i) => `
              <label class="base">
                <input type="radio" name="base" value="${b.id}" ${i === 1 ? 'checked' : ''}>
                <img src="public/images/bases/${b.image}.png" alt="" width="413" height="248" loading="lazy">
                <strong>${b.id}</strong>
                <span>${b.text}</span>
              </label>`,
              )
              .join('')}
          </div>
        </fieldset>

        <fieldset>
          <legend>Cor</legend>
          <div class="colors">
            ${colors
              .map(
                (c, i) => `
              <label class="color">
                <input type="radio" name="cor" value="${c.name}" ${i === 0 ? 'checked' : ''}>
                <span class="color__dot" style="background:${c.hex}"></span>
                <span class="color__name">${c.name}</span>
              </label>`,
              )
              .join('')}
          </div>
        </fieldset>

        <fieldset>
          <legend>Ervas e ingredientes</legend>
          <div class="herbs">
            ${herbs.map((h) => `<label class="herb"><input type="checkbox" name="erva" value="${h}"><span>${h}</span></label>`).join('')}
          </div>
        </fieldset>

        <div class="custom__summary">
          <p data-summary aria-live="polite"></p>
          <button type="submit" class="btn">Adicionar ao pedido</button>
        </div>
      </form>
    </div>
  `;

  const form = root.querySelector('form');
  const summary = root.querySelector('[data-summary]');

  const describe = () => {
    const data = new FormData(form);
    const picked = data.getAll('erva');
    const parts = [data.get('base'), `cor ${String(data.get('cor')).toLowerCase()}`];
    if (picked.length) parts.push(`com ${picked.join(', ')}`);
    return parts.join(', ');
  };
  const refresh = () => { summary.textContent = `Seu sabonete: ${describe()}.`; };

  form.addEventListener('change', refresh);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    emit('cart:add-custom', { description: describe() });
  });
  refresh();
}

return { mountCustomize };
})();

__modules['src/features/spa/index.js'] = (() => {
const { brand, whatsappLink } = __modules['src/shared/config.js'];
// Novidade divulgada no Instagram da marca ("Spa dos pés relaxante").
const rituals = [
  { name: 'Escalda-pés', text: 'Água morna com ervas e flores secas do ateliê.' },
  { name: 'Esfoliação', text: 'Remove a pele áspera e deixa os pés macios.' },
  { name: 'Hidratação', text: 'Cuidado final para a pele não ressecar.' },
  { name: 'Massagem relaxante', text: 'Para soltar o cansaço do dia.' },
];

function mountSpa(root) {
  root.className = 'spa';
  root.innerHTML = `
    <figure class="spa__photo" data-reveal>
      <img data-parallax="0.6" src="public/images/instagram/escalda-pes.jpg" alt="Pés em uma bacia de madeira com água e ervas do escalda-pés" width="640" height="640" loading="lazy">
    </figure>
    <div class="spa__body">
      <h2 id="spa-titulo" data-reveal>Spa dos pés relaxante</h2>
      <p class="spa__lead" data-reveal style="--i:1">A novidade da ${brand.name}: um ritual de autocuidado com aromas que acalmam. Pergunte como funciona pelo WhatsApp.</p>
      <ul class="spa__list">
        ${rituals.map((r, i) => `<li data-reveal style="--i:${i + 1}"><h3>${r.name}</h3><p>${r.text}</p></li>`).join('')}
      </ul>
      <a class="btn" data-reveal style="--i:5" href="${whatsappLink(`Olá, ${brand.name}! Quero saber mais sobre o Spa dos pés relaxante.`)}" target="_blank" rel="noopener">Quero saber mais</a>
    </div>
  `;
}

return { mountSpa };
})();

__modules['src/features/atelier/index.js'] = (() => {
const { brand, whatsappLink } = __modules['src/shared/config.js'];
function mountAtelier(root) {
  root.innerHTML = `
    <div class="atelier">
      <h2 id="atelie-titulo" class="atelier__title" data-reveal>Feito à mão, em Foz do Iguaçu</h2>
      <p class="atelier__text" data-reveal style="--i:1">Cada sabonete sai da forma no próprio ateliê, com a essência que você escolher. As encomendas atendem Foz do Iguaçu por enquanto.</p>
      <figure class="atelier__photo atelier__photo--a" data-reveal style="--i:1">
        <img src="public/images/instagram/desenformando.jpg" alt="Sabonetes amarelos sendo retirados da forma de silicone" width="360" height="640" loading="lazy">
        <figcaption>Sabonetes massageadores saindo da forma</figcaption>
      </figure>
      <figure class="atelier__photo atelier__photo--b" data-reveal style="--i:2">
        <img src="public/images/instagram/kit-presente.jpg" alt="Caixa kraft com três sabonetes âmbar para presente" width="360" height="640" loading="lazy">
        <figcaption>Kit para presentear</figcaption>
      </figure>
      <figure class="atelier__photo atelier__photo--c" data-reveal style="--i:3">
        <img src="public/images/instagram/sabonete-ervas.jpg" alt="Sabonete redondo com ervas, ao lado de frascos de óleos" width="360" height="640" loading="lazy">
      </figure>
      <div class="atelier__kit" data-reveal style="--i:2">
        <h3>Kits para presente</h3>
        <p>Monte uma caixa com os sabonetes do catálogo e combine a embalagem com a gente.</p>
        <a class="btn btn--ghost" href="${whatsappLink(`Olá, ${brand.name}! Quero montar um kit para presente.`)}" target="_blank" rel="noopener">Montar um kit</a>
      </div>
    </div>
  `;
}

return { mountAtelier };
})();

__modules['src/features/how-to-order/index.js'] = (() => {
const { brand } = __modules['src/shared/config.js'];
const steps = [
  { name: 'Escolha', image: 'rosa', tone: 'wine', text: 'Passe pelo catálogo e toque em Adicionar nos sabonetes que você gostou.' },
  { name: 'Monte', image: 'flor-de-hibisco', tone: 'moss', text: 'Abra Meu pedido, ajuste as quantidades e escolha a essência de cada sabonete.' },
  { name: 'Envie', image: 'favo', tone: 'plum', text: `Toque em Enviar pelo WhatsApp: a mensagem já sai pronta para ${brand.whatsappLabel}.` },
];

function mountHowToOrder(root) {
  root.innerHTML = `
    <div class="steps">
      <h2 id="como-pedir-titulo" class="steps__title" data-reveal>Como fazer o seu pedido</h2>
      ${steps
        .map(
          (s, i) => `
        <article class="step step--${i + 1}" data-reveal style="--i:${i}">
          <div class="step__art tone-${s.tone}"><img src="public/images/produtos/${s.image}.jpg" alt="" width="360" height="480" loading="lazy"></div>
          <h3>${s.name}</h3>
          <p>${s.text}</p>
        </article>`,
        )
        .join('')}
    </div>
  `;
}

return { mountHowToOrder };
})();

__modules['src/features/cart/index.js'] = (() => {
const { emit, on } = __modules['src/shared/lib/bus.js'];
const { money, escapeHtml } = __modules['src/shared/lib/format.js'];
const { essences } = __modules['src/shared/data/essences.js'];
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

function mountCart(root) {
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

return { mountCart };
})();

__modules['src/features/whatsapp-checkout/index.js'] = (() => {
const { on } = __modules['src/shared/lib/bus.js'];
const { brand, whatsappLink } = __modules['src/shared/config.js'];
const { money } = __modules['src/shared/lib/format.js'];
function buildMessage({ items, total, hasQuote }, customerName = '') {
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

function mountWhatsappCheckout(root) {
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

return { buildMessage, mountWhatsappCheckout };
})();

__modules['src/shared/components/icons.js'] = (() => {
const whatsappIcon = (size = 24) => `
  <svg class="icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>`;

const instagramIcon = (size = 24) => `
  <svg class="icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="18" height="18" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
  </svg>`;

return { whatsappIcon, instagramIcon };
})();

__modules['src/features/contact/index.js'] = (() => {
const { brand, whatsappLink, instagramLink } = __modules['src/shared/config.js'];
const { logoHtml } = __modules['src/shared/components/logo.js'];
const { whatsappIcon, instagramIcon } = __modules['src/shared/components/icons.js'];
const hello = `Olá, ${brand.name}! Vim pelo site e gostaria de mais informações.`;

const strip = [
  'massageador', 'girassol', 'crisantemo', 'flor-de-hibisco', 'oval', 'rosa', 'botanico', 'plumeria', 'retangular',
  'redondo', 'flor', 'cilindrico', 'favo', 'mel', 'abelha', 'anjo', 'hello-kit', 'dinossauro',
];
const ratios = ['r34', 'r11', 'r32'];

const photo = (file, i) =>
  `<img class="strip__img ${ratios[i % ratios.length]}" src="public/images/produtos/${file}.jpg" alt="" width="360" height="480" loading="lazy">`;

function mountContact(root) {
  root.className = 'contact';
  root.innerHTML = `
    <div class="strip" aria-hidden="true">
      <div class="strip__track">${strip.map(photo).join('')}${strip.map(photo).join('')}</div>
    </div>
    <div class="contact__inner">
      <div class="contact__top">
        <h2 id="contato-titulo">Vamos conversar sobre o seu pedido?</h2>
        <p>Atendimento pelo WhatsApp, com encomendas para Foz do Iguaçu. Pedidos personalizados têm o valor combinado na conversa.</p>
      </div>
      <div class="contact__bar">
        <a class="contact__cell" href="${whatsappLink(hello)}" target="_blank" rel="noopener">
          ${whatsappIcon(28)}<span>WhatsApp</span><strong>${brand.whatsappLabel}</strong>
        </a>
        <a class="contact__cell" href="${instagramLink}" target="_blank" rel="noopener">
          ${instagramIcon(28)}<span>Instagram</span><strong>@${brand.instagramUser}</strong>
        </a>
        <a class="contact__cell contact__cell--action" href="${whatsappLink(hello)}" target="_blank" rel="noopener">
          Chamar no WhatsApp
        </a>
      </div>
    </div>
  `;
}

function mountFooter(root) {
  root.className = 'foot';
  root.innerHTML = `
    <div class="foot__grid">
      <div class="foot__tile foot__tile--brand tone-wine">
        ${logoHtml('foot__logo')}
        <p>Aromas que acalmam. Autocuidado feito com carinho.</p>
      </div>
      <nav class="foot__tile foot__tile--nav tone-smoke" aria-label="Rodapé">
        <a href="#catalogo">Catálogo</a>
        <a href="#essencias">Essências</a>
        <a href="#personalize">Personalize</a>
        <a href="#spa">Spa dos pés</a>
        <a href="#como-pedir">Como pedir</a>
      </nav>
      <a class="foot__tile foot__tile--social tone-plum" href="${instagramLink}" target="_blank" rel="noopener">
        ${instagramIcon(44)}
        <span>Siga no Instagram<strong>@${brand.instagramUser.replace('_', '_<wbr>')}</strong></span>
      </a>
      <a class="foot__tile foot__tile--social foot__tile--wpp" href="${whatsappLink(hello)}" target="_blank" rel="noopener">
        ${whatsappIcon(44)}
        <span>Chame no WhatsApp<strong>${brand.whatsappLabel}</strong></span>
      </a>
      <a class="foot__tile foot__tile--cta" href="#catalogo">
        <span>Monte o seu pedido</span>
        <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="square" aria-hidden="true"><path d="M10 38 38 10M16 10h22v22"/></svg>
      </a>
      <div class="foot__tile foot__tile--legal tone-smoke">
        <p>Encomendas para Foz do Iguaçu, PR.</p>
        <small>© 2026 ${brand.name} ${brand.suffix}</small>
      </div>
    </div>
  `;
}

// Botão flutuante: leva direto para a conversa no WhatsApp, em qualquer ponto da página.
function mountWhatsappFab(root) {
  root.innerHTML = `
    <a class="wpp-fab" href="${whatsappLink(hello)}" target="_blank" rel="noopener" aria-label="Conversar no WhatsApp">
      ${whatsappIcon(30)}
    </a>
    <p class="wpp-bubble" role="status" hidden>Ficou com alguma dúvida? Chama a gente no WhatsApp.</p>
  `;
  const bubble = root.querySelector('.wpp-bubble');
  const hide = () => bubble.classList.remove('is-on');
  // Um lembrete só, depois de um tempo navegando; some sozinho.
  setTimeout(() => {
    if (document.querySelector('dialog[open]')) return;
    bubble.hidden = false;
    requestAnimationFrame(() => bubble.classList.add('is-on'));
    setTimeout(hide, 7000);
  }, 15000);
  bubble.addEventListener('click', hide);
}

return { mountContact, mountFooter, mountWhatsappFab };
})();

__modules['src/shared/lib/parallax.js'] = (() => {
// Parallax leve: [data-parallax="0.1"] desliza conforme a rolagem (só transform; desligado com movimento reduzido).
function startParallax(root = document) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = [...root.querySelectorAll('[data-parallax]')];
  if (!items.length) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    for (const el of items) {
      const rect = el.parentElement.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > vh + 200) continue;
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0, ${(progress * Number(el.dataset.parallax) * 100).toFixed(2)}px, 0)`;
    }
  };
  const request = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
}

return { startParallax };
})();

__modules['src/main.js'] = (() => {
const { observeReveals } = __modules['src/shared/lib/reveal.js'];
const { mountHero } = __modules['src/features/hero/index.js'];
const { mountCatalog } = __modules['src/features/catalog/index.js'];
const { mountEssences } = __modules['src/features/essences/index.js'];
const { mountCustomize } = __modules['src/features/customize/index.js'];
const { mountSpa } = __modules['src/features/spa/index.js'];
const { mountAtelier } = __modules['src/features/atelier/index.js'];
const { mountHowToOrder } = __modules['src/features/how-to-order/index.js'];
const { mountCart } = __modules['src/features/cart/index.js'];
const { mountWhatsappCheckout } = __modules['src/features/whatsapp-checkout/index.js'];
const { mountContact, mountFooter, mountWhatsappFab } = __modules['src/features/contact/index.js'];
const { startParallax } = __modules['src/shared/lib/parallax.js'];
const slot = (name) => document.querySelector(`[data-slice="${name}"]`);

mountHero(slot('hero'));
mountCatalog(slot('catalog'));
mountEssences(slot('essences'));
mountCustomize(slot('customize'));
mountSpa(slot('spa'));
mountAtelier(slot('atelier'));
mountHowToOrder(slot('how-to-order'));
mountContact(slot('contact'));
mountFooter(slot('footer'));
mountWhatsappFab(slot('whatsapp-fab'));
mountCart(slot('cart'));
mountWhatsappCheckout(document.querySelector('[data-slot="checkout"]'));

observeReveals();
startParallax();

return {  };
})();
})();
