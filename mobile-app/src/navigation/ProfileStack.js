import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from '../screens/profile/ProfileScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import SettingsScreen from '../screens/profile/SettingsScreen';
import FarmScreen from '../screens/farm/FarmScreen';
import AgriculturalHelpScreen from '../screens/farm/AgriculturalHelpScreen';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator();

export default function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.white }, headerTintColor: colors.text }}>
      <Stack.Screen name="ProfileHome" component={ProfileScreen} options={{ headerShown: false }} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Edit Profile' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
      {/* Farm tab was folded into Profile since the new home design (per
          the uploaded mockup) uses a 5-tab bar of Home/Marketplace/Sell/
          Messages/Profile with no dedicated Farm tab. The screen itself
          is unchanged — just reachable from a different place now. */}
      <Stack.Screen name="FarmInfo" component={FarmScreen} options={{ title: 'Farm Info' }} />
      {/* Same screen also reachable from Home's quick action as "Help" —
          duplicated route name here so FarmScreen's own internal link
          (navigation.navigate('AgriculturalHelp')) keeps working when
          FarmScreen is opened from Profile instead of the old Farm tab. */}
      <Stack.Screen name="AgriculturalHelp" component={AgriculturalHelpScreen} options={{ title: 'Get Help' }} />
    </Stack.Navigator>
  );
}
