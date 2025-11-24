'use client';

import { Button } from '@/components/ui/button';
import { Calendar, ChevronLeft, Clock, User, Video } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function MeetingPage() {
    const router = useRouter();

    // Mock meeting data
    const meeting = {
        trainer: "Coach Ricardo",
        date: "Thursday, Nov 25",
        time: "15:00",
        link: "https://meet.google.com/abc-defg-hij",
        status: "upcoming" // upcoming, past
    };

    return (
        <div className="min-h-screen bg-background text-foreground p-6 pb-20">
            <header className="flex items-center gap-4 mb-8">
                <Button variant="outline" onClick={() => router.back()} className="p-2 h-auto">
                    <ChevronLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-2xl font-bold">Trainer Meeting</h1>
            </header>

            <div className="space-y-6">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-xl font-semibold">Next Session</h2>
                            <p className="text-gray-400">Monthly Check-in</p>
                        </div>
                        <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase">
                            Confirmed
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-gray-300">
                            <User className="w-5 h-5 text-gray-500" />
                            <span>{meeting.trainer}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-300">
                            <Calendar className="w-5 h-5 text-gray-500" />
                            <span>{meeting.date}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-300">
                            <Clock className="w-5 h-5 text-gray-500" />
                            <span>{meeting.time}</span>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                        <Button
                            className="w-full"
                            variant="primary"
                            onClick={() => window.open(meeting.link, '_blank')}
                        >
                            <Video className="w-5 h-5" />
                            Join Google Meet
                        </Button>
                        <p className="text-xs text-center text-gray-500 mt-3">
                            Link becomes active 5 mins before start
                        </p>
                    </div>
                </div>

                {/* Past Meetings or Notes could go here */}
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <h3 className="font-semibold mb-4">Meeting Notes</h3>
                    <p className="text-sm text-gray-400 italic">
                        No notes from previous sessions.
                    </p>
                </div>
            </div>
        </div>
    );
}
