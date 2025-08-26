import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  change: number;
  unit: string;
}

const Metric: React.FC<MetricProps> = ({ label, value, change, unit }) => {
  return (
    <div className="metric bg-white shadow-md rounded p-4">
      <h4 className="text-sm font-medium text-gray-500">{label}</h4>
      <p className="text-2xl font-semibold text-gray-900">{value}{unit}</p>
      <p className={`text-sm ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}>{change}%</p>
    </div>
  );
};

export default Metric;
