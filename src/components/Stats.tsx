import React from 'react';

interface StatsProps {
  title: string;
  value: number | string;
  description: string;
}

const Stats: React.FC<StatsProps> = ({ title, value, description }) => {
  return (
    <div className="stat bg-white shadow-md rounded p-4">
      <h4 className="text-sm font-medium text-gray-500">{title}</h4>
      <p className="text-2xl font-semibold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
};

export default Stats;
