import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/colors';

export default function WeatherCard({ weather }) {
  const current = weather?.current || {};
  const location = weather?.location || {};

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={typography.small}>📍 {location.name || 'Your farm'}</Text>
          <Text style={styles.temp}>{Math.round(current.temp_c ?? 0)}°C</Text>
          <Text style={styles.condition}>{current.condition?.text || '—'}</Text>
        </View>
        {current.condition?.icon ? (
          <Image
            source={{ uri: `https:${current.condition.icon}` }}
            style={{ width: 64, height: 64 }}
          />
        ) : (
          <Text style={{ fontSize: 48 }}>🌤️</Text>
        )}
      </View>

      <View style={styles.statsRow}>
        <Stat icon="💧" label="Humidity" value={`${current.humidity ?? '—'}%`} />
        <Stat icon="💨" label="Wind" value={`${Math.round(current.wind_kph ?? 0)} km/h`} />
        <Stat icon="☀️" label="UV" value={`${current.uv ?? '—'}`} />
      </View>
    </View>
  );
}

function Stat({ icon, label, value }) {
  return (
    <View style={styles.stat}>
      <Text style={{ fontSize: 20 }}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={typography.small}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  temp: { fontSize: 40, fontWeight: '800', color: colors.text },
  condition: { fontSize: 16, color: colors.muted, marginTop: 2 },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  stat: { alignItems: 'center', flex: 1 },
  statValue: { fontWeight: '700', color: colors.text, marginTop: 4, marginBottom: 2 },
});
