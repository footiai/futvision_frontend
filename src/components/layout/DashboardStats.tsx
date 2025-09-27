'use client';

import React, { useState, useEffect } from 'react';
import { DashboardBet } from '../../types/dashboard';
import AIEfficiencyGauge from './AIEfficiencyGauge';
import MetricDisplay from './MetricDisplay';
import { useI18n } from '../../i18n/locales/client';

// Metric Icons - Completely redesigned icons for better visual distinction
const TrophyIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12,2 15,8 22,8 17,13 19,20 12,16 5,20 7,13 2,8 9,8"/></svg>;

const ThumbDownIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14l-4-4 4-4"/><path d="M16 10h-8"/></svg>;

const BalanceIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M2 12h20"/><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg>;

const ClockIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>;

const TotalBetsIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M8 2v4"/><path d="M16 2v4"/><path d="M2 10h20"/><path d="M8 14h8"/></svg>;

const TrendingUpIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M19 11v6h-6"/></svg>;

interface DashboardStatsProps {
    bets: DashboardBet[];
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ bets }) => {
    const [stats, setStats] = useState({
        roi: 0,
        aiEfficiency: 0,
        total: 0,
        won: 0,
        lost: 0,
        push: 0,
        pending: 0,
    });
    const t = useI18n();

    useEffect(() => {
        if (!bets || !Array.isArray(bets)) {
            return;
        }

        const stake = 10;
        const settledBets = bets.filter(b => b.status === 'Won' || b.status === 'Lost');
        const wonBets = bets.filter(b => b.status === 'Won');

        const totalStaked = settledBets.length * stake;
        const totalProfit = settledBets.reduce((acc, bet) => {
            if (bet.status === 'Won') return acc + (bet.odds - 1) * stake;
            if (bet.status === 'Lost') return acc - stake;
            return acc;
        }, 0);

        const roi = totalStaked > 0 ? (totalProfit / totalStaked) * 100 : 0;
        const aiEfficiency = wonBets.length > 0
            ? (wonBets.reduce((acc, bet) => acc + bet.aiConfidence, 0) / wonBets.length) * 100
            : 0;

        setStats({
            roi,
            aiEfficiency,
            total: bets.length,
            won: wonBets.length,
            lost: bets.filter(b => b.status === 'Lost').length,
            push: bets.filter(b => b.status === 'Push').length,
            pending: bets.filter(b => b.status === 'Pending').length,
        });
    }, [bets]);

    return (
        <div className="relative p-4 sm:p-6 bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl border border-white/10 shadow-2xl shadow-cyan-500/10 rounded-2xl overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="flex-shrink-0">
                    <AIEfficiencyGauge percentage={stats.aiEfficiency} />
                </div>

                <div className="hidden lg:block w-px h-20 bg-gradient-to-b from-transparent via-gray-600/50 to-transparent"></div>

                <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-4">
                    <MetricDisplay icon={<TotalBetsIcon />} title={t('stats.total')} value={stats.total} />
                    <MetricDisplay icon={<TrophyIcon />} title={t('stats.won')} value={stats.won} color="text-green-400" />
                    <MetricDisplay icon={<ThumbDownIcon />} title={t('stats.lost')} value={stats.lost} color="text-red-400" />
                    <MetricDisplay icon={<BalanceIcon />} title={t('stats.draw')} value={stats.push} color="text-gray-400" />
                    <MetricDisplay icon={<ClockIcon />} title={t('stats.pending')} value={stats.pending} color="text-yellow-400" />
                    <MetricDisplay icon={<TrendingUpIcon />} title={t('stats.roi')} value={`${stats.roi.toFixed(2)}%`} color={stats.roi >= 0 ? 'text-green-400' : 'text-red-400'} />
                </div>
            </div>
        </div>
    );
};

export default DashboardStats;