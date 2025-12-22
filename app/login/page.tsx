'use client';

import { Button } from '@/components/ui/button';
import { Dumbbell, Activity, Trophy } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async () => {
        if (!email || !password) {
            setError('Por favor, preencha todos os campos');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            await login(email, password);
            const userData = JSON.parse(localStorage.getItem('userData') || '{}');

            // Check if user has paid
            if (userData.hasPaid) {
                router.push('/dashboard');
            } else {
                router.push('/payment');
            }
        } catch (err: any) {
            const errorMessage = err.message || 'Login falhou';

            if (errorMessage.includes('Usuário não encontrado')) {
                setError('Nenhuma conta encontrada com este e-mail.');
            } else if (errorMessage.includes('Invalid password')) {
                setError('Senha incorreta, por favor tente novamente.');
            } else {
                setError(errorMessage);
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background text-foreground">
            <div className="w-full max-w-4xl space-y-8 text-center">
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        Elite Pro Futebol
                    </h1>
                    <p className="text-gray-400">
                        Eleve seu nível. Monitore seu progresso.
                    </p>
                </div>

                <div className="max-w-md mx-auto p-8 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-semibold">Bem vindo (a)!</h2>
                        <p className="text-sm text-gray-400">Faça o login para ter acesso ao seu plano de treino</p>
                    </div>

                    <div className="space-y-4">
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-primary transition-colors"
                            required
                        />
                        <input
                            type="password"
                            placeholder="Senha"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-primary transition-colors"
                            required
                        />

                        {error && (
                            <p className="text-red-400 text-sm">{error}</p>
                        )}

                        <Button
                            onClick={handleLogin}
                            className="w-full"
                            variant="primary"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Logando...' : 'Entrar'}
                        </Button>

                        <p className="text-xs text-gray-500 text-center">
                            Não tem uma conta?{' '}
                            <Link href="/register" className="text-primary hover:underline">
                                Cadastre-se aqui
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Benefits Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 text-left">
                    <div className="space-y-2 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-3">
                            <Dumbbell className="w-5 h-5 text-blue-400" />
                        </div>
                        <h3 className="font-bold text-white">Treino Profissional</h3>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            Acesse exercícios elaborados por especialistas para futebol de campo, futsal e academia para aprimorar seu jogo físico e técnico.
                        </p>
                    </div>

                    <div className="space-y-2 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mb-3">
                            <Activity className="w-5 h-5 text-green-400" />
                        </div>
                        <h3 className="font-bold text-white">Monitoramento de desempenho</h3>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            Monitore suas estatísticas diárias, sono e nutrição para otimizar sua recuperação e desempenho em campo.
                        </p>
                    </div>

                    <div className="space-y-2 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center mb-3">
                            <Trophy className="w-5 h-5 text-yellow-400" />
                        </div>
                        <h3 className="font-bold text-white">Análise de partidas</h3>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            Registre suas partidas, acompanhe gols e assistências e visualize o crescimento de seus atributos com nosso gráfico de radar avançado.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
