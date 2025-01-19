import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './src/screens/HomeScreen';
import moment from './src/screens/moment';
import { SafeAreaView, StatusBar } from 'react-native';

const Stack = createStackNavigator();

const App = () => {

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar style={{ backgroundColor: '#FF6584' }} />
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Momento" component={HomeScreen} options={{ headerShown: true, headerStyle: { backgroundColor: '#FF6584', textAlign: 'center', fontSize: 24, fontWeight: 'bold', paddingTop: 10, paddingBottom: 24 }, headerTitleAlign: 'center', headerTitleStyle: { color: '2E2E2E' } }} />
          <Stack.Screen name="Add Moment" component={moment} options={{ headerShown: true, headerStyle: { backgroundColor: '#FF6584', textAlign: 'center', fontSize: 24, fontWeight: 'bold', paddingTop: 10, paddingBottom: 24 }, headerTitleAlign: 'center', headerTitleStyle: { color: '2E2E2E' }, headerTintColor: '2E2E2E' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
};

export default App;
