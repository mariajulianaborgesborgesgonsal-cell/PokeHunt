
import React, {
  useState,
  useCallback,
  useRef
} from 'react';

import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

import {
  carregarPokemons,
  libertarPokemon
} from '../services/storage';

import { obterCorTipo } from '../models/pokemon';

export default function MeusPokemon({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [selecionado, setSelecionado] = useState(null);
  const [removendo, setRemovendo] = useState(false);

  const bloqueio = useRef(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro('');

    try {
      const dados = await carregarPokemons();
      setPokemons(dados);
    } catch (error) {
      setErro('Não foi possível carregar sua coleção.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  async function confirmarLibertacao() {
    if (!selecionado || bloqueio.current) return;

    bloqueio.current = true;
    setRemovendo(true);

    try {
      await libertarPokemon(selecionado.id);

      setPokemons(lista =>
        lista.filter(
          item => item.id !== selecionado.id
        )
      );

      setSelecionado(null);
      setErro('');
    } catch (error) {
      setSelecionado(null);
      setErro(
        'Não foi possível libertar o Pokémon. Tente novamente.'
      );
    } finally {
      setRemovendo(false);
      bloqueio.current = false;
    }
  }

  function formatarData(data) {
    if (!data) return 'Data indisponível';

    return new Date(data).toLocaleString('pt-BR');
  }

  function renderizarPokemon({ item }) {
    const cor = obterCorTipo(item.tipos[0]);

    return (
      <View
        style={[
          styles.card,
          { borderColor: cor + '40' }
        ]}
      >
        <View style={styles.linhaPokemon}>
          <View
            style={[
              styles.circulo,
              { backgroundColor: cor + '20' }
            ]}
          >
            <Image
              source={{ uri: item.imagem }}
              style={styles.imagem}
              resizeMode="contain"
            />
          </View>

          <View style={styles.informacoes}>
            <Text style={styles.numero}>
              #{String(item.id).padStart(3, '0')}
            </Text>

            <Text style={styles.apelido}>
              {item.apelido || item.nome}
            </Text>

            <Text style={styles.nomeOriginal}>
              Original: {item.nome}
            </Text>

            <View style={styles.tipos}>
              {item.tipos.map(tipo => (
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
          </View>
        </View>

        <View style={styles.data}>
          <Ionicons
            name="calendar-outline"
            size={15}
            color="#9D174D"
          />

          <Text style={styles.textoData}>
            {formatarData(item.dataCaptura)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.botaoLibertar}
          onPress={() => setSelecionado(item)}
        >
          <Ionicons
            name="log-out-outline"
            size={19}
            color="#BE123C"
          />

          <Text style={styles.textoLibertar}>
            Libertar Pokémon
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <View style={styles.cabecalho}>
        <View style={styles.logo}>
          <Ionicons
            name="layers-outline"
            size={26}
            color="#BE185D"
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.titulo}>
            Minha coleção
          </Text>

          <Text style={styles.subtitulo}>
            Seus companheiros de aventura
          </Text>
        </View>
      </View>

      <View style={styles.banner}>
        <View style={styles.decoracao} />

        <View style={styles.linhaBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.categoria}>
              TOTAL DE CAPTURAS
            </Text>

            <Text style={styles.total}>
              {String(pokemons.length).padStart(2, '0')}
            </Text>

            <Text style={styles.mensagemBanner}>
              Sua jornada está crescendo!
            </Text>
          </View>

          <Ionicons
            name="trophy-outline"
            size={65}
            color="#9D174D"
          />
        </View>
      </View>

      <View style={styles.cabecalhoLista}>
        <Text style={styles.tituloLista}>
          Meus Pokémon
        </Text>

        <TouchableOpacity
          style={styles.atualizar}
          onPress={carregar}
          disabled={carregando}
        >
          <Ionicons
            name="refresh-outline"
            size={22}
            color="#BE185D"
          />
        </TouchableOpacity>
      </View>

      {carregando ? (
        <View style={styles.centralizado}>
          <ActivityIndicator
            size="large"
            color="#BE185D"
          />

          <Text style={styles.mensagem}>
            Carregando sua coleção...
          </Text>
        </View>
      ) : erro ? (
        <View style={styles.centralizado}>
          <Ionicons
            name="alert-circle-outline"
            size={65}
            color="#BE123C"
          />

          <Text style={styles.mensagem}>
            {erro}
          </Text>

          <TouchableOpacity
            style={styles.botaoPrincipal}
            onPress={carregar}
          >
            <Text style={styles.textoBotao}>
              Tentar novamente
            </Text>
          </TouchableOpacity>
        </View>
      ) : pokemons.length === 0 ? (
        <View style={styles.centralizado}>
          <View style={styles.iconeVazio}>
            <Ionicons
              name="file-tray-outline"
              size={65}
              color="#BE185D"
            />
          </View>

          <Text style={styles.tituloVazio}>
            Sua coleção está vazia
          </Text>

          <Text style={styles.mensagem}>
            Explore o mundo e capture seu
            primeiro Pokémon!
          </Text>

          <TouchableOpacity
            style={styles.botaoPrincipal}
            onPress={() =>
              navigation.navigate('Avistamentos')
            }
          >
            <Ionicons
              name="compass-outline"
              size={22}
              color="#FFFFFF"
            />

            <Text style={styles.textoBotao}>
              Explorar Pokémon
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={item => String(item.id)}
          renderItem={renderizarPokemon}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.lista}
        />
      )}

      <Modal
        visible={!!selecionado}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!removendo) setSelecionado(null);
        }}
      >
        <View style={styles.fundoModal}>
          <View style={styles.modal}>

            <View style={styles.iconeModal}>
              <Ionicons
                name="heart-dislike-outline"
                size={40}
                color="#BE123C"
              />
            </View>

            <Text style={styles.tituloModal}>
              Libertar Pokémon?
            </Text>

            <Text style={styles.mensagemModal}>
              Tem certeza de que deseja libertar
              {' '}
              {selecionado?.apelido ||
                selecionado?.nome}?
              {'\n\n'}
              Ele será removido da sua coleção.
            </Text>

            <TouchableOpacity
              style={styles.confirmar}
              onPress={confirmarLibertacao}
              disabled={removendo}
            >
              {removendo ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.textoBotao}>
                  Sim, libertar
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelar}
              onPress={() => setSelecionado(null)}
              disabled={removendo}
            >
              <Text style={styles.textoCancelar}>
                Manter Pokémon
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F6',
    paddingHorizontal: 18,
    paddingTop: 15
  },

  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 22
  },

  logo: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#BE185D20',
    justifyContent: 'center',
    alignItems: 'center'
  },

  titulo: {
    color: '#831843',
    fontSize: 25,
    fontWeight: 'bold'
  },

  subtitulo: {
    color: '#9D174D',
    fontSize: 12,
    marginTop: 4
  },

  banner: {
    backgroundColor: '#FCE7F3',
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: '#DB277750',
    overflow: 'hidden',
    marginBottom: 24
  },

  decoracao: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#DB277720',
    right: -40,
    top: -50
  },

  linhaBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },

  categoria: {
    color: '#9D174D',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5
  },

  total: {
    color: '#831843',
    fontSize: 48,
    fontWeight: 'bold',
    marginVertical: 5
  },

  mensagemBanner: {
    color: '#BE185D',
    fontSize: 12
  },

  cabecalhoLista: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15
  },

  tituloLista: {
    color: '#831843',
    fontSize: 22,
    fontWeight: 'bold'
  },

  atualizar: {
    backgroundColor: '#BE185D15',
    padding: 10,
    borderRadius: 12
  },

  lista: {
    paddingBottom: 25
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14
  },

  linhaPokemon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15
  },

  circulo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center'
  },

  imagem: {
    width: 98,
    height: 98
  },

  informacoes: {
    flex: 1
  },

  numero: {
    color: '#9D174D',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1
  },

  apelido: {
    color: '#831843',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 4
  },

  nomeOriginal: {
    color: '#9D174D',
    fontSize: 12,
    marginTop: 4
  },

  tipos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginTop: 10
  },

  tipo: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 15
  },

  textoTipo: {
    fontSize: 10,
    fontWeight: 'bold'
  },

  data: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F9A8D4'
  },

  textoData: {
    color: '#9D174D',
    fontSize: 11
  },

  botaoLibertar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#BE123C40',
    backgroundColor: '#BE123C10',
    borderRadius: 12,
    padding: 12,
    marginTop: 14
  },

  textoLibertar: {
    color: '#BE123C',
    fontSize: 12,
    fontWeight: 'bold'
  },

  centralizado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },

  iconeVazio: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#DB277720',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20
  },

  tituloVazio: {
    color: '#831843',
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  mensagem: {
    color: '#9D174D',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 22,
    marginVertical: 15
  },

  botaoPrincipal: {
    backgroundColor: '#DB2777',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold'
  },

  fundoModal: {
    flex: 1,
    backgroundColor: '#000000B0',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25
  },

  modal: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    padding: 25,
    borderWidth: 1,
    borderColor: '#F9A8D4'
  },

  iconeModal: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: '#BE123C20',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20
  },

  tituloModal: {
    color: '#831843',
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  mensagemModal: {
    color: '#9D174D',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginVertical: 20
  },

  confirmar: {
    backgroundColor: '#BE123C',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center'
  },

  cancelar: {
    borderWidth: 1,
    borderColor: '#F9A8D4',
    borderRadius: 14,
    padding: 16,
    marginTop: 12,
    alignItems: 'center'
  },

  textoCancelar: {
    color: '#9D174D',
    fontWeight: 'bold'
  }
});