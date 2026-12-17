import { brand, whatsappLink } from '../../shared/config.js';

export function mountAtelier(root) {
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
