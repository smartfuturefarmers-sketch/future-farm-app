import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

// Configurable API base URL — set via EXPO_PUBLIC_API_BASE_URL (.env) or
// app.json -> expo.extra.apiBaseUrl. Never hardcode the production domain.
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL ||
  Constants.expoConfig?.extra?.apiBaseUrl ||
  'http://localhost:8000/api';

export const TOKEN_KEY = 'sff_auth_token';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { Accept: 'application/json' },
});

client.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalises Laravel validation error responses (422) into a flat message
// so screens can show one friendly line instead of parsing `errors: {}`.
client.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error?.response?.data;
    let message = data?.message || 'Something went wrong. Please try again.';
    if (data?.errors) {
      const firstField = Object.values(data.errors)[0];
      if (Array.isArray(firstField) && firstField.length) {
        message = firstField[0];
      }
    }
    if (!error?.response) {
      message = 'You appear to be offline. Please check your connection.';
    }
    return Promise.reject({ ...error, friendlyMessage: message });
  }
);

export default client;
