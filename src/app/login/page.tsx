import type { Metadata } from 'next';
import AuthLayout from '@/components/auth/auth-layout';
import { LoginForm } from '@/components/auth/login-form';

export const metadata: Metadata = {
    title: 'Login | AuthFlow',
    description: 'Login to your AuthFlow account.',
};

export default function LoginPage() {
    return (
        <AuthLayout>
            <LoginForm />
        </AuthLayout>
    );
}
