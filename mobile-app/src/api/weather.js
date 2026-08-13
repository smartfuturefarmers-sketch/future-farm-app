import client from './client';
import { setCache, getCache } from '../utils/cache';

const CACHE_KEY = 'weather_last';

/**
 * Fetches weather by GPS coords or province code. On network failure,
 * falls back to the last cached response and flags it as cached so the
 * screen can show "You're offline. Showing your last available information."
 */
export async function getWeather({ lat, lon, province } = {}) {
  try {
    const params = {};
    if (lat != null && lon != null) {
      params.lat = lat;
      params.lon = lon;
    } else if (province) {
      params.province = province;
    }
    const { data } = await client.get('/weather', { params });
    await setCache(CACHE_KEY, data);
    return { ...data, isCached: false };
  } catch (err) {
    const cached = await getCache(CACHE_KEY);
    if (cached) {
      return { ...cached.value, isCached: true, cachedAt: cached.cachedAt };
    }
    throw err;
  }
}

export async function getProvinces() {
  const { data } = await client.get('/weather/provinces');
  return data;
}
