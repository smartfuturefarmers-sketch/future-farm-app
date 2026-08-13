import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import WeatherScreen from '../screens/weather/WeatherScreen';
import AgriculturalHelpScreen from '../screens/farm/AgriculturalHelpScreen';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.white }, headerTintColor: colors.text }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Weather" component={WeatherScreen} options={{ title: 'Weather' }} />
      <Stack.Screen name="Help" component={AgriculturalHelpScreen} options={{ title: 'Get Help' }} />
    </Stack.Navigator>
  );
}
