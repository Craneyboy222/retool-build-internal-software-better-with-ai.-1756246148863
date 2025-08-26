import { useState } from 'react';

type ValidatorFunction = (value: string) => string | null;

export const useValidation = (validators: ValidatorFunction[]) => {
  const [errors, setErrors] = useState<string[]>([]);

  const validate = (value: string) => {
    const errorMessages = validators.map(validate => validate(value)).filter(error => error !== null);
    setErrors(errorMessages);
    return errorMessages.length === 0;
  };

  return { errors, validate };
};