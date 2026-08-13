import { useState, useCallback } from 'react';
import * as Location from 'expo-location';

/**
 * On-demand location only. We NEVER call watchPositionAsync — the app
 * only asks for the current position when the farmer taps "Use My
 * Location" on the Weather screen, and doesn't store exact coordinates
 * beyond that single request/response cycle.
 */
export function useLocation() {
  const [coords, setCoords] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | requesting | granted | denied | error
  const [errorMessage, setErrorMessage] = useState(null);

  const requestLocation = useCallback(async () => {
    setStatus('requesting');
    setErrorMessage(null);
    try {
      const { status: permission } = await Location.requestForegroundPermissionsAsync();
      if (permission !== 'granted') {
        setStatus('denied');
        return null;
      }
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const result = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      };
      setCoords(result);
      setStatus('granted');
      return result;
    } catch (e) {
      setStatus('error');
      setErrorMessage('Could not get your location. Try again or search manually.');
      return null;
    }
  }, []);

  return { coords, status, errorMessage, requestLocation };
}
