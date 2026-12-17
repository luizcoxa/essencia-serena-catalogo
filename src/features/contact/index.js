import { brand, whatsappLink, instagramLink } from '../../shared/config.js';
import { logoHtml } from '../../shared/components/logo.js';
import { whatsappIcon, instagramIcon } from '../../shared/components/icons.js';

const hello = `Olá, ${brand.name}! Vim pelo site e gostaria de mais informações.`;

const strip = [
  'massageador', 'girassol', 'crisantemo', 'flor-de-hibisco', 'oval', 'rosa', 'botanico', 'plumeria', 'retangular',
  'redondo', 'flor', 'cilindrico', 'favo', 'mel', 'abelha', 'anjo', 'hello-kit', 'dinossauro',
];
const ratios = ['r34', 'r11', 'r32'];

const photo = (file, i) =>
  `<img class="strip__img ${ratios[i % ratios.length]}" src="public/images/produtos/${file}.jpg" alt="" width="360" height="480" loading="lazy">`;

export function mountContact(root) {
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

export function mountFooter(root) {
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
export function mountWhatsappFab(root) {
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
