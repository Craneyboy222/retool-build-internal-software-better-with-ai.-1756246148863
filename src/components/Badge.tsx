import React from 'react';
import classNames from 'classnames';

type BadgeProps = {
  label: string;
  color?: string;
  className?: string;
};

const Badge: React.FC<BadgeProps> = ({ label, color = 'blue', className }) => {
  return (
    <span
      className={classNames(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        `bg-${color}-100 text-${color}-800`,
        className
      )}
      aria-label={`Badge: ${label}`}
    >
      {label}
    </span>
  );
};

export default Badge;
