import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { obterCorTipo } from '../models/pokemon';

export default function PokemonCard({
  pokemon,
  onPress
}) {
  const cor = obterCorTipo(pokemon.tipos[0]);

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { borderColor: cor + '40' }
      ]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={styles.cabecalho}>
        <Text style={styles.numero}>
          #{String(pokemon.id).padStart(3, '0')}
        </Text>

        <Ionicons
          name="scan-outline"
          size={19}
          color={cor}
        />
      </View>

      <View
        style={[
          styles.circulo,
          { backgroundColor: cor + '20' }
        ]}
      >
        <Image
          source={{ uri: pokemon.imagem }}
          style={styles.imagem}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.nome}>
        {pokemon.nome}
      </Text>

      <View style={styles.tipos}>
        {pokemon.tipos.map(tipo => (
          <View
            key={tipo}
            style={[
              styles.tipo,
              {
                backgroundColor:
                  obterCorTipo(tipo) + '20'
              }
            ]}
          >
            <Text
              style={[
                styles.textoTipo,
                { color: obterCorTipo(tipo) }
              ]}
            >
              {tipo}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.rodape}>
        <Text style={styles.link}>
          Encontrar
        </Text>

        <Ionicons
          name="arrow-forward-circle"
          size={23}
          color="#BE185D"
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center'
  },

  cabecalho: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  numero: {
    color: '#9D174D',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1
  },

  circulo: {
    width: 110,
    height: 110,
    borderRadius: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12
  },

  imagem: {
    width: 108,
    height: 108
  },

  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#831843',
    textAlign: 'center'
  },

  tipos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 5,
    marginVertical: 10
  },

  tipo: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20
  },

  textoTipo: {
    fontSize: 10,
    fontWeight: 'bold'
  },

  rodape: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F9A8D4',
    paddingTop: 10,
    marginTop: 'auto'
  },

  link: {
    color: '#BE185D',
    fontSize: 12,
    fontWeight: 'bold'
  }
});
