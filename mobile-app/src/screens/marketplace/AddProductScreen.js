import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, Pressable, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { getCategories, createProduct } from '../../api/marketplace';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, typography, spacing, radius } from '../../theme/colors';

const PROVINCES = [
  ['KZN', 'KwaZulu-Natal'], ['GP', 'Gauteng'], ['WC', 'Western Cape'],
  ['EC', 'Eastern Cape'], ['LP', 'Limpopo'], ['MP', 'Mpumalanga'],
  ['NW', 'North West'], ['FS', 'Free State'], ['NC', 'Northern Cape'],
];

export default function AddProductScreen({ navigation }) {
  const [productTypes, setProductTypes] = useState([]);
  const [form, setForm] = useState({
    productType: '', quantity: '', price: '', location: '', contact: '', details: '', imageUri: null,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCategories().then((d) => setProductTypes(d.product_types || [])).catch(() => {});
  }, []);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permission needed', 'Allow photo access to add a product image.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.6, // compressed for low-end devices / slow connections
    });
    if (!result.canceled) {
      set('imageUri')(result.assets[0].uri);
    }
  };

  const submit = async () => {
    setError(null);
    if (!form.productType || !form.quantity || !form.price || !form.location || !form.contact) {
      setError('Please fill in all required fields.');
      return;
    }
    setSaving(true);
    try {
      await createProduct(form);
      Alert.alert('Success', 'Your product has been listed successfully!');
      navigation.goBack();
    } catch (e) {
      setError(e.friendlyMessage || 'Could not list your product. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={typography.h1}>Sell Produce</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.imagePicker} onPress={pickImage}>
        {form.imageUri ? (
          <Image source={{ uri: form.imageUri }} style={styles.image} />
        ) : (
          <Text style={typography.small}>📷 Tap to add a product photo</Text>
        )}
      </Pressable>

      <Text style={styles.label}>What are you selling?</Text>
      <View style={styles.chipsWrap}>
        {productTypes.map((type) => (
          <Pressable
            key={type}
            style={[styles.chip, form.productType === type && styles.chipActive]}
            onPress={() => set('productType')(type)}
          >
            <Text style={[styles.chipText, form.productType === type && styles.chipTextActive]}>{type}</Text>
          </Pressable>
        ))}
      </View>

      <Field label="Quantity" placeholder="e.g. 50 kg bags" value={form.quantity} onChangeText={set('quantity')} />
      <Field label="Price" placeholder="e.g. R120 per bag" value={form.price} onChangeText={set('price')} />

      <Text style={styles.label}>Province</Text>
      <View style={styles.chipsWrap}>
        {PROVINCES.map(([code, name]) => (
          <Pressable
            key={code}
            style={[styles.chip, form.location === code && styles.chipActive]}
            onPress={() => set('location')(code)}
          >
            <Text style={[styles.chipText, form.location === code && styles.chipTextActive]}>{name}</Text>
          </Pressable>
        ))}
      </View>

      <Field label="Contact Number" placeholder="0821234567" value={form.contact} onChangeText={set('contact')} keyboardType="phone-pad" />
      <Field label="Details (optional)" placeholder="Anything buyers should know" value={form.details} onChangeText={set('details')} multiline />

      <PrimaryButton title="List Product" onPress={submit} loading={saving} />
    </ScrollView>
  );
}

function Field({ label, ...props }) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={[styles.input, props.multiline && { height: 90, textAlignVertical: 'top' }]} placeholderTextColor={colors.muted} {...props} />
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, backgroundColor: colors.background, flexGrow: 1, paddingBottom: spacing.xl },
  label: { ...typography.body, fontWeight: '600', marginBottom: spacing.xs, marginTop: spacing.md },
  input: { backgroundColor: colors.white, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 14, fontSize: 16 },
  error: { color: colors.danger, backgroundColor: '#FEE2E2', padding: spacing.sm, borderRadius: radius.sm, marginBottom: spacing.md },
  imagePicker: { backgroundColor: colors.white, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, borderStyle: 'dashed', height: 150, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md, overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: radius.full, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, marginRight: 8, marginBottom: 8 },
  chipActive: { backgroundColor: colors.green, borderColor: colors.green },
  chipText: { color: colors.text, fontSize: 13 },
  chipTextActive: { color: colors.white, fontWeight: '700' },
});
