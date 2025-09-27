'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { useI18n } from '../../i18n/locales/client';
import { Bet, MatchStats, LastFiveMatch } from '../../types/bets';

interface MatchStatsModalProps {
    bet: Bet;
    stats: MatchStats;
    onClose: () => void;
}

// Sub-components
const LastFiveGames: React.FC<{ games: LastFiveMatch[] }> = ({ games }) => {
    const getColor = (result: 'W' | 'D' | 'L') => ({ 'W': 'bg-green-500/70 border-green-400/80', 'L': 'bg-red-500/70 border-red-400/80', 'D': 'bg-gray-500/70 border-gray-400/80' }[result]);
    return (
        <div className="flex gap-1.5">
            {games.map((game, index) => <div key={index} className={`w-5 h-5 flex items-center justify-center text-[11px] font-bold text-white rounded-md border ${getColor(game.result)}`}>{game.result}</div>)}
        </div>
    );
};

/* eslint-disable @typescript-eslint/no-explicit-any */
const H2HSummary: React.FC<{ homeWins: number; awayWins: number; draws: number; t: any }> = ({ homeWins, awayWins, draws, t }) => (
    <div className="flex justify-around items-center text-center bg-black/20 py-2.5 rounded-lg">
        <div><div className="text-xl font-bold text-cyan-400">{homeWins}</div><div className="text-[11px] text-gray-300">{t('stats.wins')}</div></div>
        <div><div className="text-xl font-bold text-gray-400">{draws}</div><div className="text-[11px] text-gray-300">{t('stats.draws')}</div></div>
        <div><div className="text-xl font-bold text-white">{awayWins}</div><div className="text-[11px] text-gray-300">{t('stats.wins')}</div></div>
    </div>
);

const StatItem: React.FC<{ label: string; value: string | number; isPercentage?: boolean; t: any }> = ({ label, value, isPercentage = false, t }) => (
    <div className="flex justify-between items-baseline bg-black/20 p-1.5 rounded-md transition-colors hover:bg-black/40">
        <span className="text-xs text-gray-400">{t(`stats.${label}`)}</span>
        <span className="text-sm font-bold text-white">{value}{isPercentage && '%'}</span>
    </div>
);

interface TeamStats {
    winRate: string;
    avgGoalsScored: string;
    avgGoalsConceded: string;
    avgFirstHalfGoals: string;
    avgSecondHalfGoals: string;
    attackEfficiency: string;
    shotAccuracy: string;
}

const TeamStatsColumn: React.FC<{ stats: TeamStats; lastFive: LastFiveMatch[]; t: any }> = ({ stats, lastFive, t }) => (
    <div className="bg-gray-800/30 p-3 rounded-lg space-y-3 border border-gray-700/50">
        <div>
            <h5 className="text-[11px] text-cyan-400 font-semibold mb-2 text-center tracking-wider">{t('stats.recent_form')}</h5>
            <div className="flex justify-center"><LastFiveGames games={lastFive} /></div>
        </div>
        <div className="space-y-1.5">
            <StatItem label="win_rate" value={parseFloat(stats.winRate).toFixed(2)} isPercentage t={t} />
            <StatItem label="avg_goals_scored" value={parseFloat(stats.avgGoalsScored).toFixed(2)} t={t} />
            <StatItem label="avg_goals_conceded" value={parseFloat(stats.avgGoalsConceded).toFixed(2)} t={t} />
            <StatItem label="avg_first_half_goals" value={parseFloat(stats.avgFirstHalfGoals).toFixed(2)} t={t} />
            <StatItem label="avg_second_half_goals" value={parseFloat(stats.avgSecondHalfGoals).toFixed(2)} t={t} />
            <StatItem label="attack_efficiency" value={parseFloat(stats.attackEfficiency).toFixed(2)} isPercentage t={t} />
            <StatItem label="shot_accuracy" value={parseFloat(stats.shotAccuracy).toFixed(2)} isPercentage t={t} />
        </div>
    </div>
);

const MatchStatsModal: React.FC<MatchStatsModalProps> = ({ bet, stats, onClose }) => {
    const t = useI18n();
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in" onClick={onClose}>
            <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto aurora-background bg-gray-900/80 border border-gray-700/50 rounded-2xl shadow-2xl shadow-cyan-500/20 p-5 space-y-5 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-start">
                    <div className="flex items-center justify-around w-full text-center">
                        <div className="flex flex-col items-center w-2/5 gap-2"><Image src={`https://placehold.co/80x80/1f2937/FFFFFF?text=${bet.homeTeam.substring(0, 1)}`} alt={`${bet.homeTeam} logo`} width={56} height={56} unoptimized className="w-14 h-14 rounded-full bg-gray-800 border-2 border-cyan-400/50" /><h2 className="text-lg font-bold text-white">{bet.homeTeam}</h2></div>
                        <div className="flex flex-col items-center pt-3">
                            <span className="text-xl font-mono text-gray-500">VS</span>
                            <div className="text-xs text-gray-400 font-mono mt-1 whitespace-nowrap">
                                {new Date(bet.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' })} - {bet.time}
                            </div>
                        </div>
                        <div className="flex flex-col items-center w-2/5 gap-2"><Image src={`https://placehold.co/80x80/1f2937/FFFFFF?text=${bet.awayTeam.substring(0, 1)}`} alt={`${bet.awayTeam} logo`} width={56} height={56} unoptimized className="w-14 h-14 rounded-full bg-gray-800 border-2 border-gray-600" /><h2 className="text-lg font-bold text-white">{bet.awayTeam}</h2></div>
                    </div>
                    <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors"><XIcon /></button>
                </div>
                <div className="space-y-6">
                    <div className="bg-black/20 p-3 rounded-lg border border-gray-800">
                        <h3 className="text-center text-sm font-bold text-cyan-400 mb-2 tracking-wider uppercase">{t('stats.head_to_head', { matches: stats.h2h_total_matches })}</h3>
                        <H2HSummary homeWins={stats.h2h_home_wins} awayWins={stats.h2h_away_wins} draws={stats.h2h_draws} t={t} />
                        {stats.h2h_total_matches > 0 &&
                            <div className="grid grid-cols-2 gap-3 mt-3 text-center text-xs">
                                <div className="bg-gray-800/50 p-1.5 rounded-md"><div className="text-gray-400">Avg 1st Half Goals</div><div className="font-bold text-base tracking-wider">{parseFloat(stats.h2h_home_avg_first_half_goals).toFixed(2)} - {parseFloat(stats.h2h_away_avg_first_half_goals).toFixed(2)}</div></div>
                                <div className="bg-gray-800/50 p-1.5 rounded-md"><div className="text-gray-400">Avg 2nd Half Goals</div><div className="font-bold text-base tracking-wider">{parseFloat(stats.h2h_home_avg_second_half_goals).toFixed(2)} - {parseFloat(stats.h2h_away_avg_second_half_goals).toFixed(2)}</div></div>
                            </div>
                        }
                    </div>
                    <div>
                        <h3 className="text-center text-sm font-bold text-cyan-400 mb-2 tracking-wider uppercase">{t('stats.team_performance')}</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            <TeamStatsColumn lastFive={stats.stats_home_last_five} stats={{ winRate: stats.stats_home_win_rate, avgGoalsScored: stats.stats_home_avg_goals_scored, avgGoalsConceded: stats.stats_home_avg_goals_conceded, avgFirstHalfGoals: stats.stats_home_avg_first_half_goals, avgSecondHalfGoals: stats.stats_home_avg_second_half_goals, attackEfficiency: stats.stats_home_attack_efficiency, shotAccuracy: stats.stats_home_shot_accuracy, }} t={t} />
                            <TeamStatsColumn lastFive={stats.stats_away_last_five} stats={{ winRate: stats.stats_away_win_rate, avgGoalsScored: stats.stats_away_avg_goals_scored, avgGoalsConceded: stats.stats_away_avg_goals_conceded, avgFirstHalfGoals: stats.stats_away_avg_first_half_goals, avgSecondHalfGoals: stats.stats_away_avg_second_half_goals, attackEfficiency: stats.stats_away_attack_efficiency, shotAccuracy: stats.stats_away_shot_accuracy, }} t={t} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Icon
const XIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);

export default MatchStatsModal;