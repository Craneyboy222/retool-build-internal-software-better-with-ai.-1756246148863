import React from 'react';
import Navigation from './Navigation';

const Sidebar: React.FC = () => {
  return (
    <aside className="bg-gray-200 w-64 h-full">
      <Navigation />
    </aside>
  );
};

export default Sidebar;