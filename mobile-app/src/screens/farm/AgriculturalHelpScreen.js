import React from 'react';
import { View, Text, StyleSheet, Linking } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../../theme/colors';

/**
 * The uploaded Laravel project has no "contact an agricultural specialist"
 * feature (no controller, model, or route for it). Per the brief's own
 * instruction not to fake functionality, this screen does not pretend a
 * specialist directory exists. It's the correct integration point: once
 * a Specialist model/API endpoint is added on the backend, wire this
 * screen up to GET /api/specialists and a POST /api/specialists/{id}/contact
 * the same way ProductDetailScreen wires into /api/products.
 */
export default function AgriculturalHelpScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>👨‍🌾</Text>
      <Text style={typography.h1}>Need Help With Your Farm?</Text>
      <Text style={[typography.body, { color: colors.muted, textAlign: 'center', marginVertical: spacing.md }]}>
        Agricultural specialist support isn't set up on the backend yet, so we
        can't connect you to one from the app right now.
      </Text>
      <View style={styles.card}>
        <Text style={typography.body}>
          In the meantime, the marketplace lets you message other farmers directly,
          and the Weather tab gives general farming guidance based on current
          conditions.
        </Text>
      </View>
      <PrimaryButton
        title="Contact SmartFutureFarmers Support"
        variant="secondary"
        onPress={() => Linking.openURL('mailto:support@smartfuturefarmers.example')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 64, marginBottom: spacing.md },
  card: { backgroundColor: colors.white, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.lg },
});
