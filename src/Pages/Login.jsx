import React, { useContext, useState } from 'react';
import { Button, Input } from "@heroui/react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { send_data_login } from '../Services/AuthServices';
import { schemaLogin } from '../Schema/SchemaLogin.jsx';
import { Link, useNavigate } from 'react-router-dom';
import { CreateCounter } from '../Context/APPContext.jsx';

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  const { isloading, setisloading } = useContext(CreateCounter);

  const { register, handleSubmit, formState: { errors, touchedFields } } = useForm({
    defaultValues: { email: '', password: '' },
    resolver: zodResolver(schemaLogin),
    mode: 'onBlur'
  });

  async function login(values) {
    setLoading(true);
    const response = await send_data_login(values);

    if (response?.token) {
      localStorage.setItem('token', response.token);
      setisloading(true);
      navigate('/', { replace: true });
    } else {
      setApiError(response?.error || 'Login failed');
    }

    setLoading(false);
  }

  return (
    <div className="rounded-3xl px-10 py-6 shadow-2xl w-full max-w-md">
      <p className="text-2xl text-center font-semibold">Login</p>

      <form onSubmit={handleSubmit(login)} className="flex w-full flex-wrap gap-4 mt-3">
        <Input
          label="Email"
          errorMessage={errors.email?.message}
          isInvalid={Boolean(errors.email && touchedFields.email)}
          {...register('email')}
          type="email"
          variant="bordered"
          id="email"
        />

        <Input
          label="Password"
          errorMessage={errors.password?.message}
          isInvalid={Boolean(errors.password && touchedFields.password)}
          {...register('password')}
          type="password"
          variant="bordered"
          id="password"
        />

        <Button isLoading={loading} className="w-full" type="submit">
          Login
        </Button>

        {apiError && <span className='text-red-500 text-sm'>{apiError}</span>}

        <div>
          If you don’t have an account, <Link className='text-blue-600' to="/register">Sign Up</Link>
        </div>
      </form>
    </div>
  );
}
