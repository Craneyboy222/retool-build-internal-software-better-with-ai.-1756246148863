import React from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';

interface ChartProps {
  data: ChartData;
  options?: ChartOptions;
  className?: string;
}

export const Chart: React.FC<ChartProps> = ({ data, options, className = '' }) => {
  return (
    <ErrorBoundary>
      <div className={className} aria-label="Data chart">
        <Line data={data} options={options} />
      </div>
    </ErrorBoundary>
  );
};