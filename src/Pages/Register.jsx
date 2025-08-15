import React, { useState } from 'react';
import { Button, Input, Select, SelectItem } from "@heroui/react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { send_data } from '../Services/AuthServices';
import { schema } from '../Schema/SchemaSer';
import { Link, useNavigate } from 'react-router-dom';
export default function Register()
 {
  const navigate=useNavigate();
  const [loading, setloading] = useState(false);
  const [Api, setApi] = useState(null);

  const { register, handleSubmit, formState: { errors, touchedFields } } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      gender: '',
      dateOfBirth: ''
    },
    resolver: zodResolver(schema),
    mode:'onBlur',
    isInvalide:'onblur'
  });

  async function signup(values) {
    setloading(true);
     const response=await send_data(values);
     if(response.message)
     {
          navigate('/login')
     }
     else{
      setApi(response.error);
     }
     setloading(false);
     console.log( response);
  }

  return (
    <div className="rounded-3xl px-10 py-6 shadow-2xl w-full max-w-md">
      <p className="text-2xl text-center font-semibold">Register</p>

      <form onSubmit={handleSubmit(signup)} className="flex w-full flex-wrap gap-4 mt-3">
        <Input
          label="Name"
          errorMessage={errors.name?.message}
          isInvalid={Boolean(errors.name && touchedFields.name)}
          {...register('name')}
          type="text"
          variant="bordered"
          id="name"
        />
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
          isInvalid={Boolean(errors.password&&touchedFields.password)}
          {...register('password')}
          type="password"
          variant="bordered"
          id="password"
        />
        <Input
          label="Re-Password"
          errorMessage={errors.rePassword?.message}
          isInvalid={Boolean(errors.rePassword && touchedFields.rePassword)}
          {...register('rePassword')}
          type="password"
          variant="bordered"
          id="rePassword"
        />
        <div className="flex gap-3 w-full">
        <Input 
            errorMessage={errors.dateOfBirth?.message} 
            isInvalid={Boolean(errors.dateOfBirth && touchedFields.dateOfBirth)} 
            label="Date Of Birth" 
            {...register('dateOfBirth')} 
            type="date" 
            variant="bordered" 
            id="dateOfBirth" 
          />

          <Select  errorMessage={errors.gender?.message} 
            isInvalid={Boolean(errors.gender && touchedFields.gender)} 
             label="Gender" placeholder="Select your Gender" variant="bordered" {...register('gender')}>
            <SelectItem key="male">Male</SelectItem>
            <SelectItem key="female">Female</SelectItem>
          </Select>
        </div>

        <Button isLoading={loading} className="w-full" type="submit">
          Register
        </Button>
        {Api&&<span className='text-red-500 text-sm '>{Api}</span>}
                <div>if you have login , <Link className='text-blue-600' to={'/login'}>SignIN</Link></div>
        
      </form>
    </div>
  );
}
