import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input type="checkbox" className="form-checkbox h-5 w-5 text-indigo-600" {...props} />
      <label className="ml-2 text-gray-700" htmlFor={props.id}>{label}</label>
    </div>
  );
};

export default Checkbox;