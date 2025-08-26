import React from 'react';

const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main Navigation" className="bg-gray-100 p-4">
      <ul className="space-y-2">
        <li><a href="/" className="text-blue-500">Home</a></li>
        <li><a href="/projects" className="text-blue-500">Projects</a></li>
        <li><a href="/connections" className="text-blue-500">Connections</a></li>
        <li><a href="/ai-tools" className="text-blue-500">AI Tools</a></li>
      </ul>
    </nav>
  );
};

export default Navigation;