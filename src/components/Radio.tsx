import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

const Radio: React.FC<RadioProps> = ({ label, name, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input type="radio" name={name} className="form-radio h-5 w-5 text-indigo-600" {...props} />
      <label className="ml-2 text-gray-700" htmlFor={props.id}>{label}</label>
    </div>
  );
};

export default Radio;