import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../../theme/colors';

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuth();

  const confirmLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: logout },
    ]);
  };

  if (!user) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.lg }}>
      <View style={styles.header}>
        <Image source={user.avatar_url ? { uri: user.avatar_url } : undefined} style={styles.avatar} />
        <Text style={typography.h2}>{user.name}</Text>
        <Text style={typography.small}>📍 {user.province} · {user.role === 'seller' ? '🌾 Seller' : '🛒 Buyer'}</Text>
      </View>

      {user.bio ? <Text style={[typography.body, styles.card]}>{user.bio}</Text> : null}

      <View style={styles.card}>
        <Row label="Phone" value={user.phone} />
        {user.whatsapp ? <Row label="WhatsApp" value={user.whatsapp} /> : null}
      </View>

      <PrimaryButton title="Edit Profile" variant="secondary" onPress={() => navigation.navigate('EditProfile')} />
      <View style={{ height: spacing.sm }} />
      <PrimaryButton title="🌾 Farm Info" variant="secondary" onPress={() => navigation.navigate('FarmInfo')} />
      <View style={{ height: spacing.sm }} />
      <PrimaryButton title="Settings" variant="secondary" onPress={() => navigation.navigate('Settings')} />
      <View style={{ height: spacing.sm }} />
      <PrimaryButton title="Log Out" variant="danger" onPress={confirmLogout} />
    </ScrollView>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={typography.small}>{label}</Text>
      <Text style={typography.body}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { alignItems: 'center', marginBottom: spacing.lg },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: colors.lightGreen, marginBottom: spacing.sm },
  card: { backgroundColor: colors.white, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
});
