import React from 'react';
import classNames from 'classnames';

type TooltipProps = {
  text: string;
  children: React.ReactNode;
  className?: string;
};

const Tooltip: React.FC<TooltipProps> = ({ text, children, className }) => {
  return (
    <div className={classNames('relative group', className)}>
      {children}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block">
        <div className="bg-black text-white text-xs rounded py-1 px-2 text-center">
          {text}
          <svg
            className="absolute text-black h-2 w-full left-0 top-full"
            x="0px"
            y="0px"
            viewBox="0 0 255 255"
            xmlSpace="preserve"
            fill="currentColor"
          >
            <polygon className="fill-current" points="0,0 127.5,127.5 255,0" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Tooltip;
