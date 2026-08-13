import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme/colors';

export default function OfflineBanner({ visible, cachedAt }) {
  if (!visible) return null;

  const timeText = cachedAt
    ? new Date(cachedAt).toLocaleString(undefined, { hour: '2-digit', minute: '2-digit' })
    : null;

  return (
    <View style={styles.banner}>
      <Text style={styles.text}>
        📡 You're offline. Showing your last available information{timeText ? ` (from ${timeText})` : ''}.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#FEF3C7',
    borderRadius: radius.sm,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  text: { color: '#92400E', fontSize: 13, textAlign: 'center' },
});
