import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIX = 'sff_cache_';

/**
 * Store a payload with a timestamp so screens can show
 * "You're offline. Showing your last available information."
 * whenever they fall back to cached data instead of a live API response.
 */
export async function setCache(key, value) {
  try {
    await AsyncStorage.setItem(
      PREFIX + key,
      JSON.stringify({ value, cachedAt: Date.now() })
    );
  } catch (e) {
    // Non-fatal — caching is a nice-to-have, never block the UI on it.
  }
}

export async function getCache(key) {
  try {
    const raw = await AsyncStorage.getItem(PREFIX + key);
    if (!raw) return null;
    return JSON.parse(raw); // { value, cachedAt }
  } catch (e) {
    return null;
  }
}

export async function clearCache(key) {
  try {
    await AsyncStorage.removeItem(PREFIX + key);
  } catch (e) {}
}
