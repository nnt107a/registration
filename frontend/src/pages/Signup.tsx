import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { registerUser } from '../api/user';

type FormData = {
  email: string;
  password: string;
};

export default function Signup() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const mutation = useMutation({
    mutationFn: (data: FormData) => registerUser(data),
  });

  async function onSubmit(data: FormData) {
    mutation.mutate(data);
  }

  return (
    <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label className="block mb-2">Email</label>
        <input className="w-full border p-2 rounded mb-2" {...register('email', { required: 'Email is required' })} />
        {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}

        <label className="block mt-4 mb-2">Password</label>
        <input type="password" className="w-full border p-2 rounded mb-2" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })} />
        {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}

        <button type="submit" className="mt-4 w-full bg-blue-600 text-white py-2 rounded" disabled={(mutation as any).isLoading}>
          {(mutation as any).isLoading ? 'Registering...' : 'Create account'}
        </button>

        {(mutation as any).isError && <p className="text-red-600 mt-2">{(mutation as any).error?.response?.data?.message || (mutation as any).error?.message || 'Error'}</p>}
        {(mutation as any).isSuccess && <p className="text-green-600 mt-2">Registered successfully</p>}
      </form>
    </div>
  );
}
