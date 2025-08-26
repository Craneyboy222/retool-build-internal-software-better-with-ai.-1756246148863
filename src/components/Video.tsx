import React from 'react';
import { useState } from 'react';
import { Loader } from './Loader';
import { ErrorBoundary } from './ErrorBoundary';

type VideoProps = {
  src: string;
  controls?: boolean;
  className?: string;
};

export const Video: React.FC<VideoProps> = ({ src, controls = true, className = '' }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <ErrorBoundary>
      {!loaded && !error && <Loader />}
      {error ? (
        <div role="alert" aria-live="assertive">Failed to load video</div>
      ) : (
        <video
          src={src}
          controls={controls}
          className={`${className} ${loaded ? '' : 'hidden'}`}
          onCanPlay={() => setLoaded(true)}
          onError={() => setError(true)}
          aria-busy={!loaded}
        />
      )}
    </ErrorBoundary>
  );
};