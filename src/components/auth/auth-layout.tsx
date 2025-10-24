import Image from 'next/image';
import Link from 'next/link';
import { Lock } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type AuthLayoutProps = {
    children: React.ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
    const authBg = PlaceHolderImages.find(p => p.id === 'auth-background');

    return (
        <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
            <div className="hidden bg-muted lg:block relative">
                {authBg && (
                     <Image
                        src={authBg.imageUrl}
                        alt={authBg.description}
                        data-ai-hint={authBg.imageHint}
                        fill
                        className="object-cover"
                        priority
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/50 to-transparent" />
                <div className="relative h-full flex flex-col justify-between p-10 text-white">
                    <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary-foreground">
                        <Lock className="h-8 w-8" />
                        <span>AuthFlow</span>
                    </Link>
                    <div className="text-lg">
                        <blockquote className="space-y-2">
                            <p className="font-semibold text-primary-foreground">"The most secure and seamless authentication experience. Our platform ensures your data is safe while providing a frictionless login process."</p>
                            <footer className="text-sm text-primary-foreground/80">The AuthFlow Team</footer>
                        </blockquote>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-center py-12 px-4 sm:px-0">
                <div className="mx-auto grid w-full max-w-[380px] gap-6">
                    {children}
                </div>
            </div>
        </div>
    );
}
