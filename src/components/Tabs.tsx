import React, { useState } from 'react';
import classNames from 'classnames';

type TabProps = {
  label: string;
  children: React.ReactNode;
};

type TabsProps = {
  children: React.ReactNode;
  className?: string;
};

const Tab: React.FC<TabProps> = ({ label, children }) => {
  return <>{children}</>;
};

const Tabs: React.FC<TabsProps> = ({ children, className }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const tabs = React.Children.toArray(children) as React.ReactElement<TabProps>[];

  return (
    <div className={classNames('w-full', className)}>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={classNames(
                'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm',
                {
                  'border-indigo-500 text-indigo-600': index === activeIndex,
                  'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300':
                    index !== activeIndex
                }
              )}
              onClick={() => setActiveIndex(index)}
              role="tab"
              aria-selected={index === activeIndex}
            >
              {tab.props.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-2">
        {tabs[activeIndex]}
      </div>
    </div>
  );
};

export { Tabs, Tab };
