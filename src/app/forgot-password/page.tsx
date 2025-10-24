import type { Metadata } from 'next';
import AuthLayout from '@/components/auth/auth-layout';
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';

export const metadata: Metadata = {
    title: 'Reset Password | AuthFlow',
    description: 'Request a password reset for your AuthFlow account.',
};

export default function ForgotPasswordPage() {
    return (
        <AuthLayout>
            <ForgotPasswordForm />
        </AuthLayout>
    );
}
