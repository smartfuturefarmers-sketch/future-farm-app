import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/colors';

export default function WeatherAlert({ alerts = [] }) {
  if (!alerts.length) return null;

  return (
    <View style={styles.wrap}>
      {alerts.map((a, idx) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.title}>⚠️ {a.headline || a.event || 'Weather Alert'}</Text>
          {a.desc ? <Text style={styles.desc}>{a.desc}</Text> : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  card: {
    backgroundColor: '#FEF3C7',
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  title: { fontWeight: '700', color: '#92400E', marginBottom: 4 },
  desc: { color: '#92400E', fontSize: 13 },
});
