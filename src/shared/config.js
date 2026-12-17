export const brand = {
  name: 'Essência Serena',
  suffix: 'Ateliê',
  tagline: 'Um toque de serenidade para o seu dia',
  whatsappNumber: '5545988135368',
  whatsappLabel: '(45) 98813-5368',
  instagramUser: 'essenciaserena_atelier',
};

export const whatsappLink = (text = '') =>
  `https://wa.me/${brand.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const instagramLink = `https://instagram.com/${brand.instagramUser}`;
