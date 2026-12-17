import { brand, whatsappLink } from '../../shared/config.js';

// Novidade divulgada no Instagram da marca ("Spa dos pés relaxante").
const rituals = [
  { name: 'Escalda-pés', text: 'Água morna com ervas e flores secas do ateliê.' },
  { name: 'Esfoliação', text: 'Remove a pele áspera e deixa os pés macios.' },
  { name: 'Hidratação', text: 'Cuidado final para a pele não ressecar.' },
  { name: 'Massagem relaxante', text: 'Para soltar o cansaço do dia.' },
];

export function mountSpa(root) {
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
