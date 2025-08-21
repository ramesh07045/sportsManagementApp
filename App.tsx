/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import TabBar from './src/stack/tabBar';
import SignIn from './src/auth/components/signIn';
import SignUp from './src/auth/components/signUp';
import { LogBox } from 'react-native';
import GameList from './src/games/gamesList';
import AddStory from './src/story/addStory';
import Game2048 from './src/games/game2048';
import Chess from './src/games/chess';
LogBox.ignoreAllLogs();

const App = () => {
  const Stack = createStackNavigator()
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false
        }}
      // initialRouteName='TabBar'
      >
        <Stack.Screen name='TabBar' component={TabBar} />
        <Stack.Screen name='GameList' component={GameList} />
        <Stack.Screen name='Game2048' component={Game2048} />
        <Stack.Screen name='Chess' component={Chess} />
        <Stack.Screen name='SignIn' component={SignIn} />
        <Stack.Screen name='SignUp' component={SignUp} />
        <Stack.Screen name='AddStory' component={AddStory} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App;
