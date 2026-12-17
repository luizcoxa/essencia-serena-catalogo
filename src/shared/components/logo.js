import { brand } from '../config.js';

// Logo recriado em texto (o arquivo original da marca é só a foto de perfil, 150 px).
export const logoHtml = (className = '') => `
  <a class="logo ${className}" href="#inicio" aria-label="${brand.name} ${brand.suffix}, voltar ao início">
    <span class="logo__script" aria-hidden="true">Essência</span>
    <span class="logo__name" aria-hidden="true">SERENA</span>
    <span class="logo__sub" aria-hidden="true">ATELIER</span>
  </a>`;
