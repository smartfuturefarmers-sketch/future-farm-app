import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/colors';

export default function FarmingAdvice({ advice = [] }) {
  if (!advice.length) return null;

  return (
    <View style={styles.card}>
      <Text style={[typography.h3, { marginBottom: spacing.sm }]}>🌱 Farming Advice</Text>
      {advice.map((tip, idx) => (
        <View key={idx} style={styles.row}>
          <Text style={{ fontSize: 18 }}>{tip.icon}</Text>
          <Text style={styles.text}>{tip.text}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.lightGreen,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  row: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.sm, gap: 10 },
  text: { flex: 1, color: colors.text, fontSize: 15, marginLeft: 8 },
});
