import { emit } from '../../shared/lib/bus.js';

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

export function mountCustomize(root) {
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
