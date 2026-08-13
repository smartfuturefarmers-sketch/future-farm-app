import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeStack from './HomeStack';
import MarketplaceStack from './MarketplaceStack';
import MessagesStack from './MessagesStack';
import ProfileStack from './ProfileStack';
import { colors, radius } from '../theme/colors';

const Tab = createBottomTabNavigator();

const ICONS = {
  Home: 'home',
  Marketplace: 'bag',
  Messages: 'chatbubble-ellipses',
  Profile: 'person',
};

// The center "Sell" tab has no screen of its own — tapping it jumps
// straight into the Marketplace stack's Add Product screen, matching the
// raised circular button in the mockup rather than behaving like a
// normal tab with its own content.
function SellPlaceholder() {
  return <View />;
}

function SellTabButton({ children, onPress }) {
  return (
    <Pressable style={styles.sellButtonWrap} onPress={onPress}>
      <View style={styles.sellButton}>{children}</View>
    </Pressable>
  );
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primaryGreen,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { height: 64, paddingBottom: 8, paddingTop: 6 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color, size, focused }) =>
          ICONS[route.name] ? (
            <Ionicons name={`${ICONS[route.name]}${focused ? '' : '-outline'}`} size={size} color={color} />
          ) : null,
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Marketplace" component={MarketplaceStack} />
      <Tab.Screen
        name="Sell"
        component={SellPlaceholder}
        options={{
          tabBarLabel: 'Sell',
          tabBarIcon: () => <Ionicons name="add" size={28} color={colors.white} />,
          tabBarButton: (props) => <SellTabButton {...props} />,
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            // Never actually "select" this tab — hijack the press and
            // push straight into Add Product on the Marketplace stack.
            e.preventDefault();
            navigation.navigate('Marketplace', { screen: 'AddProduct' });
          },
        })}
      />
      <Tab.Screen name="Messages" component={MessagesStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  sellButtonWrap: { top: -18, alignItems: 'center', justifyContent: 'center', flex: 1 },
  sellButton: {
    width: 56, height: 56, borderRadius: radius.full, backgroundColor: colors.primaryGreen,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 6,
  },
});
