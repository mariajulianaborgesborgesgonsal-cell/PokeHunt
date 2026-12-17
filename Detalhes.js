import React, {
  useState,
  useRef,
  useCallback
} from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { Accelerometer } from 'expo-sensors';
import { useFocusEffect } from '@react-navigation/native';

import { obterCorTipo } from '../models/pokemon';
import { verificarCaptura } from '../services/storage';

const LIMIAR = 1.8;

export default function Detalhes({ route, navigation }) {
  const { pokemon } = route.params;

  const [estado, setEstado] = useState('pronto');
  const [movimento, setMovimento] = useState(0);
  const [capturado, setCapturado] = useState(false);
  const [mensagem, setMensagem] = useState('');

  const dataCaptura = useRef(null);
  const assinatura = useRef(null);
  const tentativa = useRef(0);
  const ativo = useRef(false);
  const escala = useRef(new Animated.Value(1)).current;

  const cor = obterCorTipo(pokemon.tipos[0]);

  const pararSensor = useCallback(() => {
    tentativa.current += 1;
    ativo.current = false;

    if (assinatura.current) {
      assinatura.current.remove();
      assinatura.current = null;
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      let montado = true;

      dataCaptura.current = null;
      setEstado('verificando');
      setMovimento(0);
      setMensagem('');

      verificarCaptura(pokemon.id)
        .then(existe => {
          if (montado) {
            setCapturado(existe);
            setEstado('pronto');
          }
        })
        .catch(() => {
          if (montado) {
            setEstado('erro');
            setMensagem('Erro ao consultar a coleção.');
          }
        });

      return () => {
        montado = false;
        pararSensor();
        escala.stopAnimation();
      };
    }, [pokemon.id, pararSensor, escala])
  );

  async function iniciarCaptura() {
    pararSensor();

    const numeroTentativa = tentativa.current;
    dataCaptura.current = null;

    setEstado('preparando');
    setMovimento(0);
    setMensagem('');

    try {
      const disponivel =
        await Accelerometer.isAvailableAsync();

      if (numeroTentativa !== tentativa.current) {
        return;
      }

      if (!disponivel) {
        setEstado('erro');
        setMensagem(
          'Acelerômetro indisponível. Utilize um celular compatível.'
        );
        return;
      }

      Accelerometer.setUpdateInterval(100);

      ativo.current = true;
      setEstado('aguardando');

      assinatura.current = Accelerometer.addListener(
        ({ x, y, z }) => {
          if (!ativo.current) return;

          const intensidade = Math.sqrt(
            x * x + y * y + z * z
          );

          setMovimento(intensidade);

          if (intensidade >= LIMIAR) {
            pararSensor();

            const sucesso = Math.random() < 0.7;

            Animated.sequence([
              Animated.timing(escala, {
                toValue: 1.25,
                duration: 180,
                useNativeDriver: true
              }),
              Animated.timing(escala, {
                toValue: 1,
                duration: 180,
                useNativeDriver: true
              })
            ]).start();

            if (sucesso) {
              dataCaptura.current = new Date().toISOString();
              setEstado('sucesso');
              setMensagem('Pokémon capturado!');
            } else {
              setEstado('fuga');
              setMensagem(
                'O Pokémon escapou! Tente novamente.'
              );
            }
          }
        }
      );
    } catch (error) {
      if (numeroTentativa !== tentativa.current) {
        return;
      }

      pararSensor();
      setEstado('erro');
      setMensagem('Não foi possível acessar o sensor.');
    }
  }

  function cancelarCaptura() {
    pararSensor();
    setEstado('pronto');
    setMovimento(0);
    setMensagem('');
  }

  const porcentagem = Math.min(
    (movimento / LIMIAR) * 100,
    100
  );

  const aguardando =
    estado === 'aguardando' ||
    estado === 'preparando';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.identificacao}>
        <Text style={styles.categoria}>
          POKÉDEX • ENCONTRO
        </Text>

        <Text style={styles.numero}>
          #{String(pokemon.id).padStart(3, '0')}
        </Text>
      </View>

      <View
        style={[
          styles.painelImagem,
          { borderColor: cor + '50' }
        ]}
      >
        <View
          style={[
            styles.circulo,
            { backgroundColor: cor + '25' }
          ]}
        />

        <Animated.Image
          source={{ uri: pokemon.imagem }}
          resizeMode="contain"
          style={[
            styles.imagem,
            { transform: [{ scale: escala }] }
          ]}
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

      <View style={styles.estatisticas}>
        <View style={styles.card}>
          <Ionicons
            name="resize-outline"
            size={25}
            color="#BE185D"
          />

          <Text style={styles.valor}>
            {pokemon.altura} m
          </Text>

          <Text style={styles.legenda}>
            Altura
          </Text>
        </View>

        <View style={styles.card}>
          <Ionicons
            name="scale-outline"
            size={25}
            color="#BE185D"
          />

          <Text style={styles.valor}>
            {pokemon.peso} kg
          </Text>

          <Text style={styles.legenda}>
            Peso
          </Text>
        </View>
      </View>

      <View style={styles.painelCaptura}>
        <Text style={styles.tituloCaptura}>
          Central de captura
        </Text>

        <Animated.View
          style={[
            styles.pokebola,
            { transform: [{ scale: escala }] }
          ]}
        >
          <View style={styles.metadeVermelha} />
          <View style={styles.metadeBranca} />
          <View style={styles.faixa} />
          <View style={styles.botaoPokebola} />
        </Animated.View>

        {capturado ? (
          <Text style={styles.sucesso}>
            Este Pokémon já está na sua coleção!
          </Text>
        ) : estado === 'verificando' ? (
          <Text style={styles.instrucao}>
            Verificando coleção...
          </Text>
        ) : (
          <>
            <Text style={styles.instrucao}>
              {aguardando
                ? 'Segure firme e movimente suavemente o celular.'
                : 'Inicie a captura e simule o arremesso da Pokébola.'}
            </Text>

            <View style={styles.sensor}>
              <Ionicons
                name="phone-portrait-outline"
                size={22}
                color="#BE185D"
              />

              <Text style={styles.sensorTexto}>
                Intensidade do movimento
              </Text>
            </View>

            <View style={styles.barra}>
              <View
                style={[
                  styles.progresso,
                  { width: `${porcentagem}%` }
                ]}
              />
            </View>

            <Text style={styles.medicao}>
              {movimento.toFixed(2)} g / {LIMIAR} g
            </Text>

            {!!mensagem && (
              <Text
                style={[
                  styles.resultado,
                  {
                    color:
                      estado === 'sucesso'
                        ? '#BE185D'
                        : '#BE123C'
                  }
                ]}
              >
                {mensagem}
              </Text>
            )}

            {estado === 'sucesso' ? (
              <TouchableOpacity
                style={styles.botao}
                onPress={() =>
                  navigation.replace('Apelido', {
                    pokemon: { ...pokemon, dataCaptura: dataCaptura.current }
                  })
                }
              >
                <Ionicons
                  name="checkmark-circle"
                  size={23}
                  color="#FFFFFF"
                />

                <Text style={styles.textoBotao}>
                  Registrar Pokémon
                </Text>
              </TouchableOpacity>
            ) : aguardando ? (
              <TouchableOpacity
                style={styles.botaoCancelar}
                onPress={cancelarCaptura}
              >
                <Text style={styles.textoCancelar}>
                  Cancelar tentativa
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.botao}
                onPress={iniciarCaptura}
              >
                <Ionicons
                  name="flash-outline"
                  size={23}
                  color="#FFFFFF"
                />

                <Text style={styles.textoBotao}>
                  {estado === 'fuga' ||
                  estado === 'erro'
                    ? 'Tentar novamente'
                    : 'Capturar Pokémon'}
                </Text>
              </TouchableOpacity>
            )}
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F6'
  },

  conteudo: {
    padding: 18,
    paddingBottom: 40
  },

  identificacao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },

  categoria: {
    color: '#BE185D',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5
  },

  numero: {
    color: '#9D174D',
    fontSize: 16,
    fontWeight: 'bold'
  },

  painelImagem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    borderWidth: 1,
    height: 245,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  },

  circulo: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100
  },

  imagem: {
    width: 220,
    height: 220
  },

  nome: {
    color: '#831843',
    fontSize: 35,
    fontWeight: 'bold',
    marginTop: 18
  },

  tipos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 14
  },

  tipo: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20
  },

  estatisticas: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20
  },

  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    alignItems: 'center'
  },

  valor: {
    color: '#831843',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 10
  },

  legenda: {
    color: '#9D174D',
    fontSize: 13,
    marginTop: 5
  },

  painelCaptura: {
    backgroundColor: '#FCE7F3',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#DB277750',
    padding: 20
  },

  tituloCaptura: {
    color: '#831843',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  pokebola: {
    width: 85,
    height: 85,
    borderRadius: 43,
    borderWidth: 4,
    borderColor: '#BE185D',
    overflow: 'hidden',
    alignSelf: 'center',
    marginVertical: 22
  },

  metadeVermelha: {
    flex: 1,
    backgroundColor: '#EC4899'
  },

  metadeBranca: {
    flex: 1,
    backgroundColor: '#831843'
  },

  faixa: {
    position: 'absolute',
    top: '46%',
    width: '100%',
    height: 7,
    backgroundColor: '#BE185D'
  },

  botaoPokebola: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 5,
    borderColor: '#BE185D',
    alignSelf: 'center',
    top: 27
  },

  instrucao: {
    color: '#9D174D',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 22
  },

  sensor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 24
  },

  sensorTexto: {
    color: '#BE185D',
    fontSize: 12,
    fontWeight: 'bold'
  },

  barra: {
    height: 9,
    backgroundColor: '#F9A8D4',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 12
  },

  progresso: {
    height: '100%',
    backgroundColor: '#BE185D',
    borderRadius: 10
  },

  medicao: {
    color: '#9D174D',
    fontSize: 12,
    textAlign: 'right',
    marginTop: 7
  },

  resultado: {
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 18
  },

  sucesso: {
    color: '#BE185D',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  botao: {
    backgroundColor: '#DB2777',
    borderRadius: 15,
    padding: 17,
    marginTop: 22,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8
  },

  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15
  },

  botaoCancelar: {
    borderWidth: 1,
    borderColor: '#BE123C',
    borderRadius: 15,
    padding: 16,
    marginTop: 20
  },

  textoCancelar: {
    color: '#BE123C',
    textAlign: 'center',
    fontWeight: 'bold'
  }
});

