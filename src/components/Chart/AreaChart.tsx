import React from 'react';
import { ResponsiveAreaBump } from '@nivo/bump';
import 'tailwindcss/tailwind.css';

type AreaChartData = {
  id: string;
  data: { x: number | string; y: number }[];
};

type AreaChartProps = {
  data: AreaChartData[];
  height?: number;
  width?: number;
  ariaLabel?: string;
};

const AreaChart: React.FC<AreaChartProps> = ({ data, height = 400, width = 600, ariaLabel = 'Area Chart' }) => {
  return (
    <div
      role="graphics-document"
      aria-label={ariaLabel}
      className="flex justify-center items-center"
      style={{ height, width }}
    >
      <ResponsiveAreaBump
        data={data}
        margin={{ top: 40, right: 100, bottom: 40, left: 100 }}
        spacing={8}
        colors={{ scheme: 'nivo' }}
        blendMode="multiply"
        animate={true}
        motionConfig="wobbly"
        startLabel={(e) => e.id}
        endLabel={(e) => e.id}
        axisTop={null}
        axisRight={null}
        axisBottom={null}
        axisLeft={null}
      />
    </div>
  );
};

export default AreaChart;
