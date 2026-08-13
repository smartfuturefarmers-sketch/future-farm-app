import client from './client';
import { setCache, getCache } from '../utils/cache';

const LIST_CACHE_KEY = 'marketplace_last_list';

export async function getProducts(filters = {}) {
  try {
    const { data } = await client.get('/products', { params: filters });
    await setCache(LIST_CACHE_KEY, data);
    return { ...data, isCached: false };
  } catch (err) {
    const cached = await getCache(LIST_CACHE_KEY);
    if (cached) return { ...cached.value, isCached: true, cachedAt: cached.cachedAt };
    throw err;
  }
}

export async function getCategories() {
  const { data } = await client.get('/products/categories');
  return data;
}

export async function getProduct(id) {
  try {
    const { data } = await client.get(`/products/${id}`);
    await setCache(`product_${id}`, data);
    return { ...data, isCached: false };
  } catch (err) {
    const cached = await getCache(`product_${id}`);
    if (cached) return { ...cached.value, isCached: true, cachedAt: cached.cachedAt };
    throw err;
  }
}

export async function getMyProducts() {
  const { data } = await client.get('/products-mine');
  return data;
}

/** payload: { productType, quantity, price, location, contact, details, imageUri } */
export async function createProduct(payload) {
  const form = new FormData();
  form.append('productType', payload.productType);
  form.append('quantity', payload.quantity);
  form.append('price', payload.price);
  form.append('location', payload.location);
  form.append('contact', payload.contact);
  if (payload.details) form.append('details', payload.details);
  if (payload.imageUri) {
    const filename = payload.imageUri.split('/').pop();
    const match = /\.(\w+)$/.exec(filename || '');
    const type = match ? `image/${match[1]}` : 'image/jpeg';
    form.append('image', { uri: payload.imageUri, name: filename || 'photo.jpg', type });
  }

  const { data } = await client.post('/products', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function deleteProduct(id) {
  const { data } = await client.delete(`/products/${id}`);
  return data;
}
