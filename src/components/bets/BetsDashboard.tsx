'use client';

import React, { useState } from 'react';
import { Bet } from '../../types/bets';
import { mockBets } from '../../data/mockBets';
import { mockMatchStatsData } from '../../data/matchStats';
import FilterMenu from './FilterMenu';
import BetCard from './BetCard';
import SaveBetModal from './SaveBetModal';
import MatchStatsModal from './MatchStatsModal';

interface BetsDashboardProps {
    bets?: Bet[];
}

const BetsDashboard: React.FC<BetsDashboardProps> = ({ bets = mockBets }) => {
    const [activeMarket, setActiveMarket] = useState('All');
    const [selectedBetForStats, setSelectedBetForStats] = useState<Bet | null>(null);
    const [betToSave, setBetToSave] = useState<Bet | null>(null);

    // This would typically come from user settings or an API
    const defaultStake = 25.00;

    const handleOpenStats = (bet: Bet) => setSelectedBetForStats(bet);
    const handleCloseStats = () => setSelectedBetForStats(null);

    const handleOpenSaveModal = (bet: Bet) => setBetToSave(bet);
    const handleCloseSaveModal = () => setBetToSave(null);

    const handleConfirmSave = (bet: Bet, stake: number) => {
        // In a real app, you would send this to your backend/API
        console.log(`Bet saved!
          Match: ${bet.homeTeam} vs ${bet.awayTeam}
          Bet: ${bet.market} - ${bet.line}
          Odds: ${bet.odds}
          Stake: R$ ${stake.toFixed(2)}
          Potential Winnings: R$ ${(stake * bet.odds).toFixed(2)}`);
        handleCloseSaveModal();
    };

    const filteredBets = activeMarket === 'All'
        ? bets
        : bets.filter(bet => bet.market === activeMarket);

    return (
        <div className="w-full h-auto">
            <FilterMenu activeMarket={activeMarket} onMarketChange={setActiveMarket} />

            {/* Grid de Apostas */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 content-start">
                {filteredBets.map(bet => (
                    <BetCard key={bet.id} bet={bet} onSaveBet={handleOpenSaveModal} onOpenStats={handleOpenStats} />
                ))}
            </div>
            {selectedBetForStats && mockMatchStatsData[selectedBetForStats.matchId] && <MatchStatsModal bet={selectedBetForStats} stats={mockMatchStatsData[selectedBetForStats.matchId]} onClose={handleCloseStats} />}
            {betToSave && <SaveBetModal bet={betToSave} defaultStake={defaultStake} onClose={handleCloseSaveModal} onConfirm={handleConfirmSave} />}
        </div>
    );
};

export default BetsDashboard;