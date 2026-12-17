import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import PokemonCard from '../components/PokemonCard';

import { sortearPokemons } from '../services/api';

export default function Avistamentos({ navigation }) {

  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  async function carregarPokemons() {

    setCarregando(true);
    setErro('');

    try {

      const resultado = await sortearPokemons();

      setPokemons(resultado);

    } catch (error) {

      setErro(
        'Não foi possível carregar os Pokémon. Verifique sua conexão.'
      );

    } finally {

      setCarregando(false);

    }
  }

  useEffect(() => {
    carregarPokemons();
  }, []);

  function renderCabecalho() {

    return (

      <View>

        <View style={styles.header}>

          <View style={styles.logo}>

            <Ionicons
              name="radio-button-on"
              size={32}
              color="#FFFFFF"
            />

          </View>

          <View style={styles.headerInfo}>

            <Text style={styles.titulo}>
              PokéHunt
            </Text>

            <Text style={styles.subtitulo}>
              Sua aventura começa aqui
            </Text>

          </View>

          <Ionicons
            name="sparkles"
            size={26}
            color="#BE185D"
          />

        </View>

        <View style={styles.banner}>

          <Text style={styles.tag}>
            CAÇA POKÉMON
          </Text>

          <Text style={styles.bannerTitulo}>
            Prepare-se para a aventura!
          </Text>

          <Text style={styles.bannerTexto}>
            Encontre Pokémon selvagens,
            capture e complete sua coleção.
          </Text>

          <TouchableOpacity

            style={[
              styles.botaoSortear,
              carregando && { opacity: 0.6 }
            ]}

            onPress={carregarPokemons}

            disabled={carregando}
          >

            <Ionicons
              name="shuffle"
              size={23}
              color="#FFFFFF"
            />

            <Text style={styles.botaoTexto}>
              Sortear novos Pokémon
            </Text>

          </TouchableOpacity>

        </View>

        <View style={styles.secao}>

          <View>

            <Text style={styles.secaoTitulo}>
              Avistamentos
            </Text>

            <Text style={styles.secaoSubtitulo}>
              Pokémon selvagens encontrados
            </Text>

          </View>

          <View style={styles.contador}>

            <Text style={styles.contadorTexto}>
              {carregando || erro
                ? '—'
                : pokemons.length}
            </Text>

          </View>

        </View>

      </View>
    );
  }

  function renderVazio() {

    if (carregando) {

      return (

        <View style={styles.mensagem}>

          <ActivityIndicator
            size="large"
            color="#BE185D"
          />

          <Text style={styles.mensagemTitulo}>
            Procurando Pokémon...
          </Text>

          <Text style={styles.mensagemTexto}>
            Aguarde enquanto exploramos a região.
          </Text>

        </View>

      );
    }

    if (erro) {

      return (

        <View style={styles.mensagem}>

          <Ionicons
            name="cloud-offline-outline"
            size={50}
            color="#BE123C"
          />

          <Text style={styles.mensagemTitulo}>
            Ops! Algo deu errado.
          </Text>

          <Text style={styles.mensagemTexto}>
            {erro}
          </Text>

          <TouchableOpacity
            style={styles.botaoSortear}
            onPress={carregarPokemons}
          >

            <Ionicons
              name="refresh"
              size={22}
              color="#FFFFFF"
            />

            <Text style={styles.botaoTexto}>
              Tentar novamente
            </Text>

          </TouchableOpacity>

        </View>

      );
    }

    return (

      <View style={styles.mensagem}>

        <Text style={styles.mensagemTexto}>
          Nenhum Pokémon encontrado.
        </Text>

      </View>

    );
  }

  return (

    <View style={styles.container}>

      <FlatList

        data={
          carregando || erro
            ? []
            : pokemons
        }

        keyExtractor={item => String(item.id)}

        numColumns={2}

        showsVerticalScrollIndicator={false}

        contentContainerStyle={styles.lista}

        ListHeaderComponent={renderCabecalho()}

        ListEmptyComponent={renderVazio()}

        renderItem={({ item }) => (

          <PokemonCard

            pokemon={item}

            onPress={() =>
              navigation.navigate('Detalhes', {
                pokemon: item
              })
            }

          />

        )}

      />

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF0F6'
  },

  lista: {
    paddingHorizontal: 12,
    paddingBottom: 30
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 6,
    gap: 12
  },

  logo: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: '#DB2777',
    alignItems: 'center',
    justifyContent: 'center'
  },

  headerInfo: {
    flex: 1
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#831843'
  },

  subtitulo: {
    fontSize: 12,
    color: '#9D174D',
    marginTop: 4
  },

  banner: {
    backgroundColor: '#FBCFE8',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#F9A8D4',
    padding: 22,
    marginHorizontal: 6,
    marginBottom: 24
  },

  tag: {
    color: '#BE185D',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 12
  },

  bannerTitulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#831843',
    marginBottom: 10
  },

  bannerTexto: {
    fontSize: 14,
    lineHeight: 22,
    color: '#9D174D'
  },

  botaoSortear: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DB2777',
    borderRadius: 14,
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginTop: 20,
    gap: 8
  },

  botaoTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14
  },

  secao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 6,
    marginBottom: 15
  },

  secaoTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#831843'
  },

  secaoSubtitulo: {
    fontSize: 12,
    color: '#9D174D',
    marginTop: 5
  },

  contador: {
    minWidth: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#BE185D',
    alignItems: 'center',
    justifyContent: 'center'
  },

  contadorTexto: {
    color: '#BE185D',
    fontSize: 19,
    fontWeight: 'bold'
  },

  mensagem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 25,
    margin: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F9A8D4'
  },

  mensagemTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#831843',
    marginTop: 15,
    textAlign: 'center'
  },

  mensagemTexto: {
    color: '#9D174D',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 10
  }

});


