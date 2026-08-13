import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/colors';

const CATEGORY_ICON = {
  Crops: '🌾', Vegetables: '🥕', Fruits: '🍎', Livestock: '🐄',
  Dairy: '🧀', Equipment: '🚜', Other: '📦',
};

export default function ProductCard({ listing, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {listing.image_url || listing.image ? (
        <Image source={{ uri: listing.image_url || listing.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={{ fontSize: 32 }}>{CATEGORY_ICON[listing.category] || '🌾'}</Text>
        </View>
      )}
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>{listing.title}</Text>
        <Text style={styles.price}>{listing.price}</Text>
        <Text style={typography.small} numberOfLines={1}>
          {CATEGORY_ICON[listing.category] || '🌾'} {listing.quantity} · {listing.location}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    overflow: 'hidden',
    flex: 1,
    margin: spacing.xs,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  image: { width: '100%', height: 110, backgroundColor: colors.lightGreen },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  body: { padding: spacing.sm },
  title: { fontWeight: '700', color: colors.text, fontSize: 15 },
  price: { color: colors.green, fontWeight: '800', fontSize: 16, marginVertical: 2 },
});
