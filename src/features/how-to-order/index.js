import { brand } from '../../shared/config.js';

const steps = [
  { name: 'Escolha', image: 'rosa', tone: 'wine', text: 'Passe pelo catálogo e toque em Adicionar nos sabonetes que você gostou.' },
  { name: 'Monte', image: 'flor-de-hibisco', tone: 'moss', text: 'Abra Meu pedido, ajuste as quantidades e escolha a essência de cada sabonete.' },
  { name: 'Envie', image: 'favo', tone: 'plum', text: `Toque em Enviar pelo WhatsApp: a mensagem já sai pronta para ${brand.whatsappLabel}.` },
];

export function mountHowToOrder(root) {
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
