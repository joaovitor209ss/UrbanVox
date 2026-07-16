import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator } from '@react-navigation/native-stack';

import Cadastro from '../screens/cadastro';
import login from '../screens/login';
import home from '../screens/home';
import intro from '../screens/intro';


const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="intro" component={intro} />

      
        <Stack.Screen name="login" 
        component={login} />
        
        <Stack.Screen name="Cadastro" component={Cadastro} />

        <Stack.Screen name="home" 
        component={home} />
      
      </Stack.Navigator>
      
     


    </NavigationContainer>

);
}
