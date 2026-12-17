import { essenceGroups, essences } from '../../shared/data/essences.js';

const tones = ['plum', 'moss', 'wine'];

export function mountEssences(root) {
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
