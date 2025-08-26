import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return (
    <div
      role="separator"
      className={orientation === 'horizontal' ? 'border-t border-gray-300 my-4' : 'border-l h-full border-gray-300 mx-4'}
    />
  );
};

export default Divider;
