import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator } from '@react-navigation/native-stack';

import Cadastro from '../screens/cadastro';
import login from '../screens/login';
import home from '../screens/home';
import intro from '../screens/intro';
import addpost from '../screens/addpost';


const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
        name="intro" 
        component={intro}
         options={{
         headerShown: false,
    }}
         />

      
        <Stack.Screen
         name="login" 
         component={login}
             options={{
         headerShown: false,
    }}
        />
        
        <Stack.Screen
         name="Cadastro"
         component={Cadastro}
         options={{
         headerShown: false,
    }}
/>

        <Stack.Screen 
        name="home" 
        component={home}
        options={{
         headerShown: false,
    }}
        
        />
        <Stack.Screen 
        name="addpost" 
        component={addpost}
        options={{
         headerShown: false,
    }}
        
        />
      </Stack.Navigator>
      
     


    </NavigationContainer>

);
}
