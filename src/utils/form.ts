import { useState } from 'react';

export function useForm(initialState: Record<string, any>) {
  const [formState, setFormState] = useState(initialState);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setFormState({ ...formState, [event.target.name]: event.target.value });
  }

  return { formState, handleChange };
}