'use client';

import { Button } from '@/components/ui/button';
import { ChevronLeft, Play } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { use } from 'react';

// Mock Data for Categories
const categoryData: Record<string, { title: string; videos: { title: string; duration: string; thumbnail: string }[] }> = {
    physical: {
        title: "Physical Training",
        videos: [
            { title: "HIIT Cardio Circuit", duration: "45 min", thumbnail: "bg-red-900" },
            { title: "Leg Strength & Power", duration: "30 min", thumbnail: "bg-red-800" },
            { title: "Plyometric Jumps", duration: "20 min", thumbnail: "bg-red-700" },
            { title: "Core Stability", duration: "15 min", thumbnail: "bg-red-600" },
        ]
    },
    technical: {
        title: "Technical Training",
        videos: [
            { title: "Ball Mastery 101", duration: "25 min", thumbnail: "bg-blue-900" },
            { title: "First Touch Drills", duration: "20 min", thumbnail: "bg-blue-800" },
            { title: "Passing Accuracy", duration: "30 min", thumbnail: "bg-blue-700" },
            { title: "Dribbling Maze", duration: "15 min", thumbnail: "bg-blue-600" },
        ]
    },
    tactical: {
        title: "Tactical Training",
        videos: [
            { title: "Defensive Shape", duration: "40 min", thumbnail: "bg-purple-900" },
            { title: "Attacking Transitions", duration: "35 min", thumbnail: "bg-purple-800" },
            { title: "Pressing Triggers", duration: "25 min", thumbnail: "bg-purple-700" },
        ]
    },
    position: {
        title: "Position Specific",
        videos: [
            { title: "Striker Movement", duration: "30 min", thumbnail: "bg-yellow-900" },
            { title: "Midfield Scanning", duration: "25 min", thumbnail: "bg-yellow-800" },
            { title: "Fullback Overlaps", duration: "20 min", thumbnail: "bg-yellow-700" },
        ]
    },
    cognitive: {
        title: "Cognitive Training",
        videos: [
            { title: "Reaction Lights", duration: "15 min", thumbnail: "bg-cyan-900" },
            { title: "Shoulder Checking", duration: "20 min", thumbnail: "bg-cyan-800" },
            { title: "Decision Making Drills", duration: "25 min", thumbnail: "bg-cyan-700" },
        ]
    },
    regen: {
        title: "Regenerative",
        videos: [
            { title: "Full Body Stretch", duration: "20 min", thumbnail: "bg-green-900" },
            { title: "Foam Rolling", duration: "15 min", thumbnail: "bg-green-800" },
            { title: "Yoga for Footballers", duration: "30 min", thumbnail: "bg-green-700" },
        ]
    },
    society: {
        title: "Futebol Society",
        videos: [
            { title: "7v7 Positioning", duration: "25 min", thumbnail: "bg-teal-900" },
            { title: "Quick Transitions", duration: "20 min", thumbnail: "bg-teal-800" },
            { title: "Small Sided Games", duration: "30 min", thumbnail: "bg-teal-700" },
        ]
    },
    "campo-completo": {
        title: "Campo Completo",
        videos: [
            { title: "11v11 Tactical Setup", duration: "45 min", thumbnail: "bg-green-900" },
            { title: "Playing out from Back", duration: "35 min", thumbnail: "bg-green-800" },
            { title: "High Pressing Systems", duration: "40 min", thumbnail: "bg-green-700" },
        ]
    },
};

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const router = useRouter();
    const { category } = use(params);

    const data = categoryData[category] || { title: "Category Not Found", videos: [] };

    return (
        <div className="min-h-screen bg-background text-foreground p-6 pb-20">
            <header className="flex items-center gap-4 mb-8">
                <Button variant="outline" onClick={() => router.back()} className="p-2 h-auto">
                    <ChevronLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-2xl font-bold capitalize">{data.title}</h1>
            </header>

            <div className="grid gap-4">
                {data.videos.length > 0 ? (
                    data.videos.map((video, index) => (
                        <div key={index} className="bg-white/5 rounded-xl overflow-hidden border border-white/10 group cursor-pointer hover:border-primary/50 transition-colors">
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
                    ))
                ) : (
                    <p className="text-gray-400 text-center py-10">No videos found for this category.</p>
                )}
            </div>
        </div>
    );
}
