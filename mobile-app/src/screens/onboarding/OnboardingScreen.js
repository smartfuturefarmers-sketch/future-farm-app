import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, useWindowDimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, typography, spacing } from '../../theme/colors';

const SLIDES = [
  { icon: '🌱', title: 'Grow Smarter' },
  { icon: '🌦️', title: 'Know Your Weather' },
  { icon: '🛒', title: 'Sell Directly to Buyers' },
  { icon: '👨‍🌾', title: 'Get Agricultural Support' },
];

export const ONBOARDING_DONE_KEY = 'sff_onboarding_done';

export default function OnboardingScreen({ onDone }) {
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);

  const finish = async () => {
    await AsyncStorage.setItem(ONBOARDING_DONE_KEY, 'true');
    onDone?.();
  };

  const next = () => {
    if (index < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1 });
      setIndex(index + 1);
    } else {
      finish();
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.title}>{item.title}</Text>
          </View>
        )}
      />
      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>
      <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.lg }}>
        <PrimaryButton
          title={index === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          onPress={next}
        />
        {index < SLIDES.length - 1 && (
          <Text style={styles.skip} onPress={finish}>Skip</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  slide: { alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  icon: { fontSize: 96, marginBottom: spacing.lg },
  title: { ...typography.h1, textAlign: 'center' },
  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: spacing.lg },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border, marginHorizontal: 4 },
  dotActive: { backgroundColor: colors.green, width: 20 },
  skip: { textAlign: 'center', color: colors.muted, marginTop: spacing.md, fontSize: 15 },
});
