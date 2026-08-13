import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, Pressable, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getProducts, getCategories } from '../../api/marketplace';
import ProductCard from '../../components/ProductCard';
import OfflineBanner from '../../components/OfflineBanner';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../../theme/colors';

const CATEGORIES = ['all', 'Crops', 'Vegetables', 'Fruits', 'Livestock', 'Dairy', 'Equipment', 'Other'];

export default function MarketplaceScreen({ navigation, route }) {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState(route?.params?.initialSearch || '');
  const [category, setCategory] = useState(route?.params?.initialCategory || 'all');
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState({});

  // Lets Home's search bar / category tiles deep-link straight into a
  // filtered view (e.g. tapping "Livestock" or submitting a home search).
  useEffect(() => {
    if (route?.params?.initialCategory) setCategory(route.params.initialCategory);
    if (route?.params?.initialSearch !== undefined) setSearch(route.params.initialSearch);
  }, [route?.params?.initialCategory, route?.params?.initialSearch, route?.params?.ts]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProducts({ search: search || undefined, category, exclude_mine: true });
      setListings(data.data || []);
      setMeta({ isCached: data.isCached, cachedAt: data.cachedAt });
    } catch (e) {
      // handled by empty state
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={typography.h1}>Marketplace</Text>
        <PrimaryButton title="+ Sell" onPress={() => navigation.navigate('AddProduct')} />
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search produce, e.g. Maize"
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={load}
        returnKeyType="search"
      />

      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={(c) => c}
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: spacing.md }}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.chip, category === item && styles.chipActive]}
            onPress={() => setCategory(item)}
          >
            <Text style={[styles.chipText, category === item && styles.chipTextActive]}>
              {item === 'all' ? 'All' : item}
            </Text>
          </Pressable>
        )}
      />

      <OfflineBanner visible={!!meta.isCached} cachedAt={meta.cachedAt} />

      <FlatList
        data={listings}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        renderItem={({ item }) => (
          <ProductCard listing={item} onPress={() => navigation.navigate('ProductDetail', { id: item.id })} />
        )}
        ListEmptyComponent={
          !loading ? <Text style={[typography.small, { textAlign: 'center', marginTop: spacing.xl }]}>No products found.</Text> : null
        }
        contentContainerStyle={{ paddingBottom: spacing.xl }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  search: {
    backgroundColor: colors.white, borderRadius: radius.md, borderWidth: 1,
    borderColor: colors.border, padding: 12, marginBottom: spacing.md,
  },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: radius.full, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, marginRight: 8 },
  chipActive: { backgroundColor: colors.green, borderColor: colors.green },
  chipText: { color: colors.text, fontSize: 13 },
  chipTextActive: { color: colors.white, fontWeight: '700' },
});
