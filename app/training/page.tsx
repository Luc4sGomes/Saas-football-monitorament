'use client';

import { Button } from '@/components/ui/button';
import { Activity, ChevronLeft, Dumbbell, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function TrainingPage() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-background text-foreground p-6 pb-20">
            <header className="flex items-center gap-4 mb-8">
                <Button variant="outline" onClick={() => router.back()} className="p-2 h-auto">
                    <ChevronLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-2xl font-bold">Training Hub</h1>
            </header>

            <div className="space-y-8">
                <p className="text-gray-400">Select a category to view exercises.</p>

                {/* Categories */}
                <section className="grid grid-cols-1 gap-4">
                    <Link href="/training/gym" className="block">
                        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 rounded-2xl flex items-center gap-6 shadow-lg shadow-blue-900/20 hover:scale-[1.02] transition-transform">
                            <div className="bg-white/20 p-4 rounded-full">
                                <Dumbbell className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Gym Training</h2>
                                <p className="text-blue-100 text-sm">Strength, Power, Hypertrophy</p>
                            </div>
                        </div>
                    </Link>

                    <Link href="/training/soccer" className="block">
                        <div className="bg-gradient-to-r from-green-600 to-green-800 p-6 rounded-2xl flex items-center gap-6 shadow-lg shadow-green-900/20 hover:scale-[1.02] transition-transform">
                            <div className="bg-white/20 p-4 rounded-full">
                                <PlayCircle className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Soccer & Futsal</h2>
                                <p className="text-green-100 text-sm">Technique, Agility, Tactics</p>
                            </div>
                        </div>
                    </Link>

                    <Link href="/training/field" className="block">
                        <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 p-6 rounded-2xl flex items-center gap-6 shadow-lg shadow-emerald-900/20 hover:scale-[1.02] transition-transform">
                            <div className="bg-white/20 p-4 rounded-full">
                                <Activity className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Field Training</h2>
                                <p className="text-emerald-100 text-sm">Endurance, Speed, Positioning</p>
                            </div>
                        </div>
                    </Link>
                </section>
            </div>
        </div>
    );
}
