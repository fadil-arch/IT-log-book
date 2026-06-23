import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid academic or corporate email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters long.'),
});

export const registerSchema = z.object({
  name: z.string().min(3, 'Full name must be at least 3 characters long.'),
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters long.'),
  password_confirmation: z.string(),
  matric_number: z.string().min(5, 'Matric number is required.'),
  department_id: z.string().min(1, 'Please select your department.'),
  admission_year: z.string().regex(/^\d{4}$/, 'Must be a valid 4-digit year.'),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Passwords do not match.",
  path: ["password_confirmation"],
});

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;