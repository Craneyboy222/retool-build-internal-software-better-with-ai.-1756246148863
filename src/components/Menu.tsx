import React from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';

type MenuItem = {
  label: string;
  path: string;
};

type MenuProps = {
  items: MenuItem[];
  className?: string;
};

const Menu: React.FC<MenuProps> = ({ items, className }) => {
  return (
    <ul className={classNames('menu', className)} role="menu">
      {items.map((item, index) => (
        <li key={index} role="menuitem">
          <Link
            to={item.path}
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            aria-label={`Navigate to ${item.label}`}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Menu;
