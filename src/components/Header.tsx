import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Enterprise App</h1>
      <nav>
        <a href="/" className="mr-4">Home</a>
        <a href="/projects">Projects</a>
      </nav>
    </header>
  );
};

export default Header;