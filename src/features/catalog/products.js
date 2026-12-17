// Catálogo da cliente (fonte: apresentação "Formatos sabonetes artesanais").
// price em reais, grams = peso aproximado.
export const products = [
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
export const toneFor = (index) => tones[index % tones.length];
