// Fragrâncias disponíveis (lista da cliente). Usada pelo slice essences (vitrine) e pelo cart (escolha por item).
// Os grupos são só uma organização visual; a lista original não era agrupada.
export const essenceGroups = [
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

export const essences = essenceGroups.flatMap((group) => group.items).sort((a, b) => a.localeCompare(b, 'pt-BR'));
