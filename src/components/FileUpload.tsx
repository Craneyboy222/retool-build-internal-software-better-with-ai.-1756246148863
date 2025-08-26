import React, { useState } from 'react';
import { ErrorBoundary } from './ErrorBoundary';

interface FileUploadProps {
  onUpload: (file: File) => void;
  className?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className = '' }) => {
  const [error, setError] = useState('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUpload(file);
    } else {
      setError('No file selected');
    }
  };

  return (
    <ErrorBoundary>
      <div className={className} role="region" aria-label="File upload">
        <input type="file" onChange={handleFileChange} />
        {error && <div role="alert" aria-live="assertive">{error}</div>}
      </div>
    </ErrorBoundary>
  );
};