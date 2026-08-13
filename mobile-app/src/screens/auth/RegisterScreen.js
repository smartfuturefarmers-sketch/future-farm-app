import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../../theme/colors';

const PROVINCES = [
  ['KZN', 'KwaZulu-Natal'], ['GP', 'Gauteng'], ['WC', 'Western Cape'],
  ['EC', 'Eastern Cape'], ['LP', 'Limpopo'], ['MP', 'Mpumalanga'],
  ['NW', 'North West'], ['FS', 'Free State'], ['NC', 'Northern Cape'],
];

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: '', phone: '', province: '', role: 'buyer', password: '', password_confirmation: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const submit = async () => {
    setError(null);
    if (!form.province) {
      setError('Please select your province.');
      return;
    }
    setLoading(true);
    try {
      await register(form);
    } catch (e) {
      setError(e.friendlyMessage || 'Could not register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={typography.h1}>Create Account</Text>
      <Text style={[typography.body, { color: colors.muted, marginBottom: spacing.lg }]}>
        Join SmartFutureFarmers
      </Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Field label="Full Name" value={form.name} onChangeText={set('name')} placeholder="Your full name" />
      <Field label="Phone Number" value={form.phone} onChangeText={set('phone')} placeholder="0821234567" keyboardType="phone-pad" />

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

      <Text style={styles.label}>I want to...</Text>
      <View style={styles.roleRow}>
        <Pressable
          style={[styles.roleBtn, form.role === 'seller' && styles.roleBtnActive]}
          onPress={() => set('role')('seller')}
        >
          <Text style={[styles.roleText, form.role === 'seller' && styles.roleTextActive]}>🌾 Sell Produce</Text>
        </Pressable>
        <Pressable
          style={[styles.roleBtn, form.role === 'buyer' && styles.roleBtnActive]}
          onPress={() => set('role')('buyer')}
        >
          <Text style={[styles.roleText, form.role === 'buyer' && styles.roleTextActive]}>🛒 Buy Produce</Text>
        </Pressable>
      </View>

      <Field label="Create a PIN / Password" value={form.password} onChangeText={set('password')} placeholder="At least 4 characters" secureTextEntry />
      <Field label="Confirm PIN / Password" value={form.password_confirmation} onChangeText={set('password_confirmation')} placeholder="Re-enter your PIN" secureTextEntry />

      <PrimaryButton title="Register" onPress={submit} loading={loading} />

      <Text style={styles.switchText}>
        Already have an account?{' '}
        <Text style={styles.link} onPress={() => navigation.navigate('Login')}>Log In</Text>
      </Text>
    </ScrollView>
  );
}

function Field({ label, ...props }) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} placeholderTextColor={colors.muted} {...props} />
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, backgroundColor: colors.background, flexGrow: 1 },
  label: { ...typography.body, fontWeight: '600', marginBottom: spacing.xs, marginTop: spacing.md },
  input: {
    backgroundColor: colors.white, borderRadius: radius.md, borderWidth: 1,
    borderColor: colors.border, padding: 14, fontSize: 16,
  },
  error: { color: colors.danger, backgroundColor: '#FEE2E2', padding: spacing.sm, borderRadius: radius.sm, marginBottom: spacing.md },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: radius.full, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, marginRight: 8, marginBottom: 8 },
  chipActive: { backgroundColor: colors.green, borderColor: colors.green },
  chipText: { color: colors.text, fontSize: 13 },
  chipTextActive: { color: colors.white, fontWeight: '700' },
  roleRow: { flexDirection: 'row', gap: 10 },
  roleBtn: { flex: 1, padding: 16, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, alignItems: 'center', marginRight: 10 },
  roleBtnActive: { backgroundColor: colors.lightGreen, borderColor: colors.green },
  roleText: { color: colors.text, fontWeight: '600' },
  roleTextActive: { color: colors.primaryGreen },
  switchText: { textAlign: 'center', marginTop: spacing.lg, marginBottom: spacing.xl, color: colors.muted },
  link: { color: colors.green, fontWeight: '700' },
});
