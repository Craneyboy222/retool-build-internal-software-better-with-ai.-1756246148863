import React from 'react';
import { useState } from 'react';
import { Loader } from './Loader';
import { ErrorBoundary } from './ErrorBoundary';

type ImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export const Image: React.FC<ImageProps> = ({ src, alt, className = '' }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <ErrorBoundary>
      {!loaded && !error && <Loader />}
      {error ? (
        <div role="alert" aria-live="assertive">Failed to load image</div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={`w-full h-auto ${className} ${loaded ? '' : 'hidden'}`}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          aria-busy={!loaded}
        />
      )}
    </ErrorBoundary>
  );
};