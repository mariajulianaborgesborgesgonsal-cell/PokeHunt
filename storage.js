

import AsyncStorage from
  '@react-native-async-storage/async-storage';

const CHAVE = '@caca_pokemon_colecao';

export async function carregarPokemons() {
  const dados = await AsyncStorage.getItem(CHAVE);

  return dados ? JSON.parse(dados) : [];
}

export async function salvarPokemon(pokemon, apelido) {
  const lista = await carregarPokemons();

  const existe = lista.some(
    item => item.id === pokemon.id
  );

  if (existe) {
    return false;
  }

  const novoPokemon = {
    ...pokemon,
    apelido: apelido.trim() || pokemon.nome,

    
    dataCaptura:
      pokemon.dataCaptura || new Date().toISOString()
  };

  lista.push(novoPokemon);

  await AsyncStorage.setItem(
    CHAVE,
    JSON.stringify(lista)
  );

  return true;
}


export async function libertarPokemon(id) {
  const lista = await carregarPokemons();

  const novaLista = lista.filter(
    pokemon => pokemon.id !== id
  );

  await AsyncStorage.setItem(
    CHAVE,
    JSON.stringify(novaLista)
  );
}


export async function verificarCaptura(id) {
  const lista = await carregarPokemons();

  return lista.some(
    pokemon => pokemon.id === id
  );
}
