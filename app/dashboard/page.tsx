'use client';

import { Activity, Brain, Calendar as CalendarIcon, CheckCircle2, ChevronRight, Dumbbell, Footprints, Goal, Moon, PlayCircle, Save, Shield, Trophy, User, Utensils, Zap, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
    // Weekly Plan Data
    const weeklyPlan = [
        { id: 'mon', day: 'Monday', activity: 'Gym - Upper Body', type: 'gym' },
        { id: 'tue', day: 'Tuesday', activity: 'Field - Ball Control', type: 'field' },
        { id: 'wed', day: 'Wednesday', activity: 'Gym - Legs & Core', type: 'gym' },
        { id: 'thu', day: 'Thursday', activity: 'Futsal - Agility', type: 'futsal' },
        { id: 'fri', day: 'Friday', activity: 'Field - Shooting', type: 'field' },
        { id: 'sat', day: 'Saturday', activity: 'Rest / Recovery', type: 'rest' },
        { id: 'sun', day: 'Sunday', activity: 'Match Day', type: 'match' },
    ];

    const [completed, setCompleted] = useState<string[]>([]);
    const [sleepHours, setSleepHours] = useState('');
    const [meals, setMeals] = useState({ breakfast: '', lunch: '', snack: '', dinner: '' });
    const [calendarHistory, setCalendarHistory] = useState<Record<string, 'green' | 'yellow' | 'red'>>({});
    const [showProfile, setShowProfile] = useState(false);

    // Mock User Profile Data
    const userProfile = {
        name: "Lucas Silva",
        email: "lucas@example.com",
        position: "Midfielder",
        age: 24,
        club: "São Paulo FC",
        goals: 12,
        assists: 8,
        height: "1.78m",
        weight: "74kg"
    };

    // Load state from localStorage
    useEffect(() => {
        const savedCompleted = localStorage.getItem('completedWorkouts');
        if (savedCompleted) setCompleted(JSON.parse(savedCompleted));

        const savedSleep = localStorage.getItem('sleepHours');
        if (savedSleep) setSleepHours(savedSleep);

        const savedMeals = localStorage.getItem('meals');
        if (savedMeals) setMeals(JSON.parse(savedMeals));

        const savedHistory = localStorage.getItem('calendarHistory');
        if (savedHistory) setCalendarHistory(JSON.parse(savedHistory));
    }, []);

    const toggleWorkout = (id: string) => {
        const newCompleted = completed.includes(id)
            ? completed.filter(c => c !== id)
            : [...completed, id];

        setCompleted(newCompleted);
        localStorage.setItem('completedWorkouts', JSON.stringify(newCompleted));
    };

    const handleSaveSleep = () => {
        const hours = parseFloat(sleepHours);
        if (isNaN(hours) || hours <= 0) {
            alert('Please enter a valid number of sleep hours (greater than 0).');
            return;
        }
        localStorage.setItem('sleepHours', sleepHours);
        alert('Sleep hours saved!');
    };

    const handleSaveMeals = () => {
        const { breakfast, lunch, snack, dinner } = meals;
        const hasNumber = /\d/;

        if (!breakfast || !lunch || !snack || !dinner) {
            alert('Please fill in all meal fields.');
            return;
        }

        if (hasNumber.test(breakfast) || hasNumber.test(lunch) || hasNumber.test(snack) || hasNumber.test(dinner)) {
            alert('Meal descriptions should not contain numbers. Please use text only.');
            return;
        }

        localStorage.setItem('meals', JSON.stringify(meals));
        alert('Meals saved!');
    };

    const handleFinishDay = () => {
        const percentage = (completed.length / weeklyPlan.length) * 100;
        let status: 'green' | 'yellow' | 'red' = 'red';

        if (percentage === 100) status = 'green';
        else if (percentage >= 50) status = 'yellow';

        const today = new Date().toISOString().split('T')[0];
        const newHistory = { ...calendarHistory, [today]: status };

        setCalendarHistory(newHistory);
        localStorage.setItem('calendarHistory', JSON.stringify(newHistory));
        alert(`Day finished! Status: ${status.toUpperCase()}`);
    };

    const progress = Math.round((completed.length / weeklyPlan.length) * 100);

    // Calendar Generation (Current Month)
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    const calendarDays = Array.from({ length: daysInMonth }, (_, i) => {
        const day = i + 1;
        const dateStr = new Date(new Date().getFullYear(), new Date().getMonth(), day).toISOString().split('T')[0];
        return { day, status: calendarHistory[dateStr] };
    });

    const fieldCategories = [
        { title: "Physical", slug: "physical", icon: Dumbbell, color: "text-red-400", bg: "bg-red-500/20", border: "border-red-500/30", desc: "Strength, Speed & Conditioning" },
        { title: "Technical", slug: "technical", icon: Activity, color: "text-blue-400", bg: "bg-blue-500/20", border: "border-blue-500/30", desc: "Ball Control, Passing & Dribbling" },
        { title: "Tactical", slug: "tactical", icon: Brain, color: "text-purple-400", bg: "bg-purple-500/20", border: "border-purple-500/30", desc: "Game Intelligence & Positioning" },
        { title: "Position", slug: "position", icon: Shield, color: "text-yellow-400", bg: "bg-yellow-500/20", border: "border-yellow-500/30", desc: "Specific Drills for your Role" },
        { title: "Cognitive", slug: "cognitive", icon: Zap, color: "text-cyan-400", bg: "bg-cyan-500/20", border: "border-cyan-500/30", desc: "Reaction Time & Decision Making" },
        { title: "Regen", slug: "regen", icon: Footprints, color: "text-green-400", bg: "bg-green-500/20", border: "border-green-500/30", desc: "Recovery & Injury Prevention" },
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
                                        <p className="text-xs text-gray-500 uppercase font-bold">Position</p>
                                        <p className="font-semibold">{userProfile.position}</p>
                                    </div>
                                    <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                                        <p className="text-xs text-gray-500 uppercase font-bold">Age</p>
                                        <p className="font-semibold">{userProfile.age} years</p>
                                    </div>
                                    <div className="bg-white/5 p-3 rounded-xl border border-white/5 col-span-2">
                                        <p className="text-xs text-gray-500 uppercase font-bold">Club</p>
                                        <p className="font-semibold">{userProfile.club}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-4 gap-2">
                                    <div className="bg-white/5 p-2 rounded-lg text-center border border-white/5">
                                        <p className="text-[10px] text-gray-500 font-bold">GOALS</p>
                                        <p className="font-bold text-primary">{userProfile.goals}</p>
                                    </div>
                                    <div className="bg-white/5 p-2 rounded-lg text-center border border-white/5">
                                        <p className="text-[10px] text-gray-500 font-bold">ASSISTS</p>
                                        <p className="font-bold text-primary">{userProfile.assists}</p>
                                    </div>
                                    <div className="bg-white/5 p-2 rounded-lg text-center border border-white/5">
                                        <p className="text-[10px] text-gray-500 font-bold">HEIGHT</p>
                                        <p className="font-bold text-white">{userProfile.height}</p>
                                    </div>
                                    <div className="bg-white/5 p-2 rounded-lg text-center border border-white/5">
                                        <p className="text-[10px] text-gray-500 font-bold">WEIGHT</p>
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
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative flex items-center gap-2 bg-black/40 border border-white/10 px-6 py-2 rounded-full backdrop-blur-md group-hover:scale-105 transition-transform duration-300">
                        <Trophy className="w-5 h-5 text-primary group-hover:text-yellow-400 transition-colors duration-300" />
                        <span className="font-bold text-lg tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:from-primary group-hover:to-purple-400 transition-all duration-300">
                            ELITE PRO FUTEBOL
                        </span>
                    </div>
                </div>
            </div>

            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Hello, Athlete</h1>
                    <p className="text-gray-400">Ready to train today?</p>
                </div>
                <button
                    onClick={() => setShowProfile(true)}
                    className="w-10 h-10 bg-primary rounded-full flex items-center justify-center font-bold text-white hover:scale-105 transition-transform shadow-lg shadow-primary/20"
                >
                    {userProfile.name.charAt(0)}
                </button>
            </header>

            <div className="space-y-8">
                {/* Monthly Progress Calendar (Smaller) */}
                <section className="space-y-4">
                    <h2 className="text-lg font-semibold">Monthly Progress</h2>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10 w-fit">
                        <div className="grid grid-cols-7 gap-1">
                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                                <div key={i} className="text-center text-[10px] text-gray-500 font-bold w-6">{d}</div>
                            ))}
                            {calendarDays.map((d, i) => (
                                <div
                                    key={i}
                                    className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-medium ${d.status === 'green' ? 'bg-green-500 text-black' :
                                        d.status === 'yellow' ? 'bg-yellow-500 text-black' :
                                            d.status === 'red' ? 'bg-red-500 text-white' :
                                                'bg-white/10 text-gray-400'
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
                                <h3 className="font-semibold">Sleep</h3>
                            </div>
                            <Button size="sm" variant="outline" onClick={handleSaveSleep} className="h-8 px-2">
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
                            <span className="text-sm text-gray-400">hours slept</span>
                        </div>
                    </div>

                    {/* Meal Tracker */}
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-orange-400">
                                <Utensils className="w-5 h-5" />
                                <h3 className="font-semibold">Meals</h3>
                            </div>
                            <Button size="sm" variant="outline" onClick={handleSaveMeals} className="h-8 px-2">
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
                                    onChange={(e) => setMeals({ ...meals, [meal]: e.target.value })}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Training Library (Vertical Stack) */}
                <section className="space-y-4">
                    <h2 className="text-lg font-semibold">Training Library</h2>
                    <div className="grid grid-cols-1 gap-4">

                        {/* Field Training Categories (Expanded) */}
                        {fieldCategories.map((cat, index) => (
                            <Link href={`/training/field/${cat.slug}`} key={index}>
                                <div className={`bg-white/5 p-4 rounded-xl border ${cat.border} flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer`}>
                                    <div className="flex items-center gap-4">
                                        <div className={`${cat.bg} p-3 rounded-lg`}>
                                            <cat.icon className={`w-6 h-6 ${cat.color}`} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">{cat.title}</h3>
                                            <p className="text-xs text-gray-400">View Drills</p>
                                        </div>
                                    </div>
                                    <ChevronRight className={`w-5 h-5 ${cat.color}`} />
                                </div>
                            </Link>
                        ))}

                        {/* Futebol Society Videos */}
                        <Link href="/training/field/society">
                            <div className="bg-gradient-to-r from-teal-900 to-teal-800 p-4 rounded-xl flex items-center justify-between hover:scale-[1.02] transition-transform cursor-pointer border border-teal-700/30">
                                <div className="flex items-center gap-4">
                                    <div className="bg-teal-500/20 p-3 rounded-lg">
                                        <Goal className="w-6 h-6 text-teal-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Futebol Society</h3>
                                        <p className="text-xs text-teal-200">7-a-Side Tactics & Drills</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-teal-300" />
                            </div>
                        </Link>

                        {/* Futebol Campo Completo Videos */}
                        <Link href="/training/field/campo-completo">
                            <div className="bg-gradient-to-r from-green-900 to-green-800 p-4 rounded-xl flex items-center justify-between hover:scale-[1.02] transition-transform cursor-pointer border border-green-700/30">
                                <div className="flex items-center gap-4">
                                    <div className="bg-green-500/20 p-3 rounded-lg">
                                        <Trophy className="w-6 h-6 text-green-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Campo Completo</h3>
                                        <p className="text-xs text-green-200">11v11 Full Match Scenarios</p>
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
                                        <p className="text-xs text-orange-200">Indoor Technique</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-orange-300" />
                            </div>
                        </Link>

                        {/* Gym Card */}
                        <Link href="/training/gym">
                            <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-4 rounded-xl flex items-center justify-between hover:scale-[1.02] transition-transform cursor-pointer border border-blue-700/30">
                                <div className="flex items-center gap-4">
                                    <div className="bg-blue-500/20 p-3 rounded-lg">
                                        <Dumbbell className="w-6 h-6 text-blue-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Gym Workouts</h3>
                                        <p className="text-xs text-blue-200">Strength & Conditioning</p>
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
                        <h2 className="text-lg font-semibold">This Week's Plan</h2>
                        <span className="text-xs text-gray-400">{completed.length}/{weeklyPlan.length} Done</span>
                    </div>

                    <div className="space-y-3">
                        {weeklyPlan.map((item) => {
                            const isDone = completed.includes(item.id);
                            return (
                                <div
                                    key={item.id}
                                    onClick={() => toggleWorkout(item.id)}
                                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${isDone
                                        ? 'bg-primary/10 border-primary/30'
                                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isDone ? 'bg-primary border-primary' : 'border-gray-500 group-hover:border-primary'
                                            }`}>
                                            {isDone && <CheckCircle2 className="w-4 h-4 text-black" />}
                                        </div>
                                        <div>
                                            <p className={`text-sm ${isDone ? 'text-primary' : 'text-gray-400'}`}>{item.day}</p>
                                            <p className={`font-medium ${isDone ? 'text-gray-300 line-through' : 'text-white'}`}>
                                                {item.activity}
                                            </p>
                                        </div>
                                    </div>

                                    <div className={`w-2 h-2 rounded-full ${item.type === 'gym' ? 'bg-blue-500' :
                                        item.type === 'futsal' ? 'bg-orange-500' :
                                            item.type === 'field' ? 'bg-emerald-500' :
                                                'bg-gray-500'
                                        }`} />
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
                    Finish Day & Save Progress
                </Button>
            </div>
        </div>
    );
}
