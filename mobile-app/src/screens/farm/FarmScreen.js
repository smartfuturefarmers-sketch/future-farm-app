import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { getWeather } from '../../api/weather';
import { getMyProducts } from '../../api/marketplace';
import FarmingAdvice from '../../components/FarmingAdvice';
import WeatherAlert from '../../components/WeatherAlert';
import ProductCard from '../../components/ProductCard';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../../theme/colors';

export default function FarmScreen({ navigation }) {
  const { user } = useAuth();
  const [weatherData, setWeatherData] = useState(null);
  const [myListings, setMyListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [w, listings] = await Promise.all([
        getWeather({ province: user?.province }),
        user ? getMyProducts() : Promise.resolve([]),
      ]);
      setWeatherData(w);
      setMyListings(listings);
    } catch (e) {
      // handled by empty states
    } finally {
      setLoading(false);
    }
  }, [user]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const cropListings = myListings.filter((l) => ['Crops', 'Vegetables', 'Fruits'].includes(l.category));
  const livestockListings = myListings.filter((l) => ['Livestock', 'Dairy'].includes(l.category));

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.lg }}>
      <Text style={typography.h1}>My Farm</Text>

      {weatherData?.weather && (
        <>
          <WeatherAlert alerts={weatherData.weather.alerts?.alert || []} />
          <FarmingAdvice advice={weatherData.advice || []} />
        </>
      )}

      <Section title="🌱 My Crops & Produce" items={cropListings} navigation={navigation} />
      <Section title="🐄 My Livestock & Dairy" items={livestockListings} navigation={navigation} />

      {!user && (
        <Text style={typography.small}>Log in to see and manage your own crop and livestock listings.</Text>
      )}

      <Pressable style={styles.helpCard} onPress={() => navigation.navigate('AgriculturalHelp')}>
        <Text style={styles.helpTitle}>Need Help With Your Farm?</Text>
        <Text style={typography.small}>Contact an agricultural specialist</Text>
      </Pressable>
    </ScrollView>
  );
}

function Section({ title, items, navigation }) {
  if (!items.length) return null;
  return (
    <View style={{ marginBottom: spacing.lg }}>
      <Text style={[typography.h3, { marginBottom: spacing.sm }]}>{title}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {items.map((item) => (
          <ProductCard
            key={item.id}
            listing={item}
            onPress={() => navigation.navigate('Marketplace', { screen: 'ProductDetail', params: { id: item.id } })}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  helpCard: {
    backgroundColor: colors.primaryGreen, borderRadius: radius.lg, padding: spacing.lg,
    marginTop: spacing.md, marginBottom: spacing.xl,
  },
  helpTitle: { color: colors.white, fontWeight: '800', fontSize: 17, marginBottom: 4 },
});
