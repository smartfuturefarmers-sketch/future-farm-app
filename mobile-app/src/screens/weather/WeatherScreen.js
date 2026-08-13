import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from '../../hooks/useLocation';
import { getWeather, getProvinces } from '../../api/weather';
import WeatherCard from '../../components/WeatherCard';
import ForecastCard from '../../components/ForecastCard';
import WeatherAlert from '../../components/WeatherAlert';
import FarmingAdvice from '../../components/FarmingAdvice';
import OfflineBanner from '../../components/OfflineBanner';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../../theme/colors';

export default function WeatherScreen() {
  const { user } = useAuth();
  const { requestLocation, status: locStatus } = useLocation();
  const [provinces, setProvinces] = useState({});
  const [selectedProvince, setSelectedProvince] = useState(user?.province || 'KZN');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProvinces().then(setProvinces).catch(() => {});
  }, []);

  const loadByProvince = useCallback(async (province) => {
    setLoading(true);
    try {
      const data = await getWeather({ province });
      setWeatherData(data);
      setSelectedProvince(province);
    } catch (e) {
      Alert.alert('Weather unavailable', e.friendlyMessage || 'Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const useMyLocation = async () => {
    const coords = await requestLocation();
    if (!coords) {
      if (locStatus === 'denied') {
        Alert.alert(
          'Location permission needed',
          "We use your location to provide accurate weather information for your farm. You can also pick your province manually below."
        );
      }
      return;
    }
    setLoading(true);
    try {
      const data = await getWeather({ lat: coords.latitude, lon: coords.longitude });
      setWeatherData(data);
      if (data.province) setSelectedProvince(data.province);
    } catch (e) {
      Alert.alert('Weather unavailable', e.friendlyMessage || 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadByProvince(selectedProvince); }, []); // eslint-disable-line

  const weather = weatherData?.weather;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.lg }}>
      <Text style={typography.h1}>Weather</Text>

      <PrimaryButton
        title="📍 Use My Location"
        variant="secondary"
        onPress={useMyLocation}
        loading={locStatus === 'requesting'}
      />

      <Text style={[styles.label]}>Or choose your province</Text>
      <View style={styles.chipsWrap}>
        {Object.entries(provinces).map(([code, info]) => (
          <Pressable
            key={code}
            style={[styles.chip, selectedProvince === code && styles.chipActive]}
            onPress={() => loadByProvince(code)}
          >
            <Text style={[styles.chipText, selectedProvince === code && styles.chipTextActive]}>
              {info.name}
            </Text>
          </Pressable>
        ))}
      </View>

      <OfflineBanner visible={!!weatherData?.isCached} cachedAt={weatherData?.cachedAt} />

      {weather ? (
        <>
          <WeatherCard weather={weather} />
          <WeatherAlert alerts={weather.alerts?.alert || []} />
          <ForecastCard days={weather.forecast?.forecastday || []} />
          <FarmingAdvice advice={weatherData.advice || []} />
        </>
      ) : (
        <Text style={typography.small}>{loading ? 'Loading weather…' : 'No weather data available.'}</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  label: { ...typography.body, fontWeight: '600', marginTop: spacing.lg, marginBottom: spacing.sm },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.lg },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: radius.full, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, marginRight: 8, marginBottom: 8 },
  chipActive: { backgroundColor: colors.green, borderColor: colors.green },
  chipText: { color: colors.text, fontSize: 13 },
  chipTextActive: { color: colors.white, fontWeight: '700' },
});
