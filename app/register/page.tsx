'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import Link from 'next/link';

export default function RegisterPage() {
    const router = useRouter();
    const { register } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const [position, setPosition] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleRegister = async () => {
        // Validation
        if (!email || !password || !confirmPassword || !name || !position) {
            setError('Por favor, preencha todos os campos');
            return;
        }

        if (password.length < 6) {
            setError('A senha deve conter no mínimo 6 caracteres!');
            return;
        }

        if (password !== confirmPassword) {
            setError('Senhas não coincidem!');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            await register(email, password, name, position);
            // Redirect to payment after successful registration
            router.push('/payment');
        } catch (err: any) {
            const errorMessage = err.message || 'Registro Falhou!';

            if (errorMessage.includes('Essa conta já está cadastrada!')) {
                setError('Esse e-mail já está cadastro, por favor logue-se.');
            } else {
                setError(errorMessage);
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background text-foreground">
            <div className="w-full max-w-md space-y-8 text-center">
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold tracking-tighter bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        Criar uma conta
                    </h1>
                    <p className="text-gray-400">
                        Junte-se a Elite Pro Futebol Pro e comece sua jornada.
                    </p>
                </div>

                <div className="p-8 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm space-y-6">
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Nome completo"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-primary transition-colors"
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-primary transition-colors"
                        />

                        <select
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-primary transition-colors"
                        >
                            <option value="">Selecione uma posição</option>
                            <option value="Goleiro">Goleiro</option>
                            <option value="Lateral">Lateral</option>
                            <option value="Zagueiro">Zagueiro</option>
                            <option value="ZagueroE">Zagueiro Esquerdo</option>
                            <option value="Volante">Volante</option>
                            <option value="MeioCampo">Meio Campo</option>
                            <option value="Atacante">Atacante</option>
                            <option value="Ala">Ala</option>
                            <option value="Fixo">Fixo</option>
                            <option value="Pivo">Pivô</option>
                        </select>

                        <input
                            type="password"
                            placeholder="Senha (mínimo 6 caracteres)"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-primary transition-colors"
                        />

                        <input
                            type="password"
                            placeholder="Confirmar Senha"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleRegister()}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-primary transition-colors"
                        />

                        {error && (
                            <p className="text-red-400 text-sm">{error}</p>
                        )}

                        <Button
                            onClick={handleRegister}
                            className="w-full"
                            variant="primary"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Criando conta...' : 'Criar conta'}
                        </Button>

                        <p className="text-xs text-gray-500 text-center">
                            Já tem uma conta?{' '}
                            <Link href="/login" className="text-primary hover:underline">
                                Logue-se aqui
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
