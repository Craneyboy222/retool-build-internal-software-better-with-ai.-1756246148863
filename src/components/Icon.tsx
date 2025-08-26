import React from 'react';
import PropTypes from 'prop-types';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = 'currentColor' }) => {
  const iconMap: Record<string, JSX.Element> = {
    close: <path d="M6 18L18 6M6 6l12 12" />,
    // Add more icons as needed
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="2"
      stroke={color}
      width={size}
      height={size}
      aria-hidden="true"
    >
      {iconMap[name] || <path />}
    </svg>
  );
};

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  size: PropTypes.number,
  color: PropTypes.string,
};

export default Icon;
