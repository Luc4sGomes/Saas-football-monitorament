'use client';

import { Activity, Brain, ChevronLeft, ChevronRight, Dumbbell, Footprints, Shield, Zap } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function FieldTrainingPage() {
    const router = useRouter();

    const categories = [
        { title: "Physical", slug: "physical", icon: Dumbbell, color: "text-red-400", bg: "bg-red-500/20", border: "border-red-500/30", desc: "Strength, Speed & Conditioning" },
        { title: "Technical", slug: "technical", icon: Activity, color: "text-blue-400", bg: "bg-blue-500/20", border: "border-blue-500/30", desc: "Ball Control, Passing & Dribbling" },
        { title: "Tactical", slug: "tactical", icon: Brain, color: "text-purple-400", bg: "bg-purple-500/20", border: "border-purple-500/30", desc: "Game Intelligence & Positioning" },
        { title: "Position", slug: "position", icon: Shield, color: "text-yellow-400", bg: "bg-yellow-500/20", border: "border-yellow-500/30", desc: "Specific Drills for your Role" },
        { title: "Cognitive", slug: "cognitive", icon: Zap, color: "text-cyan-400", bg: "bg-cyan-500/20", border: "border-cyan-500/30", desc: "Reaction Time & Decision Making" },
        { title: "Regen", slug: "regen", icon: Footprints, color: "text-green-400", bg: "bg-green-500/20", border: "border-green-500/30", desc: "Recovery & Injury Prevention" },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground p-6 pb-24">
            <header className="flex items-center gap-4 mb-8">
                <Button variant="outline" onClick={() => router.back()} className="p-2 h-auto">
                    <ChevronLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold">Field Training</h1>
                    <p className="text-gray-400">Select a category to start training</p>
                </div>
            </header>

            <div className="grid grid-cols-1 gap-4">
                {categories.map((cat, index) => (
                    <Link href={`/training/field/${cat.slug}`} key={index}>
                        <div className={`bg-white/5 p-4 rounded-xl border ${cat.border} flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer group`}>
                            <div className="flex items-center gap-4">
                                <div className={`${cat.bg} p-4 rounded-xl group-hover:scale-110 transition-transform`}>
                                    <cat.icon className={`w-8 h-8 ${cat.color}`} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{cat.title}</h3>
                                    <p className="text-sm text-gray-400">{cat.desc}</p>
                                </div>
                            </div>
                            <ChevronRight className={`w-6 h-6 ${cat.color}`} />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
