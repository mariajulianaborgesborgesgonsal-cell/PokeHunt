
import React, { useState, useRef } from 'react';

import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { salvarPokemon } from '../services/storage';
import { obterCorTipo } from '../models/pokemon';

export default function Apelido({ route, navigation }) {
  const { pokemon } = route.params;

  const [apelido, setApelido] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [salvo, setSalvo] = useState(false);
  const [mensagem, setMensagem] = useState('');

  const bloqueio = useRef(false);

  const cor = obterCorTipo(pokemon.tipos[0]);

  async function confirmar() {
    if (bloqueio.current || salvo) return;

    bloqueio.current = true;
    setSalvando(true);
    setMensagem('');

    try {
      const resultado = await salvarPokemon(
        pokemon,
        apelido
      );

      if (resultado) {
        setSalvo(true);
        setMensagem(
          'Pokémon salvo com sucesso na sua coleção!'
        );
      } else {
        setMensagem(
          'Este Pokémon já está na sua coleção.'
        );
      }
    } catch (error) {
      setMensagem(
        'Não foi possível salvar. Tente novamente.'
      );
    } finally {
      setSalvando(false);
      bloqueio.current = false;
    }
  }

  function voltar() {
    navigation.popToTop();
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.selo}>
        <Ionicons
          name="checkmark-circle"
          size={65}
          color="#BE185D"
        />
      </View>

      <Text style={styles.categoria}>
        NOVA CONQUISTA
      </Text>

      <Text style={styles.titulo}>
        Captura realizada!
      </Text>

      <Text style={styles.subtitulo}>
        Um novo companheiro para sua aventura.
      </Text>

      <View
        style={[
          styles.painel,
          { borderColor: cor + '50' }
        ]}
      >
        <View
          style={[
            styles.circulo,
            { backgroundColor: cor + '25' }
          ]}
        >
          <Image
            source={{ uri: pokemon.imagem }}
            style={styles.imagem}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.numero}>
          #{String(pokemon.id).padStart(3, '0')}
        </Text>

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
                style={{
                  color: obterCorTipo(tipo),
                  fontWeight: 'bold'
                }}
              >
                {tipo}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.formulario}>
        <View style={styles.cabecalho}>
          <Ionicons
            name="create-outline"
            size={24}
            color="#BE185D"
          />

          <Text style={styles.tituloFormulario}>
            Personalize seu Pokémon
          </Text>
        </View>

        <Text style={styles.label}>
          Apelido
        </Text>

        <TextInput
          style={styles.input}
          placeholder={pokemon.nome}
          placeholderTextColor="#9D174D"
          value={apelido}
          onChangeText={setApelido}
          maxLength={30}
          editable={!salvando && !salvo}
          autoCorrect={false}
        />

        <Text style={styles.contador}>
          {apelido.length}/30
        </Text>

        <Text style={styles.ajuda}>
          Se deixar o campo vazio, será utilizado
          o nome original do Pokémon.
        </Text>
      </View>

      {!!mensagem && (
        <View
          style={[
            styles.feedback,
            {
              borderColor: salvo
                ? '#BE185D'
                : '#BE123C'
            }
          ]}
        >
          <Ionicons
            name={
              salvo
                ? 'checkmark-circle'
                : 'information-circle'
            }
            size={24}
            color={salvo ? '#BE185D' : '#BE123C'}
          />

          <Text
            style={[
              styles.textoFeedback,
              {
                color: salvo
                  ? '#BE185D'
                  : '#BE123C'
              }
            ]}
          >
            {mensagem}
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.botao,
          salvando && { opacity: 0.6 },
          salvo && { backgroundColor: '#BE185D' }
        ]}
        onPress={salvo ? voltar : confirmar}
        disabled={salvando}
        activeOpacity={0.8}
      >
        {salvando ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Ionicons
            name={
              salvo
                ? 'compass-outline'
                : 'save-outline'
            }
            size={23}
            color="#FFFFFF"
          />
        )}

        <Text style={styles.textoBotao}>
          {salvando
            ? 'Salvando...'
            : salvo
            ? 'Continuar explorando'
            : 'Salvar na coleção'}
        </Text>
      </TouchableOpacity>

      {!salvo && (
        <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={voltar}
          disabled={salvando}
        >
          <Text style={styles.textoSecundario}>
            Voltar sem salvar
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F6'
  },

  conteudo: {
    padding: 20,
    paddingBottom: 40
  },

  selo: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: '#BE185D15',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18
  },

  categoria: {
    color: '#BE185D',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center'
  },

  titulo: {
    color: '#831843',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10
  },

  subtitulo: {
    color: '#9D174D',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 25
  },

  painel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    borderWidth: 1,
    padding: 20,
    alignItems: 'center',
    marginBottom: 22
  },

  circulo: {
    width: 180,
    height: 180,
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center'
  },

  imagem: {
    width: 180,
    height: 180
  },

  numero: {
    color: '#9D174D',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 15
  },

  nome: {
    color: '#831843',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 5
  },

  tipos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12
  },

  tipo: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20
  },

  formulario: {
    backgroundColor: '#FCE7F3',
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: '#DB277750'
  },

  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20
  },

  tituloFormulario: {
    flex: 1,
    color: '#831843',
    fontSize: 17,
    fontWeight: 'bold'
  },

  label: {
    color: '#9D174D',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10
  },

  input: {
    backgroundColor: '#FFF0F6',
    borderWidth: 1,
    borderColor: '#DB2777',
    borderRadius: 14,
    padding: 16,
    color: '#831843',
    fontSize: 17
  },

  contador: {
    color: '#9D174D',
    fontSize: 11,
    textAlign: 'right',
    marginTop: 8
  },

  ajuda: {
    color: '#9D174D',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10
  },

  feedback: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 15,
    padding: 15,
    marginTop: 20
  },

  textoFeedback: {
    flex: 1,
    fontSize: 13,
    fontWeight: 'bold'
  },

  botao: {
    backgroundColor: '#DB2777',
    padding: 18,
    borderRadius: 16,
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold'
  },

  botaoSecundario: {
    padding: 16,
    marginTop: 8
  },

  textoSecundario: {
    color: '#9D174D',
    textAlign: 'center',
    fontSize: 14
  }
});