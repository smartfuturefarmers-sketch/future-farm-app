import client, { TOKEN_KEY } from './client';
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function register(payload) {
  const { data } = await client.post('/register', payload);
  await AsyncStorage.setItem(TOKEN_KEY, data.token);
  return data;
}

export async function login(phone, password) {
  const { data } = await client.post('/login', { phone, password });
  await AsyncStorage.setItem(TOKEN_KEY, data.token);
  return data;
}

export async function logout() {
  try {
    await client.post('/logout');
  } finally {
    await AsyncStorage.removeItem(TOKEN_KEY);
  }
}

export async function fetchMe() {
  const { data } = await client.get('/me');
  return data.user;
}

export async function isLoggedIn() {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  return !!token;
}
