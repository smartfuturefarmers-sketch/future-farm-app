import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/colors';

export default function FarmerCard({ farmer }) {
  if (!farmer) return null;
  return (
    <View style={styles.card}>
      <Image
        source={farmer.avatar_url ? { uri: farmer.avatar_url } : undefined}
        style={styles.avatar}
      />
      <View style={{ flex: 1, marginLeft: spacing.md }}>
        <Text style={typography.h3}>{farmer.name}</Text>
        <Text style={typography.small}>📍 {farmer.province}</Text>
        {farmer.bio ? <Text style={[typography.body, { marginTop: 4 }]}>{farmer.bio}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.lightGreen },
});
