import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { API_BASE_URL } from '../../api/client';
import { colors, typography, spacing, radius } from '../../theme/colors';

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.lg }}>
      <Text style={typography.h1}>Settings</Text>

      <View style={styles.card}>
        <Text style={typography.small}>Connected to</Text>
        <Text style={typography.body}>{API_BASE_URL}</Text>
      </View>

      <View style={styles.card}>
        <Text style={typography.small}>App Version</Text>
        <Text style={typography.body}>1.0.0</Text>
      </View>

      <View style={styles.card}>
        <Text style={typography.h3}>About</Text>
        <Text style={[typography.body, { marginTop: 4 }]}>
          SmartFutureFarmers — Empowering Farmers With Technology.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  card: { backgroundColor: colors.white, borderRadius: radius.lg, padding: spacing.lg, marginTop: spacing.md },
});
