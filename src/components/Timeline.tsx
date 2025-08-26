import React from 'react';

interface TimelineItem {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <div key={index} className="mb-8 flex flex-col">
          <div className="flex items-center">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-500 rounded-full" />
            <div className="ml-4">
              <h4 className="text-lg font-semibold">{item.title}</h4>
              <p className="text-gray-600">{item.date}</p>
            </div>
          </div>
          <div className="ml-14">
            <p className="text-gray-700">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
