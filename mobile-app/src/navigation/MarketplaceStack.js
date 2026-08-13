import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MarketplaceScreen from '../screens/marketplace/MarketplaceScreen';
import ProductDetailScreen from '../screens/marketplace/ProductDetailScreen';
import AddProductScreen from '../screens/marketplace/AddProductScreen';
import ConversationScreen from '../screens/marketplace/ConversationScreen';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator();

export default function MarketplaceStack() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.white }, headerTintColor: colors.text }}>
      <Stack.Screen name="MarketplaceHome" component={MarketplaceScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Product' }} />
      <Stack.Screen name="AddProduct" component={AddProductScreen} options={{ title: 'Sell Produce' }} />
      <Stack.Screen name="Conversation" component={ConversationScreen} options={{ title: 'Chat' }} />
    </Stack.Navigator>
  );
}
