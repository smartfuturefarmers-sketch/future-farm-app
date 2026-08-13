import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, Linking, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { getProduct } from '../../api/marketplace';
import { startConversation } from '../../api/conversations';
import OfflineBanner from '../../components/OfflineBanner';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../../theme/colors';

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [messaging, setMessaging] = useState(false);

  useEffect(() => {
    getProduct(id)
      .then(setData)
      .catch((e) => Alert.alert('Could not load product', e.friendlyMessage))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <View style={styles.container}><Text style={typography.small}>Loading…</Text></View>;
  if (!data) return <View style={styles.container}><Text style={typography.small}>Product not found.</Text></View>;

  const listing = data;
  const isOwnListing = user && listing.user_id === user.id;

  const callSeller = () => Linking.openURL(`tel:${listing.contact}`);

  const whatsappSeller = () => {
    let phone = (listing.contact || '').replace(/\D/g, '');
    if (phone.startsWith('0')) phone = '27' + phone.slice(1);
    const message = encodeURIComponent(
      `Hi, I saw your listing on SmartFutureFarmers: ${listing.title} (${listing.quantity}) at ${listing.price}. Is it still available?`
    );
    Linking.openURL(`https://wa.me/${phone}?text=${message}`);
  };

  const messageSeller = async () => {
    if (!user) {
      Alert.alert('Please log in', 'You need an account to message the farmer.');
      return;
    }
    setMessaging(true);
    try {
      const res = await startConversation(listing.id);
      navigation.navigate('Conversation', { id: res.conversation_id });
    } catch (e) {
      Alert.alert('Could not start conversation', e.friendlyMessage || 'Please try again.');
    } finally {
      setMessaging(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {listing.image_url ? (
        <Image source={{ uri: listing.image_url }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]}><Text style={{ fontSize: 48 }}>🌾</Text></View>
      )}

      <View style={{ padding: spacing.lg }}>
        <OfflineBanner visible={!!data.isCached} cachedAt={data.cachedAt} />
        <Text style={typography.h1}>{listing.title}</Text>
        <Text style={styles.price}>{listing.price}</Text>
        <Text style={typography.body}>{listing.quantity} available · 📍 {listing.location}</Text>

        {listing.description ? (
          <Text style={[typography.body, { marginTop: spacing.md }]}>{listing.description}</Text>
        ) : null}

        <Text style={[typography.h3, { marginTop: spacing.lg }]}>Seller</Text>
        <Text style={typography.body}>{listing.user?.name || listing.seller}</Text>

        {!isOwnListing && (
          <View style={{ marginTop: spacing.lg, gap: 10 }}>
            <PrimaryButton title="💬 Message Farmer" onPress={messageSeller} loading={messaging} />
            <PrimaryButton title="📞 Call" variant="secondary" onPress={callSeller} />
            <PrimaryButton title="🟢 WhatsApp" variant="secondary" onPress={whatsappSeller} />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  image: { width: '100%', height: 220, backgroundColor: colors.lightGreen },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  price: { color: colors.green, fontWeight: '800', fontSize: 22, marginVertical: 4 },
});
