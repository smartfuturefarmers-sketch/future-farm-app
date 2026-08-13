import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, TextInput } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { getUnreadCount } from '../api/conversations';
import PrimaryButton from '../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../theme/colors';

const QUICK_ACTIONS = [
  { key: 'marketplace', label: 'Marketplace', sub: 'Buy from\nfarmers', icon: 'bag-outline', tint: colors.lightGreen, iconColor: colors.primaryGreen },
  { key: 'sell', label: 'Sell Produce', sub: 'List your\nproducts', icon: 'add-circle-outline', tint: '#FEF3C7', iconColor: colors.warning },
  { key: 'weather', label: 'Weather', sub: 'Live weather\nupdates', icon: 'partly-sunny-outline', tint: colors.lightGreen, iconColor: colors.primaryGreen },
  { key: 'help', label: 'Get Help', sub: 'Experts &\nsupport', icon: 'headset-outline', tint: '#FCE7E7', iconColor: '#DC2626' },
];

const CATEGORIES = [
  { key: 'Vegetables', label: 'Vegetables', icon: <Ionicons name="leaf" size={26} color={colors.green} /> },
  { key: 'Fruits', label: 'Fruits', icon: <FontAwesome5 name="apple-alt" size={22} color={colors.warning} /> },
  { key: 'Livestock', label: 'Livestock', icon: <FontAwesome5 name="cow" size={22} color="#92400E" /> },
  { key: 'Equipment', label: 'Equipment', icon: <FontAwesome5 name="tractor" size={22} color={colors.primaryGreen} /> },
  { key: 'Other', label: 'Seeds', icon: <FontAwesome5 name="seedling" size={22} color={colors.warning} /> },
];

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [unread, setUnread] = useState(0);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getUnreadCount()
        .then((count) => { if (active) setUnread(count); })
        .catch(() => {});
      return () => { active = false; };
    }, [])
  );

  const goToMarketplace = (params = {}) =>
    navigation.navigate('Marketplace', { screen: 'MarketplaceHome', params: { ...params, ts: Date.now() } });

  const runSearch = () => goToMarketplace({ initialSearch: search });

  const handleQuickAction = (key) => {
    if (key === 'marketplace') goToMarketplace();
    else if (key === 'sell') navigation.navigate('Marketplace', { screen: 'AddProduct' });
    else if (key === 'weather') navigation.navigate('Weather');
    else if (key === 'help') navigation.navigate('Help');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xl }}>
      {/* ── Header: logo + notification bell ─────────────────────────── */}
      <View style={styles.topRow}>
        <View style={{ width: 32 }} />
        <Pressable
          style={styles.bell}
          onPress={() => navigation.navigate('Messages')}
          accessibilityLabel="Messages and notifications"
        >
          <Ionicons name="notifications-outline" size={24} color={colors.text} />
          {unread > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unread > 9 ? '9+' : unread}</Text>
            </View>
          )}
        </Pressable>
      </View>

      <View style={styles.logoWrap}>
        <View style={styles.logoCircle}>
          <Ionicons name="leaf" size={40} color={colors.warning} />
        </View>
        <Text style={styles.brand}>
          Smart<Text style={{ color: colors.warning }}>Future</Text>Farmers
        </Text>
        <Text style={styles.tagline}>Empowering farmers. Feeding the future.</Text>
      </View>

      {/* ── Search ────────────────────────────────────────────────────── */}
      <View style={styles.searchRow}>
        <Ionicons name="search" size={20} color={colors.muted} style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products, farmers, categories…"
          placeholderTextColor={colors.muted}
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={runSearch}
          returnKeyType="search"
        />
        <Pressable onPress={runSearch} hitSlop={8}>
          <Ionicons name="options-outline" size={20} color={colors.muted} />
        </Pressable>
      </View>

      {/* ── Quick actions ─────────────────────────────────────────────── */}
      <View style={styles.actionsRow}>
        {QUICK_ACTIONS.map((a) => (
          <Pressable key={a.key} style={styles.actionCard} onPress={() => handleQuickAction(a.key)}>
            <View style={[styles.actionIconWrap, { backgroundColor: a.tint }]}>
              <Ionicons name={a.icon} size={22} color={a.iconColor} />
            </View>
            <Text style={styles.actionLabel}>{a.label}</Text>
            <Text style={styles.actionSub}>{a.sub}</Text>
          </Pressable>
        ))}
      </View>

      {/* ── Promo banner ──────────────────────────────────────────────── */}
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Fresh Produce{'\n'}Direct from Farmers</Text>
        <Text style={styles.bannerBody}>Support local farmers and get the best quality produce.</Text>
        <PrimaryButton title="Shop Now" onPress={() => goToMarketplace()} />
      </View>

      {/* ── Browse categories ─────────────────────────────────────────── */}
      <View style={styles.sectionHeader}>
        <Text style={typography.h2}>Browse Categories</Text>
        <Text style={styles.link} onPress={() => goToMarketplace()}>View all ›</Text>
      </View>
      <View style={styles.categoryGrid}>
        {CATEGORIES.map((c) => (
          <Pressable key={c.key} style={styles.categoryCard} onPress={() => goToMarketplace({ initialCategory: c.key })}>
            <View style={styles.categoryIconWrap}>{c.icon}</View>
            <Text style={styles.categoryLabel}>{c.label}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  bell: { width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: -2, right: -2, backgroundColor: colors.warning, borderRadius: radius.full, minWidth: 16, height: 16, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: '700' },

  logoWrap: { alignItems: 'center', marginTop: spacing.md, marginBottom: spacing.lg },
  logoCircle: { width: 76, height: 76, borderRadius: radius.full, backgroundColor: colors.lightGreen, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
  brand: { fontSize: 26, fontWeight: '800', color: colors.primaryGreen, textAlign: 'center' },
  tagline: { ...typography.small, marginTop: 4 },

  searchRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white,
    borderRadius: radius.full, paddingHorizontal: 16, paddingVertical: 12,
    marginBottom: spacing.lg, borderWidth: 1, borderColor: colors.border,
  },
  searchInput: { flex: 1, fontSize: 15, color: colors.text },

  actionsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.lg },
  actionCard: { flex: 1, backgroundColor: colors.white, borderRadius: radius.md, alignItems: 'center', paddingVertical: spacing.md, marginHorizontal: 4, borderWidth: 1, borderColor: colors.border },
  actionIconWrap: { width: 44, height: 44, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  actionLabel: { fontSize: 13, fontWeight: '700', color: colors.text, textAlign: 'center' },
  actionSub: { fontSize: 11, color: colors.muted, textAlign: 'center', marginTop: 2 },

  banner: { backgroundColor: colors.lightGreen, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.lg },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: colors.primaryGreen, marginBottom: 6 },
  bannerBody: { ...typography.small, marginBottom: spacing.md },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  link: { color: colors.green, fontWeight: '700' },

  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  categoryCard: { width: '18.5%', alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.md, paddingVertical: spacing.md, marginBottom: spacing.sm, borderWidth: 1, borderColor: colors.border },
  categoryIconWrap: { marginBottom: 6 },
  categoryLabel: { fontSize: 11, fontWeight: '600', color: colors.text, textAlign: 'center' },
});
