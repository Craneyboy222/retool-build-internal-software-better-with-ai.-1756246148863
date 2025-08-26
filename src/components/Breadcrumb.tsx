import React from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';

type BreadcrumbItem = {
  label: string;
  path: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  className?: string;
};

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className }) => {
  return (
    <nav aria-label="Breadcrumb" className={classNames('flex', className)}>
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        {items.map((item, index) => (
          <li key={index} className="inline-flex items-center">
            {index !== 0 && <span className="mx-2">/</span>}
            <Link
              to={item.path}
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
              aria-current={index === items.length - 1 ? 'page' : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
