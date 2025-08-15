import * as z from 'zod';
export  const schema = z.object({
    name: z.string()
      .nonempty('Name is required')
      .min(3, 'At least 3 characters')
      .max(20, 'Max 20 characters'),
    email: z.string()
      .nonempty('Email is required')
      .min(4, 'At least 4 characters')
      .max(50, 'Max 50 characters')
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email is not valid'),
    password: z.string()
      .nonempty('Password is required')
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/, 'Password must contain upper, lower, number, special char, and be at least 8 characters'),
    rePassword: z.string().nonempty('Re-password is required'),
     gender: z.enum(['male', 'female'], { message: 'Gender is required' }),
    dateOfBirth: z.coerce.date('date is required')
  .refine(value => {
    const birthYear = value.getFullYear();
    const currentYear = new Date().getFullYear();
    return (currentYear - birthYear) > 18;
  }, { message: 'You must be older than 18' })

  }).refine((data) => data.password === data.rePassword, {
    path: ['rePassword'],
    message: 'Passwords do not match'
  });
