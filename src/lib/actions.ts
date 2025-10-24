'use server';

import { z } from 'zod';
import { LoginSchema, RegisterSchema, ForgotPasswordSchema } from './schemas';

export async function login(values: z.infer<typeof LoginSchema>) {
  const validatedFields = LoginSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Invalid fields!' };
  }

  // Simulate API call and latency
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('Logging in with:', validatedFields.data);

  // In a real app, you would handle success/error from your API
  // and potentially set a session cookie on success.
  // For this demo, we'll always succeed.

  return { success: 'Login successful! Redirecting to your dashboard.' };
}

export async function register(values: z.infer<typeof RegisterSchema>) {
  const validatedFields = RegisterSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Invalid fields!' };
  }

  // Simulate API call and latency
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('Registering with:', validatedFields.data);

  return { success: 'Account created! Please log in.' };
}

export async function forgotPassword(values: z.infer<typeof ForgotPasswordSchema>) {
  const validatedFields = ForgotPasswordSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Invalid email!' };
  }

  // Simulate API call and latency
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('Password reset requested for:', validatedFields.data.email);

  return { success: 'Password reset link sent! Check your email.' };
}
