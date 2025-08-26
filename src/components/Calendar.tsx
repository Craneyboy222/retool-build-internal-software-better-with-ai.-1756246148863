import React from 'react';
import { Calendar as ReactCalendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { ErrorBoundary } from './ErrorBoundary';

interface CalendarProps {
  value: Date;
  onChange: (date: Date) => void;
  className?: string;
}

export const Calendar: React.FC<CalendarProps> = ({ value, onChange, className = '' }) => {
  return (
    <ErrorBoundary>
      <div className={className} role="application" aria-label="Calendar widget">
        <ReactCalendar
          onChange={onChange}
          value={value}
        />
      </div>
    </ErrorBoundary>
  );
};