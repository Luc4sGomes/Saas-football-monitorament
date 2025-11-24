'use client';

import { Button } from '@/components/ui/button';
import { ChevronLeft, Play } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function FutsalTrainingPage() {
    const router = useRouter();

    const videos = [
        { title: "Sole Control Mastery", duration: "15 min", thumbnail: "bg-orange-900" },
        { title: "Short Space Dribbling", duration: "20 min", thumbnail: "bg-orange-800" },
        { title: "Futsal Rotations", duration: "25 min", thumbnail: "bg-orange-700" },
        { title: "Pivot Play Drills", duration: "18 min", thumbnail: "bg-orange-600" },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground p-6 pb-20">
            <header className="flex items-center gap-4 mb-8">
                <Button variant="outline" onClick={() => router.back()} className="p-2 h-auto">
                    <ChevronLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-2xl font-bold">Futsal Training</h1>
            </header>

            <div className="grid gap-4">
                {videos.map((video, index) => (
                    <div key={index} className="bg-white/5 rounded-xl overflow-hidden border border-white/10 group cursor-pointer hover:border-orange-500/50 transition-colors">
                        <div className={`h-40 ${video.thumbnail} relative flex items-center justify-center`}>
                            <div className="bg-black/30 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                                <Play className="w-5 h-5 text-white fill-white" />
                            </div>
                            <span className="absolute bottom-2 right-2 bg-black/60 text-xs px-2 py-1 rounded text-white">
                                {video.duration}
                            </span>
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold">{video.title}</h3>
                            <p className="text-sm text-gray-400">Coach Ricardo</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
