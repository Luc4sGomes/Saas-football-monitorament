"use client";

import {
  Activity,
  Brain,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronRight,
  Dumbbell,
  Footprints,
  Goal,
  Moon,
  Save,
  Shield,
  Trophy,
  User,
  Utensils,
  Zap,
  X,
  Lightbulb,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import AttributeRadarChart from "@/components/AttributeRadarChart";
import MatchLog from "@/components/MatchLog";
import { api, Workout } from "@/app/services/api";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const { user, email, logout, isLoading: authLoading } = useAuth();
  const [weeklyPlan, setWeeklyPlan] = useState<Workout[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [sleepHours, setSleepHours] = useState("");
  const [meals, setMeals] = useState({
    breakfast: "",
    lunch: "",
    snack: "",
    dinner: "",
  });
  const [calendarHistory, setCalendarHistory] = useState<
    Record<string, "green" | "yellow" | "red">
  >({});
  const [showProfile, setShowProfile] = useState(false);
  const [dailyTip, setDailyTip] = useState("");

  // User Profile Data from Auth Context
  const userProfile = {
    name: user?.name || "Guest",
    email: user?.email || email || "guest@example.com",
    position: user?.position || "Player",
    age: 24,
    club: "São Paulo FC",
    goals: 12,
    assists: 8,
    height: "1.67m",
    weight: "74kg",
  };

  // Mock Attributes Data
  const playerAttributes = {
    speed: 11,
    shooting: 100,
    passing: 0,
    dribbling: 100,
    defense: 0,
    physical: 100,
  };

  // Pro Tip Logic
  const tips = [
    "Analise o campo antes de receber a bola.",
    "As corridas de recuperação são tão importantes quanto as corridas de ataque.",
    "Hidrate-se bem 24 horas antes da partida, não apenas 1 hora antes.",
    "A comunicação é a chave para uma defesa sólida.",
    "Pratique o pé mais fraco durante 10 minutos todos os dias.",
  ];

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user && !email) {
      router.push("/login");
    }
  }, [authLoading, user, email, router]);

  // Redirect to payment if not paid
  useEffect(() => {
    if (user && !user.hasPaid) {
      router.push("/payment");
    }
  }, [user, router]);

  // Load state from localStorage and Fetch API
  useEffect(() => {
    if (!user) return;

    const savedSleep = localStorage.getItem("sleepHours");
    if (savedSleep) setSleepHours(savedSleep);

    const savedMeals = localStorage.getItem("meals");
    if (savedMeals) setMeals(JSON.parse(savedMeals));

    const savedHistory = localStorage.getItem("calendarHistory");
    if (savedHistory) setCalendarHistory(JSON.parse(savedHistory));

    setDailyTip(tips[Math.floor(Math.random() * tips.length)]);

    // Fetch Workouts from Backend using user ID
    const fetchWorkouts = async () => {
      if (user.id) {
        const workouts = await api.getUserWorkouts(user.id);
        if (workouts && workouts.length > 0) {
          setWeeklyPlan(workouts);
        } else {
          // Fallback if backend is not running or no workouts
          setWeeklyPlan([
            {
              id: 1,
              day: "Segunda-feira",
              activity: "Academia - Parte Superior do Corpo",
              type: "academia",
              completed: false,
            },
            {
              id: 2,
              day: "Segunda-feira",
              activity: "Controle de bola em campo",
              type: "campo",
              completed: false,
            },
            {
              id: 3,
              day: "Terça-feira",
              activity: "Academia - Pernas e Core",
              type: "academia",
              completed: false,
            },
            {
              id: 4,
              day: "Quinta-feira",
              activity: "Futsal - Agilidade",
              type: "futsal",
              completed: false,
            },
            {
              id: 5,
              day: "Sexta-feira",
              activity: "Campo - Tiro Livre",
              type: "field",
              completed: false,
            },
            {
              id: 6,
              day: "Sábado",
              activity: "Repouso / Recuperação",
              type: "repouso",
              completed: false,
            },
            {
              id: 7,
              day: "Domingo",
              activity: "Dia de partida",
              type: "partida",
              completed: false,
            },
          ]);
        }
      }
    };
    fetchWorkouts();
  }, [user]);

  // Filter completed workouts to only include valid IDs from current weeklyPlan
  useEffect(() => {
    if (weeklyPlan.length > 0) {
      const savedCompleted = localStorage.getItem("completedWorkouts");
      if (savedCompleted) {
        const savedIds = JSON.parse(savedCompleted);
        // Get valid IDs from current weekly plan
        const validIds = weeklyPlan.map(workout => workout.id.toString());
        // Filter to only include IDs that exist in current weekly plan
        const filteredCompleted = savedIds.filter((id: string) => validIds.includes(id));
        setCompleted(filteredCompleted);
        localStorage.setItem("completedWorkouts", JSON.stringify(filteredCompleted));
      } else {
        // Ensure completed is empty if no saved data
        setCompleted([]);
      }
    } else {
      // If no weekly plan, clear completed
      setCompleted([]);
    }
  }, [weeklyPlan]);

  const toggleWorkout = (id: number | string) => {
    const idStr = id.toString();
    const newCompleted = completed.includes(idStr)
      ? completed.filter((c) => c !== idStr)
      : [...completed, idStr];

    setCompleted(newCompleted);
    localStorage.setItem("completedWorkouts", JSON.stringify(newCompleted));
  };

  const handleSaveSleep = () => {
    const hours = parseFloat(sleepHours);
    if (isNaN(hours) || hours <= 0) {
      alert("Por favor entre com um número de horas de sono válidas (maior que 0).");
      return;
    }
    localStorage.setItem("sleepHours", sleepHours);
    alert("Horas de sono armazenadas!");
  };

  const handleSaveMeals = () => {
    const { breakfast, lunch, snack, dinner } = meals;
    const hasNumber = /\d/;

    if (!breakfast || !lunch || !snack || !dinner) {
      alert("Por favor, preencha todos os campos de refeição.");
      return;
    }

    if (
      hasNumber.test(breakfast) ||
      hasNumber.test(lunch) ||
      hasNumber.test(snack) ||
      hasNumber.test(dinner)
    ) {
      alert(
        "As descrições das refeições não devem conter números. Utilize apenas texto."
      );
      return;
    }

    localStorage.setItem("meals", JSON.stringify(meals));
    alert("Refeições salvas!");
  };

    const handleFinishDay = () => {
        if (weeklyPlan.length === 0) {
            alert('Não há treinos cadastrados para esta semana.');
            return;
        }

        // Get valid IDs from current weekly plan
        const validIds = weeklyPlan.map(workout => workout.id.toString());
        // Filter completed to only include valid IDs
        const validCompleted = completed.filter(id => validIds.includes(id));
        const completedCount = validCompleted.length;
        const totalCount = weeklyPlan.length;
        const halfCount = Math.ceil(totalCount / 2);
        
        let status: 'green' | 'yellow' | 'red';

        if (completedCount === totalCount) {
            // Todos os treinos completos = Verde
            status = 'green';
        } else if (completedCount >= halfCount) {
            // Metade ou mais dos treinos completos = Amarelo
            status = 'yellow';
        } else {
            // Abaixo da metade ou nenhum treino = Vermelho
            status = 'red';
        }

        const today = new Date().toISOString().split('T')[0];
        const newHistory = { ...calendarHistory, [today]: status };

        setCalendarHistory(newHistory);
        localStorage.setItem('calendarHistory', JSON.stringify(newHistory));
        
        const statusMessages = {
            green: 'Todos os treinos completos! Excelente!',
            yellow: 'Metade ou mais dos treinos completos. Continue assim!',
            red: 'Abaixo da metade dos treinos completos. Vamos melhorar!'
        };
        
        alert(statusMessages[status]);
    };

    const progress = Math.round((completed.length / weeklyPlan.length) * 100);

  // Calendar Generation (Current Month)
  const daysInMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    0
  ).getDate();
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const dateStr = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      day
    )
      .toISOString()
      .split("T")[0];
    return { day, status: calendarHistory[dateStr] };
  });

  const fieldCategories = [
    {
      title: "Físico",
      slug: "fisico",
      icon: Dumbbell,
      color: "text-red-400",
      bg: "bg-red-500/20",
      border: "border-red-500/30",
      desc: "Strength, Speed & Conditioning",
    },
    {
      title: "Técnico",
      slug: "tecnico",
      icon: Activity,
      color: "text-blue-400",
      bg: "bg-blue-500/20",
      border: "border-blue-500/30",
      desc: "Ball Control, Passing & Dribbling",
    },
    {
      title: "Tático",
      slug: "tatico",
      icon: Brain,
      color: "text-purple-400",
      bg: "bg-purple-500/20",
      border: "border-purple-500/30",
      desc: "Game Intelligence & Positioning",
    },
    {
      title: "Posição",
      slug: "posicao",
      icon: Shield,
      color: "text-yellow-400",
      bg: "bg-yellow-500/20",
      border: "border-yellow-500/30",
      desc: "Specific Drills for your Role",
    },
    {
      title: "Cognitivo",
      slug: "cognitivo",
      icon: Zap,
      color: "text-cyan-400",
      bg: "bg-cyan-500/20",
      border: "border-cyan-500/30",
      desc: "Reaction Time & Decision Making",
    },
    {
      title: "Regenerativo",
      slug: "regenerativo",
      icon: Footprints,
      color: "text-green-400",
      bg: "bg-green-500/20",
      border: "border-green-500/30",
      desc: "Recovery & Injury Prevention",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground p-6 pb-24 relative">
      {/* Profile Modal */}
      {showProfile && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl">
            <div className="p-6 relative">
              <button
                onClick={() => setShowProfile(false)}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>

              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-black mb-3 border-4 border-[#1a1a1a] shadow-xl">
                  {userProfile.name.charAt(0)}
                </div>
                <h2 className="text-xl font-bold">{userProfile.name}</h2>
                <p className="text-sm text-gray-400">{userProfile.email}</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <p className="text-xs text-gray-500 uppercase font-bold">
                      Posição
                    </p>
                    <p className="font-semibold">{userProfile.position}</p>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <p className="text-xs text-gray-500 uppercase font-bold">
                      Idade
                    </p>
                    <p className="font-semibold">{userProfile.age} Anos</p>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5 col-span-2">
                    <p className="text-xs text-gray-500 uppercase font-bold">
                      Clube
                    </p>
                    <p className="font-semibold">{userProfile.club}</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-white/5 p-2 rounded-lg text-center border border-white/5">
                    <p className="text-[10px] text-gray-500 font-bold">Gols</p>
                    <p className="font-bold text-primary">
                      {userProfile.goals}
                    </p>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg text-center border border-white/5">
                    <p className="text-[10px] text-gray-500 font-bold">
                      Assistências
                    </p>
                    <p className="font-bold text-primary">
                      {userProfile.assists}
                    </p>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg text-center border border-white/5">
                    <p className="text-[10px] text-gray-500 font-bold">
                      Altura
                    </p>
                    <p className="font-bold text-white">{userProfile.height}</p>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg text-center border border-white/5">
                    <p className="text-[10px] text-gray-500 font-bold">
                      Peso
                    </p>
                    <p className="font-bold text-white">{userProfile.weight}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Logo Section */}
      <div className="flex justify-center mb-6">
        <div className="group relative cursor-pointer">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative flex items-center gap-3 bg-black/40 border border-white/10 px-8 py-4 rounded-2xl backdrop-blur-md">
            <Trophy className="w-8 h-8 text-primary" />
            <span className="font-bold text-2xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-secondary">
              ELITE PRO FUTEBOL
            </span>
          </div>
        </div>
      </div>

      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Olá, Atleta</h1>
          <p className="text-gray-400">Pronto pra treinar hoje?</p>
        </div>
        <button
          onClick={() => setShowProfile(true)}
          className="w-10 h-10 bg-primary rounded-full flex items-center justify-center font-bold text-white hover:scale-105 transition-transform shadow-lg shadow-primary/20"
        >
          {userProfile.name.charAt(0)}
        </button>
      </header>

      <div className="space-y-8">
        {/* Upcoming Meeting Card */}
        <section>
          <div className="bg-gradient-to-r from-indigo-900/80 to-purple-900/80 p-6 rounded-xl border border-indigo-500/30 relative overflow-hidden group hover:scale-[1.01] transition-transform">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <CalendarIcon className="w-32 h-32 text-indigo-400" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center border-2 border-indigo-300 shadow-lg">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Próxima reunião de acompanhamento
                  </h3>
                  <p className="text-indigo-200 text-sm">
                    Avaliação física com{" "}
                    <span className="font-semibold text-white">
                      Professor David Júlio
                    </span>
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-indigo-300 bg-indigo-950/50 px-2 py-1 rounded-md w-fit">
                    <CalendarIcon className="w-3 h-3" />
                    <span>Amanhã, 10:00 AM</span>
                  </div>
                </div>
              </div>
              <Button
                className="bg-gray-800 text-white hover:bg-gray-700 font-bold shadow-lg shadow-gray-900/20"
                onClick={() => window.open("https://meet.google.com", "_blank")}
              >
                <Video className="w-4 h-4 mr-2" />
                Junte-se a reunião
              </Button>
            </div>
          </div>
        </section>

        {/* Monthly Progress Calendar (Smaller) */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Progresso Mensal</h2>
          <div className="bg-white/5 p-3 rounded-xl border border-white/10 w-fit">
            <div className="grid grid-cols-7 gap-1">
              {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => (
                <div
                  key={i}
                  className="text-center text-[10px] text-gray-500 font-bold w-6"
                >
                  {d}
                </div>
              ))}
              {calendarDays.map((d, i) => (
                <div
                  key={i}
                  className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-medium ${
                    d.status === "green"
                      ? "bg-green-500 text-black"
                      : d.status === "yellow"
                      ? "bg-yellow-500 text-black"
                      : d.status === "red"
                      ? "bg-red-500 text-white"
                      : "bg-white/10 text-gray-400"
                  }`}
                >
                  {d.day}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Daily Trackers */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Sleep Tracker */}
          <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-400">
                <Moon className="w-5 h-5" />
                <h3 className="font-semibold">Sono</h3>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleSaveSleep}
                className="h-8 px-2"
              >
                <Save className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="0"
                className="w-20 bg-black/20 border border-white/10 rounded-lg p-2 text-center text-xl font-bold focus:outline-none focus:border-blue-500 transition-colors"
                value={sleepHours}
                onChange={(e) => setSleepHours(e.target.value)}
              />
              <span className="text-sm text-gray-400">Horas dormidas</span>
            </div>
          </div>

          {/* Meal Tracker */}
          <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-orange-400">
                <Utensils className="w-5 h-5" />
                <h3 className="font-semibold">Refeições do dia</h3>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleSaveMeals}
                className="h-8 px-2"
              >
                <Save className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-2">
              {Object.entries(meals).map(([meal, value]) => (
                <input
                  key={meal}
                  type="text"
                  placeholder={meal.charAt(0).toUpperCase() + meal.slice(1)}
                  className="w-full bg-black/20 border border-white/10 rounded-lg p-2 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                  value={value}
                  onChange={(e) =>
                    setMeals({ ...meals, [meal]: e.target.value })
                  }
                />
              ))}
            </div>
          </div>
        </section>

        {/* Performance Analysis Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AttributeRadarChart attributes={playerAttributes} />

          <div className="space-y-6">
            <MatchLog />

            {/* Pro Tip Card */}
            <div className="bg-gradient-to-br from-yellow-900/50 to-orange-900/50 border border-yellow-500/30 p-4 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Lightbulb className="w-24 h-24 text-yellow-500" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-yellow-400">
                  <Lightbulb className="w-5 h-5" />
                  <h3 className="font-bold uppercase tracking-wider text-sm">
                    Dica profissional do dia
                  </h3>
                </div>
                <p className="text-lg font-medium text-yellow-100 italic">
                  {dailyTip}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Training Library (Vertical Stack) */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Explorador de Treinos</h2>
          <div className="grid grid-cols-1 gap-4">
            {/* Field Training Categories (Expanded) */}
            {fieldCategories.map((cat, index) => (
              <Link href={`/training/${cat.slug}`} key={index}>
                <div
                  className={`bg-white/5 p-4 rounded-xl border ${cat.border} flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`${cat.bg} p-3 rounded-lg`}>
                      <cat.icon className={`w-6 h-6 ${cat.color}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{cat.title}</h3>
                      <p className="text-xs text-gray-400">Veja os exercícios</p>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 ${cat.color}`} />
                </div>
              </Link>
            ))}

            {/* Futebol Society Videos */}
            <Link href="/training/society">
              <div className="bg-gradient-to-r from-teal-900 to-teal-800 p-4 rounded-xl flex items-center justify-between hover:scale-[1.02] transition-transform cursor-pointer border border-teal-700/30">
                <div className="flex items-center gap-4">
                  <div className="bg-teal-500/20 p-3 rounded-lg">
                    <Goal className="w-6 h-6 text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Futebol Society</h3>
                    <p className="text-xs text-teal-200">
                      Táticas e exercícios para futebol de 7
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-teal-300" />
              </div>
            </Link>

            {/* Futebol Campo Completo Videos */}
            <Link href="/training/campo">
              <div className="bg-gradient-to-r from-green-900 to-green-800 p-4 rounded-xl flex items-center justify-between hover:scale-[1.02] transition-transform cursor-pointer border border-green-700/30">
                <div className="flex items-center gap-4">
                  <div className="bg-green-500/20 p-3 rounded-lg">
                    <Trophy className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Campo Completo</h3>
                    <p className="text-xs text-green-200">
                      Cenários de partidas completas 11 contra 11
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-green-300" />
              </div>
            </Link>

            {/* Futsal Card */}
            <Link href="/training/futsal">
              <div className="bg-gradient-to-r from-orange-900 to-orange-800 p-4 rounded-xl flex items-center justify-between hover:scale-[1.02] transition-transform cursor-pointer border border-orange-700/30">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-500/20 p-3 rounded-lg">
                    <Activity className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Futsal</h3>
                    <p className="text-xs text-orange-200">Técnicas no Futsal</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-orange-300" />
              </div>
            </Link>

            {/* Gym Card */}
            <Link href="/training/academia">
              <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-4 rounded-xl flex items-center justify-between hover:scale-[1.02] transition-transform cursor-pointer border border-blue-700/30">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-500/20 p-3 rounded-lg">
                    <Dumbbell className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Treinos na academia</h3>
                    <p className="text-xs text-blue-200">
                      Força e condicionamento físico
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-blue-300" />
              </div>
            </Link>
          </div>
        </section>

        {/* Weekly Schedule */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Plano desta semana</h2>
            <span className="text-xs text-gray-400">
              {(() => {
                // Get valid IDs from current weekly plan
                const validIds = weeklyPlan.map(workout => workout.id.toString());
                // Filter completed to only include valid IDs
                const validCompleted = completed.filter(id => validIds.includes(id));
                return `${validCompleted.length}/${weeklyPlan.length} Feito`;
              })()}
            </span>
          </div>

          <div className="space-y-3">
            {weeklyPlan.map((item) => {
              const isDone = completed.includes(item.id.toString());
              return (
                <div
                  key={item.id}
                  onClick={() => toggleWorkout(item.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                    isDone
                      ? "bg-primary/10 border-primary/30"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        isDone
                          ? "bg-primary border-primary"
                          : "border-gray-500 group-hover:border-primary"
                      }`}
                    >
                      {isDone && (
                        <CheckCircle2 className="w-4 h-4 text-black" />
                      )}
                    </div>
                    <div>
                      <p
                        className={`text-sm ${
                          isDone ? "text-primary" : "text-gray-400"
                        }`}
                      >
                        {item.day}
                      </p>
                      <p
                        className={`font-medium ${
                          isDone ? "text-gray-300 line-through" : "text-white"
                        }`}
                      >
                        {item.activity}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`w-2 h-2 rounded-full ${
                      item.type === "gym"
                        ? "bg-blue-500"
                        : item.type === "futsal"
                        ? "bg-orange-500"
                        : item.type === "field"
                        ? "bg-emerald-500"
                        : "bg-gray-500"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </section>

        <Button
          onClick={handleFinishDay}
          className="w-full py-6 text-lg font-bold shadow-xl shadow-primary/20"
          variant="primary"
        >
          Finalizar progresso
        </Button>
      </div>
    </div>
  );
}
