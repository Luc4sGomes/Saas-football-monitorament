'use client';

import { Button } from '@/components/ui/button';
import { Chrome } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();

    const handleLogin = () => {
        // Mock login for now
        console.log("Logging in with Google...");
        // Redirect to payment
        router.push('/payment');
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background text-foreground">
            <div className="w-full max-w-md space-y-8 text-center">
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        Soccer Pro
                    </h1>
                    <p className="text-gray-400">
                        Elevate your game. Monitor your progress.
                    </p>
                </div>

                <div className="p-8 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-semibold">Welcome Back</h2>
                        <p className="text-sm text-gray-400">Sign in to access your training plan</p>
                    </div>

                    <Button
                        onClick={handleLogin}
                        className="w-full"
                        variant="primary"
                    >
                        <Chrome className="w-5 h-5" />
                        Sign in with Google
                    </Button>
                </div>
            </div>
        </div>
    );
}
