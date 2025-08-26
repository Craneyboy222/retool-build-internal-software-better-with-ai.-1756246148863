import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div>
      <header>
        <h1>Enterprise Tool Builder</h1>
      </header>
      <main>{children}</main>
      <footer>
        <p>&copy; 2025 Enterprise Software Team</p>
      </footer>
    </div>
  );
};

export default Layout;