import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, Pressable, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../../context/AuthContext';
import { updateProfile } from '../../api/profile';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../../theme/colors';

const PROVINCES = [
  ['KZN', 'KwaZulu-Natal'], ['GP', 'Gauteng'], ['WC', 'Western Cape'],
  ['EC', 'Eastern Cape'], ['LP', 'Limpopo'], ['MP', 'Mpumalanga'],
  ['NW', 'North West'], ['FS', 'Free State'], ['NC', 'Northern Cape'],
];

export default function EditProfileScreen({ navigation }) {
  const { user, refresh } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '', phone: user?.phone || '', province: user?.province || '',
    bio: user?.bio || '', whatsapp: user?.whatsapp || '', avatarUri: null,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const pickAvatar = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled) set('avatarUri')(result.assets[0].uri);
  };

  const submit = async () => {
    setError(null);
    setSaving(true);
    try {
      await updateProfile(form);
      await refresh();
      Alert.alert('Saved', 'Your profile has been updated!');
      navigation.goBack();
    } catch (e) {
      setError(e.friendlyMessage || 'Could not save changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.avatarPicker} onPress={pickAvatar}>
        <Image
          source={form.avatarUri ? { uri: form.avatarUri } : user?.avatar_url ? { uri: user.avatar_url } : undefined}
          style={styles.avatar}
        />
        <Text style={typography.small}>Tap to change photo</Text>
      </Pressable>

      <Field label="Full Name" value={form.name} onChangeText={set('name')} />
      <Field label="Phone Number" value={form.phone} onChangeText={set('phone')} keyboardType="phone-pad" />
      <Field label="WhatsApp (optional)" value={form.whatsapp} onChangeText={set('whatsapp')} keyboardType="phone-pad" />
      <Field label="About You (optional)" value={form.bio} onChangeText={set('bio')} multiline />

      <Text style={styles.label}>Province</Text>
      <View style={styles.chipsWrap}>
        {PROVINCES.map(([code, name]) => (
          <Pressable
            key={code}
            style={[styles.chip, form.province === code && styles.chipActive]}
            onPress={() => set('province')(code)}
          >
            <Text style={[styles.chipText, form.province === code && styles.chipTextActive]}>{name}</Text>
          </Pressable>
        ))}
      </View>

      <PrimaryButton title="Save Changes" onPress={submit} loading={saving} />
    </ScrollView>
  );
}

function Field({ label, ...props }) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={[styles.input, props.multiline && { height: 80, textAlignVertical: 'top' }]} placeholderTextColor={colors.muted} {...props} />
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, backgroundColor: colors.background, flexGrow: 1 },
  label: { ...typography.body, fontWeight: '600', marginBottom: spacing.xs, marginTop: spacing.md },
  input: { backgroundColor: colors.white, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 14, fontSize: 16 },
  error: { color: colors.danger, backgroundColor: '#FEE2E2', padding: spacing.sm, borderRadius: radius.sm, marginBottom: spacing.md },
  avatarPicker: { alignItems: 'center', marginBottom: spacing.md },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: colors.lightGreen, marginBottom: spacing.xs },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: radius.full, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, marginRight: 8, marginBottom: 8 },
  chipActive: { backgroundColor: colors.green, borderColor: colors.green },
  chipText: { color: colors.text, fontSize: 13 },
  chipTextActive: { color: colors.white, fontWeight: '700' },
});
