import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { ErrorBoundary } from './ErrorBoundary';

interface DatePickerProps {
  selected: Date | null;
  onChange: (date: Date | null) => void;
  className?: string;
}

export const CustomDatePicker: React.FC<DatePickerProps> = ({ selected, onChange, className = '' }) => {
  return (
    <ErrorBoundary>
      <div className={className} role="application" aria-label="Date picker">
        <DatePicker
          selected={selected}
          onChange={onChange}
          dateFormat="MMMM d, yyyy"
        />
      </div>
    </ErrorBoundary>
  );
};