'use client';

import { Plus, Save, Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface Match {
    id: string;
    date: string;
    opponent: string;
    result: 'Vitória' | 'Empate' | 'Derrota';
    goals: number;
    assists: number;
    rating: number;
}

export default function MatchLog() {
    const [matches, setMatches] = useState<Match[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [newMatch, setNewMatch] = useState<Omit<Match, 'id'>>({
        date: new Date().toISOString().split('T')[0],
        opponent: '',
        result: 'Vitória',
        goals: 0,
        assists: 0,
        rating: 6.0,
    });

    useEffect(() => {
        const savedMatches = localStorage.getItem('matchLog');
        if (savedMatches) {
            setMatches(JSON.parse(savedMatches));
        }
    }, []);

    const handleSave = () => {
        if (!newMatch.opponent) {
            alert('Please enter opponent name');
            return;
        }
        const match: Match = { ...newMatch, id: Date.now().toString() };
        const updatedMatches = [match, ...matches];
        setMatches(updatedMatches);
        localStorage.setItem('matchLog', JSON.stringify(updatedMatches));
        setIsAdding(false);
        setNewMatch({
            date: new Date().toISOString().split('T')[0],
            opponent: '',
            result: 'Vitória',
            goals: 0,
            assists: 0,
            rating: 6.0,
        });
    };

    const handleDelete = (id: string) => {
        const updatedMatches = matches.filter(m => m.id !== id);
        setMatches(updatedMatches);
        localStorage.setItem('matchLog', JSON.stringify(updatedMatches));
    };

    return (
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Registro de partidas</h3>
                <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsAdding(!isAdding)}
                    className="h-8 text-xs"
                >
                    {isAdding ? 'Cancelar' : 'Adicionar partida'}
                </Button>
            </div>

            {isAdding && (
                <div className="bg-black/20 p-4 rounded-lg mb-4 space-y-3 border border-white/5 animate-in fade-in slide-in-from-top-2">
                    <div className="grid grid-cols-2 gap-3">
                        <input
                            type="date"
                            className="bg-black/20 border border-white/10 rounded p-2 text-sm text-white"
                            value={newMatch.date}
                            onChange={e => setNewMatch({ ...newMatch, date: e.target.value })}
                        />
                        <input
                            type="text"
                            placeholder="Adversário"
                            className="bg-black/20 border border-white/10 rounded p-2 text-sm text-white"
                            value={newMatch.opponent}
                            onChange={e => setNewMatch({ ...newMatch, opponent: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                        <select
                            className="bg-black/20 border border-white/10 rounded p-2 text-sm text-white"
                            value={newMatch.result}
                            onChange={e => setNewMatch({ ...newMatch, result: e.target.value as any })}
                        >
                            <option value="Win">Vitória</option>
                            <option value="Draw">Empate</option>
                            <option value="Loss">Derrota</option>
                        </select>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400">G:</span>
                            <input
                                type="number"
                                min="0"
                                className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm text-white"
                                value={newMatch.goals}
                                onChange={e => setNewMatch({ ...newMatch, goals: parseInt(e.target.value) || 0 })}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400">A:</span>
                            <input
                                type="number"
                                min="0"
                                className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm text-white"
                                value={newMatch.assists}
                                onChange={e => setNewMatch({ ...newMatch, assists: parseInt(e.target.value) || 0 })}
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 w-16">Avaliação:</span>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            step="0.1"
                            className="flex-1 accent-primary"
                            value={newMatch.rating}
                            onChange={e => setNewMatch({ ...newMatch, rating: parseFloat(e.target.value) })}
                        />
                        <span className="text-sm font-bold w-8 text-right">{newMatch.rating.toFixed(1)}</span>
                    </div>
                    <Button onClick={handleSave} className="w-full h-8 text-xs" variant="primary">
                        salvar partida
                    </Button>
                </div>
            )}

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                {matches.length === 0 ? (
                    <p className="text-center text-xs text-gray-500 py-4">Sem partidas cadastradas.</p>
                ) : (
                    matches.map(match => (
                        <div key={match.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 transition-colors group">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${match.result === 'Vitória' ? 'bg-green-500/20 text-green-400' :
                                            match.result === 'Empate' ? 'bg-yellow-500/20 text-yellow-400' :
                                                'bg-red-500/20 text-red-400'
                                        }`}>
                                        {match.result[0]}
                                    </span>
                                    <span className="text-sm font-bold">{match.opponent}</span>
                                    <span className="text-[10px] text-gray-500">{match.date}</span>
                                </div>
                                <div className="flex gap-3 text-xs text-gray-400">
                                    <span>Gols: <strong className="text-white">{match.goals}</strong></span>
                                    <span>Assistências: <strong className="text-white">{match.assists}</strong></span>
                                    <span>Avaliação: <strong className="text-primary">{match.rating}</strong></span>
                                </div>
                            </div>
                            <button
                                onClick={() => handleDelete(match.id)}
                                className="opacity-0 group-hover:opacity-100 p-2 hover:text-red-400 transition-all"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
