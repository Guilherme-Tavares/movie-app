import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, Text } from 'react-native';
import MainScreen from './screens/MainScreen';
import MovieScreen from './screens/MovieScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1a1a2e',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={MainScreen}
          options={{ 
            title: 'Movie Search',
            headerShown: false
          }}
        />
        <Stack.Screen
          name="MovieDetails"
          component={MovieScreen}
          options={({ navigation }) => ({ 
            title: 'Movie Details',
            headerLeft: () => (
              <TouchableOpacity 
                onPress={() => navigation.goBack()}
                style={{ 
                  paddingLeft: 10,
                  paddingRight: 15,
                }}
              >
                <Text style={{ 
                  color: '#fff', 
                  fontSize: 24,
                  fontWeight: 'bold'
                }}>
                  ←
                </Text>
              </TouchableOpacity>
            ),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
