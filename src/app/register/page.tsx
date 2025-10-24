import type { Metadata } from 'next';
import AuthLayout from '@/components/auth/auth-layout';
import { RegisterForm } from '@/components/auth/register-form';

export const metadata: Metadata = {
    title: 'Create an Account | AuthFlow',
    description: 'Sign up for a new AuthFlow account.',
};

export default function RegisterPage() {
    return (
        <AuthLayout>
            <RegisterForm />
        </AuthLayout>
    );
}
