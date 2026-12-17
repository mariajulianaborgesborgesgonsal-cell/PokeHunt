import React from 'react';

import { StatusBar } from 'react-native';

import {
  NavigationContainer,
  DarkTheme
} from '@react-navigation/native';

import {
  createNativeStackNavigator
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator
} from '@react-navigation/bottom-tabs';

import {
  SafeAreaProvider
} from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';


import Avistamentos from './screens/Avistamentos';
import Detalhes from './screens/Detalhes';
import Apelido from './screens/Apelido';
import MeusPokemon from './screens/MeusPokemon';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tema = {
  ...DarkTheme,

  colors: {
    ...DarkTheme.colors,
    primary: '#BE185D',
    background: '#FFF0F6',
    card: '#FFFFFF',
    text: '#831843',
    border: '#F9A8D4',
    notification: '#DB2777'
  }
};


function Abas() {
  return (
    <Tab.Navigator
      initialRouteName="Avistamentos"

      screenOptions={({ route }) => ({
        headerShown: true,

        headerStyle: {
          backgroundColor: '#FFF0F6'
        },

        headerTitle: '',
        headerShadowVisible: false,

        tabBarActiveTintColor: '#BE185D',
        tabBarInactiveTintColor: '#9D174D',

        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#F9A8D4',
          borderTopWidth: 1,
          paddingTop: 8
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: 'bold'
        },

        tabBarIcon: ({
          focused,
          color,
          size
        }) => {
          let icone;

          if (route.name === 'Avistamentos') {
            icone = focused
              ? 'compass'
              : 'compass-outline';
          } else {
            icone = focused
              ? 'layers'
              : 'layers-outline';
          }

          return (
            <Ionicons
              name={icone}
              size={size}
              color={color}
            />
          );
        }
      })}
    >
      <Tab.Screen
        name="Avistamentos"
        component={Avistamentos}
        options={{
          title: 'Explorar'
        }}
      />

      <Tab.Screen
        name="MeusPokemon"
        component={MeusPokemon}
        options={{
          title: 'Coleção'
        }}
      />
    </Tab.Navigator>
  );
}


export default function App() {
  return (
    <SafeAreaProvider>

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFF0F6"
      />

      <NavigationContainer theme={tema}>

        <Stack.Navigator
          initialRouteName="Principal"

          screenOptions={{
            headerStyle: {
              backgroundColor: '#FFF0F6'
            },

            headerTintColor: '#BE185D',

            headerTitleStyle: {
              fontWeight: 'bold',
              color: '#831843'
            },

            headerShadowVisible: false,
            headerBackButtonDisplayMode: 'minimal',

            contentStyle: {
              backgroundColor: '#FFF0F6'
            },

            animation: 'slide_from_right'
          }}
        >

          <Stack.Screen
            name="Principal"
            component={Abas}
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen
            name="Detalhes"
            component={Detalhes}
            options={{
              title: 'Encontro Pokémon'
            }}
          />

          <Stack.Screen
            name="Apelido"
            component={Apelido}
            options={{
              title: 'Registrar captura'
            }}
          />

        </Stack.Navigator>

      </NavigationContainer>

    </SafeAreaProvider>
  );
}


