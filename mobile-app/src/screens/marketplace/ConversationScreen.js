import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { getConversation, sendMessage, pollConversation } from '../../api/conversations';
import { colors, typography, spacing, radius } from '../../theme/colors';

export default function ConversationScreen({ route }) {
  const { id } = route.params;
  const [messages, setMessages] = useState([]);
  const [otherParty, setOtherParty] = useState(null);
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);
  const lastIdRef = useRef(0);

  const load = useCallback(async () => {
    const data = await getConversation(id);
    setOtherParty(data.other_party);
    setMessages(data.messages || []);
    if (data.messages?.length) lastIdRef.current = data.messages[data.messages.length - 1].id;
  }, [id]);

  useEffect(() => { load(); }, [load]);

  // Lightweight polling every 5s while the screen is open — no push
  // infra required for v1, matches spec section 17 (architecture-ready,
  // not over-built).
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const newMessages = await pollConversation(id, lastIdRef.current);
        if (newMessages.length) {
          setMessages((prev) => [...prev, ...newMessages.map(normalise)]);
          lastIdRef.current = newMessages[newMessages.length - 1].id;
        }
      } catch (e) {
        // silent — next poll will retry
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [id]);

  const normalise = (m) => ({ id: m.id, body: m.body, from_me: m.from_me, sender: { name: m.sender } });

  const send = async () => {
    if (!body.trim()) return;
    setSending(true);
    try {
      await sendMessage(id, body.trim());
      setBody('');
      await load();
    } finally {
      setSending(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <Text style={typography.h3}>{otherParty?.name || 'Conversation'}</Text>
      </View>
      <FlatList
        data={messages}
        keyExtractor={(m) => String(m.id)}
        contentContainerStyle={{ padding: spacing.md }}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.from_me ? styles.bubbleMe : styles.bubbleThem]}>
            <Text style={item.from_me ? { color: colors.white } : { color: colors.text }}>{item.body}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Type a message…"
          value={body}
          onChangeText={setBody}
          multiline
        />
        <Pressable style={styles.sendBtn} onPress={send} disabled={sending}>
          <Text style={{ color: colors.white, fontWeight: '700' }}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.white },
  bubble: { maxWidth: '80%', padding: 12, borderRadius: radius.md, marginBottom: 8 },
  bubbleMe: { backgroundColor: colors.green, alignSelf: 'flex-end' },
  bubbleThem: { backgroundColor: colors.lightGreen, alignSelf: 'flex-start' },
  inputRow: { flexDirection: 'row', padding: spacing.sm, backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border, alignItems: 'flex-end' },
  input: { flex: 1, backgroundColor: colors.background, borderRadius: radius.md, padding: 12, marginRight: 8, maxHeight: 100 },
  sendBtn: { backgroundColor: colors.green, paddingHorizontal: 16, paddingVertical: 12, borderRadius: radius.md },
});
