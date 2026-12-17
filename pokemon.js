
export function formatarNome(nome) {
  if (!nome) return '';
  return nome.charAt(0).toUpperCase() + nome.slice(1);
}

const tipos = {
  normal: 'Normal',
  fire: 'Fogo',
  water: 'Água',
  electric: 'Elétrico',
  grass: 'Planta',
  ice: 'Gelo',
  fighting: 'Lutador',
  poison: 'Venenoso',
  ground: 'Terrestre',
  flying: 'Voador',
  psychic: 'Psíquico',
  bug: 'Inseto',
  rock: 'Pedra',
  ghost: 'Fantasma',
  dragon: 'Dragão',
  dark: 'Sombrio',
  steel: 'Aço',
  fairy: 'Fada'
};

export const coresTipos = {
  Normal: '#94A3B8',
  Fogo: '#FB923C',
  Água: '#38BDF8',
  Elétrico: '#FACC15',
  Planta: '#4ADE80',
  Gelo: '#67E8F9',
  Lutador: '#F87171',
  Venenoso: '#C084FC',
  Terrestre: '#D4A373',
  Voador: '#A5B4FC',
  Psíquico: '#F472B6',
  Inseto: '#A3E635',
  Pedra: '#B8A58A',
  Fantasma: '#A78BFA',
  Dragão: '#818CF8',
  Sombrio: '#94A3B8',
  Aço: '#CBD5E1',
  Fada: '#F9A8D4'
};

export function traduzirTipo(tipo) {
  return tipos[tipo] || tipo;
}

export function obterCorTipo(tipo) {
  return coresTipos[tipo] || '#8B5CF6';
}

export function criarPokemon(dados) {
  return {
    id: dados.id,

    nome: formatarNome(dados.name),

    imagem:
      dados.sprites.other?.['official-artwork']?.front_default ||
      dados.sprites.front_default,

    tipos: dados.types.map(
      item => traduzirTipo(item.type.name)
    ),

    altura: dados.height / 10,

    peso: dados.weight / 10
  };
}
