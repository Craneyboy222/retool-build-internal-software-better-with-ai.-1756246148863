import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string; }[];
}

const Select: React.FC<SelectProps> = ({ label, options, ...props }) => {
  return (
    <div className="flex flex-col mb-4">
      <label className="mb-2 text-gray-700" htmlFor={props.id}>{label}</label>
      <select className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
};

export default Select;