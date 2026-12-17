
import { criarPokemon } from '../models/pokemon';

const API_URL = 'https://pokeapi.co/api/v2/pokemon';

export async function buscarPokemon(id) {
  const resposta = await fetch(`${API_URL}/${id}`);

  if (!resposta.ok) {
    throw new Error('Erro ao carregar o Pokémon.');
  }

  const dados = await resposta.json();

  return criarPokemon(dados);
}

export async function sortearPokemons() {
  const ids = new Set();

  while (ids.size < 20) {
    const id = Math.floor(Math.random() * 151) + 1;
    ids.add(id);
  }

  const pokemons = await Promise.all(
    Array.from(ids).map(id => buscarPokemon(id))
  );

  return pokemons;
}
