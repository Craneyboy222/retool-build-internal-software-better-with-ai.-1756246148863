import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div className="flex flex-col mb-4">
      <label className="mb-2 text-gray-700" htmlFor={props.id}>{label}</label>
      <input className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" {...props} />
    </div>
  );
};

export default Input;