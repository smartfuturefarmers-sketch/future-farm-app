import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, typography, spacing } from '../theme/colors';

export default function SplashScreen({ onFinished }) {
  useEffect(() => {
    const t = setTimeout(() => onFinished?.(), 1200);
    return () => clearTimeout(t);
  }, [onFinished]);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🌾</Text>
      <Text style={styles.title}>SmartFutureFarmers</Text>
      <Text style={styles.tagline}>Empowering Farmers With Technology</Text>
      <ActivityIndicator color={colors.white} style={{ marginTop: spacing.xl }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primaryGreen,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  logo: { fontSize: 72, marginBottom: spacing.md },
  title: { ...typography.h1, color: colors.white, textAlign: 'center' },
  tagline: { color: colors.lightGreen, marginTop: spacing.sm, fontSize: 15 },
});
