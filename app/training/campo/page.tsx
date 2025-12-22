/* eslint-disable @next/next/no-img-element */
'use client';

import { Button } from '@/components/ui/button';
import { ChevronLeft, Play } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type Video = {
  title: string;
  duration: string;
  description: string;
  youtubeId: string;
};

export default function FutsalTrainingPage() {
  const router = useRouter();
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const videos: Video[] = [
    {
      title: 'Sole Control Mastery',
      duration: '15 min',
      description: 'Aprenda a dominar a bola usando a sola, essencial para controle em espaços curtos no futsal.',
      youtubeId: 'dQw4w9WgXcQ',
    },
    {
      title: 'Short Space Dribbling',
      duration: '20 min',
      description: 'Dribles rápidos e eficientes para vencer a marcação em quadra reduzida.',
      youtubeId: '9bZkp7q19f0',
    },
    {
      title: 'Futsal Rotations',
      duration: '25 min',
      description: 'Entenda os movimentos de rotação ofensiva e defensiva no futsal moderno.',
      youtubeId: '3JZ_D3ELwOQ',
    },
    {
      title: 'Pivot Play Drills',
      duration: '18 min',
      description: 'Treinos focados no jogo de pivô, proteção de bola e finalização.',
      youtubeId: 'L_jWHffIx5E',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground p-6 pb-20">
      <header className="flex items-center gap-4 mb-8">
        <Button variant="outline" onClick={() => router.back()} className="p-2 h-auto">
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-2xl font-bold">Futsal Training</h1>
      </header>

      {/* PLAYER */}
      {activeVideo && (
        <div className="mb-8 aspect-video w-full rounded-xl overflow-hidden border border-white/10">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
            title="YouTube video player"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </div>
      )}

      {/* LISTA DE VÍDEOS */}
      <div className="space-y-4">
        {videos.map((video, index) => (
          <div
            key={index}
            onClick={() => setActiveVideo(video.youtubeId)}
            className="flex gap-4 bg-white/5 rounded-xl border border-white/10 p-3 cursor-pointer hover:border-orange-500/50 transition-colors"
          >
            {/* THUMBNAIL */}
            <div className="relative w-40 h-24 shrink-0 rounded-lg overflow-hidden">
              <img
                src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <div className="bg-black/60 w-10 h-10 rounded-full flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-white" />
                </div>
              </div>
            </div>

            {/* TEXTO */}
            <div className="flex flex-col justify-center">
              <h3 className="font-semibold text-base">{video.title}</h3>
              <span className="text-xs text-gray-400 mb-1">{video.duration}</span>
              <p className="text-sm text-gray-300 max-w-xl">
                {video.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
