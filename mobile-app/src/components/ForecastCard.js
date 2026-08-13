import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/colors';

export default function ForecastCard({ days = [] }) {
  if (!days.length) return null;

  return (
    <View style={{ marginBottom: spacing.md }}>
      <Text style={[typography.h3, { marginBottom: spacing.sm }]}>📅 7-Day Forecast</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {days.map((d, idx) => (
          <View key={d.date || idx} style={styles.day}>
            <Text style={typography.small}>
              {idx === 0 ? 'Today' : new Date(d.date).toLocaleDateString(undefined, { weekday: 'short' })}
            </Text>
            {d.day?.condition?.icon ? (
              <Image source={{ uri: `https:${d.day.condition.icon}` }} style={{ width: 40, height: 40 }} />
            ) : null}
            <Text style={styles.temp}>{Math.round(d.day?.maxtemp_c ?? 0)}°</Text>
            <Text style={[typography.small, { color: colors.muted }]}>{Math.round(d.day?.mintemp_c ?? 0)}°</Text>
            <Text style={styles.rain}>🌧️ {d.day?.daily_chance_of_rain ?? 0}%</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  day: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginRight: spacing.sm,
    alignItems: 'center',
    width: 78,
  },
  temp: { fontWeight: '700', fontSize: 16, color: colors.text },
  rain: { fontSize: 11, color: colors.green, marginTop: 4 },
});
