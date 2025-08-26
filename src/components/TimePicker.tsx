import React from 'react';
import TimePicker from 'react-time-picker';
import 'react-time-picker/dist/TimePicker.css';
import { ErrorBoundary } from './ErrorBoundary';

interface TimePickerProps {
  value: string;
  onChange: (time: string) => void;
  className?: string;
}

export const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className = '' }) => {
  return (
    <ErrorBoundary>
      <div className={className} role="application" aria-label="Time picker">
        <TimePicker
          onChange={onChange}
          value={value}
        />
      </div>
    </ErrorBoundary>
  );
};