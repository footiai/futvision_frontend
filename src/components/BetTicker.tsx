'use client';

import React from 'react';

// --- Ícone Simples ---
const LayersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400/80">
        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
        <polyline points="2 17 12 22 22 17"></polyline>
        <polyline points="2 12 12 17 22 12"></polyline>
    </svg>
);


// --- Dados Mockados (com odds individuais) ---
const mockMultiplesData = [
    { 
        id: 1, user: 'Alex_G', totalOdds: 8.41, winnings: 420.50,
        bets: [
            { homeTeam: 'Real Madrid', awayTeam: 'Atl. Madrid', market: '1x2', line: 'Real Madrid', odds: 1.95 },
            { homeTeam: 'Arsenal', awayTeam: 'Tottenham', market: 'Both Teams to Score', line: 'Yes', odds: 1.66 },
            { homeTeam: 'Bayern M.', awayTeam: 'B. Dortmund', market: 'Total Goals', line: 'Over 2.5', odds: 2.60 },
        ] 
    },
    { 
        id: 2, user: 'Bia_Costa', totalOdds: 12.30, winnings: 615.00,
        bets: [
            { homeTeam: 'Flamengo', awayTeam: 'Palmeiras', market: '1x2', line: 'Flamengo', odds: 2.10 },
            { homeTeam: 'PSG', awayTeam: 'O. Lyon', market: 'Total Goals', line: 'Over 2.5', odds: 1.80 },
            { homeTeam: 'Man City', awayTeam: 'Liverpool', market: 'Both Teams to Score', line: 'Yes', odds: 3.25 },
        ] 
    },
    { 
        id: 3, user: 'Carlos.S', totalOdds: 5.50, winnings: 275.00,
        bets: [
            { homeTeam: 'Juventus', awayTeam: 'Inter Milan', market: 'Total Goals', line: 'Under 2.5', odds: 2.20 },
            { homeTeam: 'B. Dortmund', awayTeam: 'RB Leipzig', market: 'Both Teams to Score', line: 'Yes', odds: 2.50 },
        ] 
    },
    { 
        id: 4, user: 'Dani_R', totalOdds: 9.10, winnings: 455.00,
        bets: [
            { homeTeam: 'Benfica', awayTeam: 'FC Porto', market: '1x2', line: 'Benfica', odds: 2.80 },
            { homeTeam: 'AC Milan', awayTeam: 'Napoli', market: 'Total Goals', line: 'Over 2.5', odds: 3.25 },
        ] 
    },
    { 
        id: 5, user: 'Leo_Fut', totalOdds: 21.40, winnings: 1070.00,
        bets: [
            { homeTeam: 'Liverpool', awayTeam: 'Man United', market: '1x2', line: 'Liverpool', odds: 1.80 },
            { homeTeam: 'Atl. Madrid', awayTeam: 'Sevilla', market: 'Total Goals', line: 'Under 2.5', odds: 4.20 },
            { homeTeam: 'Ajax', awayTeam: 'PSV', market: 'Both Teams to Score', line: 'Yes', odds: 2.80 },
        ] 
    },
     { 
        id: 6, user: 'Vini_Trader', totalOdds: 6.20, winnings: 310.00,
        bets: [
            { homeTeam: 'Tottenham', awayTeam: 'Chelsea', market: 'Total Goals', line: 'Over 2.5', odds: 3.10 },
            { homeTeam: 'RB Leipzig', awayTeam: 'Leverkusen', market: 'Both Teams to Score', line: 'Yes', odds: 2.00 },
        ] 
    },
];

// --- Função para Anonimizar o Nome de Usuário ---
const anonymizeUser = (user: string) => {
    const parts = user.replace(/[_.]/g, ' ').split(' ');
    if (parts.length > 1 && parts[1]) {
        return `${parts[0]} ${parts[1].charAt(0)}.`;
    }
    return parts[0];
};


// --- Componente para Cada Múltipla no Ticker (Design aprimorado) ---
const MultipleTickerItem: React.FC<{ item: typeof mockMultiplesData[0] }> = ({ item }) => (
    <div className="flex-shrink-0 w-96 bg-gray-900/60 backdrop-blur-lg border border-gray-800 rounded-2xl p-4 flex flex-col gap-3 shadow-lg shadow-cyan-900/20">
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
                <LayersIcon />
                <div>
                    <p className="text-white font-bold text-sm">Múltiple Ganadora</p>
                    <p className="text-gray-400 text-xs">{anonymizeUser(item.user)} acertou {item.bets.length} jogos</p>
                </div>
            </div>
            <div className="text-right">
                <p className="text-2xl font-bold text-green-400">${item.winnings.toFixed(2)}</p>
                <p className="text-sm font-semibold text-cyan-400">@{item.totalOdds.toFixed(2)}</p>
            </div>
        </div>
        <div className="space-y-2">
            {item.bets.slice(0, 3).map((bet, index) => (
                <div key={index} className="bg-black/30 p-2 rounded-md">
                    <p className="text-xs text-gray-400 truncate mb-1">{bet.homeTeam} vs {bet.awayTeam}</p>
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-[10px] text-cyan-400 font-semibold tracking-wider uppercase">{bet.market}</p>
                            <p className="text-sm text-white font-bold">{bet.line}</p>
                        </div>
                        <div className="text-lg font-bold text-yellow-300">
                            {bet.odds.toFixed(2)}
                        </div>
                    </div>
                </div>
            ))}
            {item.bets.length > 3 && <p className="text-center text-gray-500 text-xs pt-1">+{item.bets.length - 3} más</p>}
        </div>
    </div>
);


// --- Componente Principal do Ticker ---
const LiveBetsTicker = () => {
    const extendedTickerData = [...mockMultiplesData, ...mockMultiplesData];

    return (
        <div className="w-full border-y border-gray-800/60 py-4 overflow-hidden group">
            <style>{`
                @keyframes scroll {
                    from { transform: translateX(0); }
                    to { transform: translateX(-100%); }
                }
                .animate-scroll {
                    animation: scroll 80s linear infinite;
                }
                .group:hover .animate-scroll {
                    animation-play-state: paused;
                }
            `}</style>

            <div className="flex gap-6 animate-scroll">
                {extendedTickerData.map((item, index) => (
                    <MultipleTickerItem key={`${item.id}-${index}`} item={item} />
                ))}
            </div>
        </div>
    );
};


// --- Componente de Exemplo para Visualização ---
const App = () => {
    return (
        <div className="bg-gray-900 min-h-screen font-sans text-white">
            <header className="fixed top-0 left-0 w-full z-50">
                 <div className="h-16 bg-gray-900/80 backdrop-blur-lg flex items-center px-8 border-b border-gray-800">
                    <h1 className="text-xl font-bold tracking-wider">FUT VISION</h1>
                </div>
                <LiveBetsTicker />
            </header>
            
            {/* A área de conteúdo principal foi removida conforme solicitado */}
        </div>
    );
};

export default LiveBetsTicker;


