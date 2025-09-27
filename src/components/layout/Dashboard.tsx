'use client';

import React, { useState } from 'react';
import { DashboardBet } from '../../types/dashboard';
import Header from './Header';
import BannerCarousel from './BannerCarousel';
import DashboardStats from './DashboardStats';
import BetsDashboard from '../bets/BetsDashboard';
import BetTicker from '@/components/BetTicker';
import MultipleBet from '@/components/MultipleBet';

// --- Dados Simulados para DashboardStats ---
const mockBets: DashboardBet[] = [
    { id: 1, status: 'Won', odds: 1.66, aiConfidence: 0.82 },
    { id: 2, status: 'Won', odds: 1.95, aiConfidence: 0.75 },
    { id: 3, status: 'Lost', odds: 2.20, aiConfidence: 0.65 },
    { id: 4, status: 'Won', odds: 1.40, aiConfidence: 0.91 },
    { id: 5, status: 'Push', odds: 3.20, aiConfidence: 0.40 },
    { id: 6, status: 'Lost', odds: 2.50, aiConfidence: 0.78 },
    { id: 7, status: 'Pending', odds: 2.00, aiConfidence: 0.68 },
    { id: 8, status: 'Pending', odds: 1.85, aiConfidence: 0.85 },
    { id: 9, status: 'Won', odds: 1.72, aiConfidence: 0.88 },
    { id: 10, status: 'Lost', odds: 2.10, aiConfidence: 0.70 },
    { id: 11, status: 'Pending', odds: 3.00, aiConfidence: 0.55 },
    { id: 12, status: 'Won', odds: 1.50, aiConfidence: 0.95 },
];



const topBannerImages = [
    'https://cms.stsinth.com/media/operators/20350/content/campaigns/banners/carousel/2025/9/1758398113762-7K_-_BANNER_SPORTBOOK_(1920x695)_(3).jpg',
    'https://cms.stsinth.com/media/operators/20350/content/campaigns/banners/carousel/2025/9/1758398251568-7K_-_BANNER_SPORTBOOK_(1920x695)_(5).jpg',
    'https://cms.stsinth.com/media/operators/20350/content/campaigns/banners/carousel/2025/9/1758397908449-7K_-_BANNER_SPORTBOOK_(1920x695).jpg'
];

const bottomBannerImages = [
    'https://cms.stsinth.com/media/operators/20350/content/campaigns/banners/carousel/2025/7/1752677316124-1920x110_7K_CashbackDesktop_(1).png',
    'https://cms.stsinth.com/media/operators/20350/content/campaigns/banners/carousel/2025/7/1752613012400-1920x110_7K_Transmiss%C3%83%C2%A3oAoVivo_(1).png'
];

interface DashboardProps {
    locale: string;
}

const Dashboard = ({ locale }: DashboardProps) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [currentProduct, setCurrentProduct] = useState<'futvision' | 'multivision'>('futvision');

    const toggleProduct = () => {
        setCurrentProduct(prev => prev === 'futvision' ? 'multivision' : 'futvision');
    };
    return (
        <div className="min-h-screen font-sans text-white overflow-x-hidden flex justify-center">
            <style>{`
                body { background-color: #111827; }
                @keyframes aurora-gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .aurora-background {
                    background: radial-gradient(ellipse at top, rgba(56, 189, 248, 0.15), transparent 70%),
                                radial-gradient(ellipse at bottom, rgba(139, 92, 246, 0.15), transparent 70%);
                    background-size: 400% 400%;
                    animation: aurora-gradient 15s ease infinite;
                }
            `}</style>

            <main className="w-full max-w-6xl p-2 sm:p-3 lg:p-4">
                  <Header currentProduct={currentProduct} onToggleProduct={toggleProduct} />
                  <BannerCarousel banners={topBannerImages} containerClassName="h-48 sm:h-64 md:h-80 mb-6 shadow-cyan-500/10" />
                  {currentProduct === 'futvision' ? (
                      <DashboardStats bets={mockBets} />
                  ) : (
                      <BetTicker />
                  )}
                  <BannerCarousel banners={bottomBannerImages} containerClassName="h-20 sm:h-24 md:h-28 mt-4 shadow-violet-500/10" />
                  <div className="mt-6">
                    {currentProduct === 'futvision' ? (
                        <BetsDashboard />
                    ) : (
                        <MultipleBet />
                    )}
                  </div>
            </main>
        </div>
    );
};

export default Dashboard;
