# ⚽ Elite Pro Futebol

Uma plataforma completa de desenvolvimento e monitoramento para jogadores de futebol, oferecendo treinos profissionais, análise de desempenho e acompanhamento especializado.

## 📋 Sobre o Projeto

O **Elite Pro Futebol** é uma plataforma web moderna desenvolvida para atletas que buscam elevar seu nível de jogo através de treinamento estruturado, monitoramento de desempenho e análise detalhada de progresso. A plataforma oferece uma experiência completa que integra exercícios profissionais, acompanhamento nutricional, análise de partidas e muito mais.

### 🎯 Propósito

O objetivo principal da plataforma é fornecer uma solução integrada para o desenvolvimento completo de jogadores de futebol, cobrindo desde aspectos físicos e técnicos até análise tática e cognitiva. Com isso, atletas podem:

- Acessar planos de treino personalizados e profissionais
- Monitorar seu desempenho e progresso ao longo do tempo
- Receber orientação especializada
- Acompanhar métricas importantes como sono, nutrição e estatísticas de partidas
- Desenvolver todas as áreas do jogo de forma estruturada

## ✨ Funcionalidades Principais

### 🏋️ Treinamento Profissional
- **Biblioteca Completa de Exercícios**: Acesso a centenas de exercícios em vídeo para diferentes modalidades
- **Múltiplas Categorias de Treino**:
  - Físico (força, velocidade e condicionamento)
  - Técnico (controle de bola, passes e dribles)
  - Tático (inteligência de jogo e posicionamento)
  - Cognitivo (tempo de reação e tomada de decisão)
  - Regenerativo (recuperação e prevenção de lesões)
  - Posição (exercícios específicos por posição em campo)
- **Modalidades**: Futebol de campo, Futsal, Society e Academia
- **Planos Semanais Personalizados**: Treinos organizados por dia da semana

### 📊 Monitoramento de Desempenho
- **Gráfico de Radar de Atributos**: Visualização completa do desenvolvimento de habilidades
- **Estatísticas de Partidas**: Registro de gols, assistências e desempenho
- **Calendário de Progresso Mensal**: Acompanhamento visual do cumprimento de treinos
- **Monitoramento de Sono**: Registro e acompanhamento de horas dormidas
- **Registro Nutricional**: Controle de refeições diárias (café da manhã, almoço, lanche e jantar)

### 👥 Acompanhamento Profissional
- **Reuniões de Acompanhamento**: Agendamento e participação em avaliações periódicas
- **Perfil do Atleta**: Dashboard completo com informações pessoais e estatísticas
- **Dicas Profissionais Diárias**: Conteúdo educacional para melhoria contínua

### 💳 Sistema de Pagamento
- Integração com Stripe para processamento de pagamentos
- Controle de acesso baseado em status de pagamento

## 🛠️ Tecnologias Utilizadas

### Frontend
- **Next.js 16.0.3** - Framework React para produção
- **React 19.2.0** - Biblioteca JavaScript para interfaces de usuário
- **TypeScript 5** - Tipagem estática para JavaScript
- **Tailwind CSS 4** - Framework CSS utility-first
- **Lucide React** - Biblioteca de ícones modernos

### Autenticação e Backend
- **Firebase 12.6.0** - Plataforma para autenticação e serviços backend
- **API REST** - Integração com backend customizado (localhost:8080)

### Pagamentos
- **Stripe 20.0.0** - Processamento de pagamentos online

### Ferramentas de Desenvolvimento
- **ESLint** - Linter para JavaScript/TypeScript
- **PostCSS** - Processador de CSS
- **Google Fonts (Outfit)** - Tipografia personalizada

## 📁 Estrutura do Projeto

```
sistema/
├── app/                          # Diretório principal da aplicação (App Router)
│   ├── context/                  # Context API
│   │   └── AuthContext.tsx      # Gerenciamento de autenticação
│   ├── services/                 # Serviços e APIs
│   │   └── api.ts               # Cliente API REST
│   ├── dashboard/                # Dashboard principal do atleta
│   │   └── page.tsx
│   ├── login/                    # Página de login
│   │   └── page.tsx
│   ├── register/                 # Página de cadastro
│   │   └── page.tsx
│   ├── payment/                  # Página de pagamento
│   │   └── page.tsx
│   ├── meeting/                  # Página de reuniões
│   │   └── page.tsx
│   ├── training/                 # Biblioteca de treinos
│   │   ├── fisico/
│   │   ├── tecnico/
│   │   ├── tatico/
│   │   ├── cognitivo/
│   │   ├── regenerativo/
│   │   ├── posicao/
│   │   ├── futsal/
│   │   ├── campo/
│   │   ├── society/
│   │   └── academia/
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Layout raiz
│   └── globals.css               # Estilos globais
├── components/                   # Componentes reutilizáveis
│   ├── ui/                       # Componentes de UI
│   │   └── button.tsx
│   ├── AttributeRadarChart.tsx   # Gráfico de radar de atributos
│   └── MatchLog.tsx              # Componente de registro de partidas
├── public/                       # Arquivos estáticos
├── package.json                  # Dependências do projeto
├── tsconfig.json                 # Configuração TypeScript
├── next.config.ts                # Configuração Next.js
└── README.md                     # Este arquivo
```

## 🚀 Como Começar

### Pré-requisitos

- Node.js 18+ instalado
- npm, yarn, pnpm ou bun
- Backend API rodando em `http://localhost:8080` (opcional para desenvolvimento)

### Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd sistema
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. Configure as variáveis de ambiente (se necessário):
```bash
# Crie um arquivo .env.local na raiz do projeto
# Adicione suas variáveis de ambiente aqui
```

4. Execute o servidor de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

5. Abra [http://localhost:3000](http://localhost:3000) no seu navegador

### Build para Produção

```bash
npm run build
npm start
```

## 📱 Principais Telas

### Landing Page (`/`)
- Apresentação da plataforma
- Destaque de benefícios e funcionalidades
- Call-to-action para cadastro/login

### Dashboard (`/dashboard`)
- Visão geral do progresso do atleta
- Plano de treinos da semana
- Calendário de progresso mensal
- Monitoramento de sono e nutrição
- Gráfico de radar de atributos
- Registro de partidas
- Biblioteca de treinos por categoria

### Treinos (`/training/*`)
- Biblioteca completa de exercícios por categoria
- Vídeos e instruções detalhadas
- Organização por modalidade (campo, futsal, society, academia)

### Autenticação (`/login`, `/register`)
- Sistema completo de cadastro e login
- Integração com backend para autenticação

### Pagamento (`/payment`)
- Integração com Stripe
- Processamento seguro de pagamentos

## 🔐 Autenticação

A plataforma utiliza Firebase Authentication junto com um backend customizado para gerenciar usuários. O sistema inclui:

- Registro de novos usuários
- Login com email e senha
- Persistência de sessão via localStorage
- Controle de acesso baseado em status de pagamento
- Context API para gerenciamento global de estado de autenticação

## 📈 Funcionalidades Avançadas

### Calendário de Progresso
- Visualização mensal do cumprimento de treinos
- Sistema de cores:
  - 🟢 Verde: Todos os treinos completos
  - 🟡 Amarelo: Metade ou mais dos treinos completos
  - 🔴 Vermelho: Abaixo da metade dos treinos completos

### Análise de Performance
- Gráfico de radar interativo mostrando atributos do jogador
- Registro completo de partidas com gols e assistências
- Acompanhamento histórico de desempenho

### Personalização
- Perfil completo do atleta
- Planos de treino personalizados por posição
- Dicas profissionais adaptadas

## 🔄 API Integration

A aplicação se comunica com um backend REST API localizado em `http://localhost:8080/api`. Os principais endpoints incluem:

- `POST /users/register` - Registro de usuário
- `POST /users/login` - Autenticação
- `GET /users/:id/workouts` - Buscar treinos do usuário
- `PUT /users/:id/payment` - Marcar usuário como pago
- `GET /users/email/:email` - Buscar usuário por email

## 🎨 Design e UX

A plataforma foi desenvolvida com foco em:

- **Design Moderno**: Interface limpa e profissional com tema escuro
- **Responsividade**: Funcionalidade completa em dispositivos móveis e desktop
- **Experiência do Usuário**: Navegação intuitiva e feedback visual claro
- **Acessibilidade**: Componentes acessíveis e bem estruturados
- **Performance**: Otimizações para carregamento rápido

## 📝 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Cria build de produção
npm start        # Inicia servidor de produção
npm run lint     # Executa o linter ESLint
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é privado. Todos os direitos reservados.

## 👨‍💻 Desenvolvimento

### Tecnologias Principais
- Next.js para estrutura da aplicação
- TypeScript para type safety
- Tailwind CSS para estilização
- React Hooks para gerenciamento de estado
- Context API para estado global

### Boas Práticas Implementadas
- Componentização reutilizável
- TypeScript para tipagem forte
- Gerenciamento de estado local e global
- Integração com APIs externas
- Armazenamento local para persistência
- Tratamento de erros
- Validação de formulários

## 🔮 Próximos Passos

Funcionalidades planejadas para futuras versões:

- [ ] Notificações push
- [ ] Aplicativo mobile
- [ ] Integração com wearables
- [ ] Análise avançada com IA
- [ ] Comunidade de atletas
- [ ] Sistema de conquistas
- [ ] Vídeos interativos de treino
- [ ] Comparação de performance com outros atletas

---

Desenvolvido com ❤️ para elevar o nível dos jogadores brasileiros.
