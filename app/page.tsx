'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Trophy,
  Dumbbell,
  Activity,
  Brain,
  Shield,
  TrendingUp,
  BarChart3,
  Calendar,
  Users,
  Video,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export default function Home() {
  const benefits = [
    {
      icon: Dumbbell,
      title: 'Treino Profissional Completo',
      description: 'Acesse exercícios elaborados por especialistas para futebol de campo, futsal e academia. Desenvolva força, técnica e condicionamento físico com planos personalizados.',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500/30',
    },
    {
      icon: BarChart3,
      title: 'Monitoramento de Desempenho',
      description: 'Monitore suas estatísticas diárias, sono e nutrição para otimizar sua recuperação. Acompanhe seu progresso com métricas detalhadas e visualize seu crescimento.',
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500/30',
    },
    {
      icon: Trophy,
      title: 'Análise de Partidas',
      description: 'Registre suas partidas, acompanhe gols e assistências. Visualize o crescimento de seus atributos com gráfico de radar avançado e análise profissional.',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      borderColor: 'border-yellow-500/30',
    },
    {
      icon: Brain,
      title: 'Desenvolvimento Multidisciplinar',
      description: 'Treinos físicos, técnicos, táticos, cognitivos e regenerativos. Desenvolva todas as áreas do seu jogo com metodologias profissionais e científicas.',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
      borderColor: 'border-purple-500/30',
    },
    {
      icon: Shield,
      title: 'Treinos por Posição',
      description: 'Exercícios específicos para sua posição em campo. Aprimore as habilidades essenciais do seu papel com treinamento direcionado e estratégico.',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/20',
      borderColor: 'border-cyan-500/30',
    },
    {
      icon: Users,
      title: 'Acompanhamento Profissional',
      description: 'Receba orientação de profissionais qualificados através de reuniões de acompanhamento e avaliações periódicas do seu desenvolvimento.',
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/20',
      borderColor: 'border-orange-500/30',
    },
  ];

  const features = [
    'Planos de treino semanais personalizados',
    'Biblioteca completa de exercícios em vídeo',
    'Calendário de progresso mensal',
    'Gráfico de radar de atributos',
    'Registro completo de partidas',
    'Monitoramento de sono e nutrição',
    'Dicas profissionais diárias',
    'Suporte para futebol de campo, futsal e society',
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 opacity-50"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_70%)]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center space-y-8">
            {/* Logo/Brand */}
            <div className="flex justify-center mb-8">
              <div className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative flex items-center gap-3 bg-black/40 border border-white/10 px-8 py-4 rounded-2xl backdrop-blur-md">
                  <Trophy className="w-8 h-8 text-primary" />
                  <span className="font-bold text-2xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-secondary">
                    ELITE PRO FUTEBOL
                  </span>
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-white via-primary to-secondary bg-clip-text text-transparent">
                  Eleve seu nível.
                </span>
                <br />
                <span className="text-white">Monitore seu progresso.</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                A plataforma completa para desenvolvimento de jogadores de futebol. 
                Treinos profissionais, monitoramento de desempenho e acompanhamento especializado.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Link href="/register">
                <Button
                  size="lg"
                  className="group text-lg px-8 py-6 shadow-2xl shadow-primary/30 hover:scale-105 transition-transform"
                >
                  Começar Agora
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6"
                onClick={() => {
                  document.getElementById('benefits')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Saiba Mais
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 max-w-4xl mx-auto">
              {[
                { label: 'Exercícios', value: '500+', icon: Dumbbell },
                { label: 'Atletas', value: '1000+', icon: Users },
                { label: 'Treinos', value: '24/7', icon: Activity },
                { label: 'Resultados', value: '100%', icon: TrendingUp },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors"
                >
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 md:py-32 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Por que escolher a{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Elite Pro Futebol?
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Uma plataforma completa que oferece tudo que você precisa para alcançar seu potencial máximo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className={`group relative bg-white/5 border ${benefit.borderColor} rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/10`}
              >
                <div className={`${benefit.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                  <benefit.icon className={`w-7 h-7 ${benefit.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{benefit.title}</h3>
                <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features List Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">
                Tudo que você precisa em{' '}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  um só lugar
                </span>
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed">
                Nossa plataforma integra todas as ferramentas necessárias para o desenvolvimento completo 
                de um jogador profissional, desde treinos físicos até análise de desempenho.
              </p>
              <ul className="space-y-4 pt-4">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Plano Semanal</h3>
                      <p className="text-sm text-gray-400">Treinos organizados por dia</p>
                    </div>
                  </div>
                  <div className="h-px bg-white/10"></div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Análise de Performance</h3>
                      <p className="text-sm text-gray-400">Métricas detalhadas em tempo real</p>
                    </div>
                  </div>
                  <div className="h-px bg-white/10"></div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                      <Video className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Biblioteca de Vídeos</h3>
                      <p className="text-sm text-gray-400">Exercícios em alta qualidade</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">
              Pronto para{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                transformar seu jogo?
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Junte-se a centenas de atletas que já estão elevando seu nível com a Elite Pro Futebol
            </p>
          </div>
          <div className="flex justify-center">
            <Link href="/register">
              <Button
                size="lg"
                className="group text-lg px-12 py-6 shadow-2xl shadow-primary/30 hover:scale-105 transition-transform"
              >
                Comece Agora
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <p className="text-sm text-gray-500">
            Já tem uma conta?{' '}
            <Link href="/login" className="text-primary hover:underline font-medium">
              Faça login
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
