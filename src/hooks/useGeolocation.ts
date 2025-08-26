import { useState, useEffect } from 'react';

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
}

export const useGeolocation = () => {
  const [state, setState] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    error: null,
  });

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setState(state => ({ ...state, error: 'Geolocation not supported' }));
      return;
    }

    const handleSuccess = (position: GeolocationPosition) => {
      const { latitude, longitude } = position.coords;
      setState({ latitude, longitude, error: null });
    };

    const handleError = (error: GeolocationPositionError) => {
      setState(state => ({ ...state, error: error.message }));
    };

    const watcher = navigator.geolocation.watchPosition(handleSuccess, handleError);

    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  return state;
};