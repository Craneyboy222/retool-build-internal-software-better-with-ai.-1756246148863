import React from 'react';
import { NextPage } from 'next';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { registerUser } from '../store/authSlice';
import { Button } from '../components/ui/Button';

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
}

const RegisterPage: NextPage = () => {
  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>();
  const dispatch = useDispatch();

  const onSubmit: SubmitHandler<FormData> = data => {
    dispatch(registerUser(data));
  };

  return (
    <div className="container mx-auto p-4 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="email" className="block mb-1">Email</label>
          <input type="email" id="email" className="w-full border p-2" {...register('email', { required: 'Email is required' })} />
          {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="password" className="block mb-1">Password</label>
          <input type="password" id="password" className="w-full border p-2" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum length is 6' } })} />
          {errors.password && <p className="text-red-500">{errors.password.message}</p>}
        </div>
        <div>
          <label htmlFor="confirmPassword" className="block mb-1">Confirm Password</label>
          <input type="password" id="confirmPassword" className="w-full border p-2" {...register('confirmPassword', { validate: value => value === watch('password') || 'Passwords do not match' })} />
          {errors.confirmPassword && <p className="text-red-500">{errors.confirmPassword.message}</p>}
        </div>
        <Button type="submit">Register</Button>
      </form>
    </div>
  );
};

export default RegisterPage;