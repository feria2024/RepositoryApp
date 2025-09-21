import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RepositoryList from './screens/RepositoryList';
import RepositoryDetails from './screens/RepositoryDetails';
import CreateReview from './screens/CreateReview';
import CreateRepository from './screens/CreateRepository';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="RepositoryList">
        <Stack.Screen name="RepositoryList" component={RepositoryList} options={{title: 'Repositorios'}} />
        <Stack.Screen name="RepositoryDetails" component={RepositoryDetails} options={{title: 'Detalles'}} />
        <Stack.Screen name="CreateReview" component={CreateReview} options={{title: 'Crear reseña'}} />
        <Stack.Screen name="CreateRepository" component={CreateRepository} options={{title: 'Crear repositorio'}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}