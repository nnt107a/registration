import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { loginUser } from '../api/user';

type FormData = { email: string; password: string };

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const mutation = useMutation({
    mutationFn: (data: FormData) => loginUser(data),
  });

  async function onSubmit(data: FormData) {
    mutation.mutate(data);
  }

  return (
    <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label className="block mb-2">Email</label>
        <input className="w-full border p-2 rounded mb-2" {...register('email', { required: 'Email is required' })} />
        {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}

        <label className="block mt-4 mb-2">Password</label>
        <input type="password" className="w-full border p-2 rounded mb-2" {...register('password', { required: 'Password is required' })} />
        {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}

        <button type="submit" className="mt-4 w-full bg-green-600 text-white py-2 rounded" disabled={(mutation as any).isLoading}>
          {(mutation as any).isLoading ? 'Checking...' : 'Login'}
        </button>

        {(mutation as any).isError && <p className="text-red-600 mt-2">{(mutation.error as any)?.response?.data?.message || (mutation.error as any)?.message || 'Error'}</p>}
        {(mutation as any).isSuccess && <p className="text-green-600 mt-2">Login successful</p>}
      </form>
    </div>
  );
}
