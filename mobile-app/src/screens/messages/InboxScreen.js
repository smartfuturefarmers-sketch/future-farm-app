import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, Image, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getInbox } from '../../api/conversations';
import { colors, typography, spacing, radius } from '../../theme/colors';

export default function InboxScreen({ navigation }) {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getInbox();
      setConversations(data);
    } catch (e) {
      setError(e.friendlyMessage || 'Could not load your messages.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  return (
    <View style={styles.container}>
      <Text style={[typography.h1, { padding: spacing.lg, paddingBottom: spacing.sm }]}>Messages</Text>

      {error ? <Text style={[typography.small, { paddingHorizontal: spacing.lg }]}>{error}</Text> : null}

      <FlatList
        data={conversations}
        keyExtractor={(c) => String(c.id)}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => navigation.navigate('Conversation', { id: item.id })}
          >
            <Image
              source={item.other_party?.avatar_url ? { uri: item.other_party.avatar_url } : undefined}
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <View style={styles.rowTop}>
                <Text style={typography.h3} numberOfLines={1}>{item.other_party?.name || 'Farmer'}</Text>
                {item.unread_count > 0 && (
                  <View style={styles.unreadDot}>
                    <Text style={styles.unreadText}>{item.unread_count}</Text>
                  </View>
                )}
              </View>
              <Text style={typography.small} numberOfLines={1}>
                {item.listing?.title ? `Re: ${item.listing.title}` : 'Conversation'}
              </Text>
              {item.last_message?.body ? (
                <Text style={[typography.small, { color: colors.text }]} numberOfLines={1}>
                  {item.last_message.body}
                </Text>
              ) : null}
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          !loading ? (
            <Text style={[typography.small, { textAlign: 'center', marginTop: spacing.xl }]}>
              No messages yet. Start a conversation from a product page in the Marketplace.
            </Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.md, padding: spacing.md, borderWidth: 1, borderColor: colors.border },
  avatar: { width: 48, height: 48, borderRadius: radius.full, backgroundColor: colors.lightGreen, marginRight: spacing.md },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  unreadDot: { backgroundColor: colors.green, borderRadius: radius.full, minWidth: 20, height: 20, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  unreadText: { color: colors.white, fontSize: 11, fontWeight: '700' },
});
