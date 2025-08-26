import React, { useRef, useEffect } from 'react';
import { Loader } from './Loader';
import { ErrorBoundary } from './ErrorBoundary';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

export const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10, className = '' }) => {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (mapRef.current) {
      // Initialize map here using a library like Leaflet or Mapbox
    }
  }, [latitude, longitude, zoom]);

  return (
    <ErrorBoundary>
      <div
        ref={mapRef}
        className={`map-container ${className}`}
        role="region"
        aria-label="Map displaying location"
      >
        <Loader />
      </div>
    </ErrorBoundary>
  );
};