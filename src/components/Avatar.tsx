import React from 'react';
import classNames from 'classnames';

type AvatarProps = {
  src?: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
};

const sizeClasses = {
  small: 'h-8 w-8',
  medium: 'h-10 w-10',
  large: 'h-12 w-12'
};

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium', className }) => {
  return (
    <img
      className={classNames(
        'inline-block rounded-full',
        sizeClasses[size],
        className
      )}
      src={src || '/default-avatar.png'}
      alt={alt}
      aria-label={`Avatar of ${alt}`}
    />
  );
};

export default Avatar;
