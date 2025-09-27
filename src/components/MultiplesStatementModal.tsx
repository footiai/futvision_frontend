import React, { useState, useMemo } from 'react';

// --- TYPE DEFINITIONS for Multiples Statement ---
type MultipleStatus = 'won' | 'lost' | 'pending';

type MultipleBet = {
    id: number;
    createdAt: string;
    totalOdds: number;
    stake: number;
    potentialWinnings: number;
    actualWinnings: number;
    status: MultipleStatus;
    bets: {
        matchId: string;
        homeTeam: string;
        awayTeam: string;
        market: string;
        line: string;
        odds: number;
    }[];
};

// --- MOCK DATA for Multiples Statement ---
const mockMultiplesData: MultipleBet[] = [
    {
        id: 201,
        createdAt: '2025-09-21',
        totalOdds: 8.41,
        stake: 25.00,
        potentialWinnings: 210.25,
        actualWinnings: 210.25,
        status: 'won',
        bets: [
            { matchId: "9288510", homeTeam: 'Arsenal', awayTeam: 'Tottenham', market: 'Both Teams to Score', line: 'Yes', odds: 1.66 },
            { matchId: "10388500", homeTeam: 'Real Madrid', awayTeam: 'Atl. Madrid', market: '1x2', line: 'Real Madrid', odds: 1.95 },
            { matchId: "10715500", homeTeam: 'Bayern Munich', awayTeam: 'B. Dortmund', market: 'Total Goals', line: 'Over 3.5', odds: 2.20 },
        ]
    },
    {
        id: 202,
        createdAt: '2025-09-22',
        totalOdds: 12.30,
        stake: 50.00,
        potentialWinnings: 615.00,
        actualWinnings: 0,
        status: 'lost',
        bets: [
            { matchId: "10715501", homeTeam: 'Inter', awayTeam: 'Milan', market: 'Both Teams to Score', line: 'Yes', odds: 1.80 },
            { matchId: "10715502", homeTeam: 'PSG', awayTeam: 'Monaco', market: '1x2', line: 'PSG', odds: 1.50 },
            { matchId: "10715503", homeTeam: 'Benfica', awayTeam: 'FC Porto', market: 'Total Goals', line: 'Under 2.5', odds: 1.90 },
        ]
    },
    {
        id: 203,
        createdAt: '2025-09-23',
        totalOdds: 5.50,
        stake: 15.00,
        potentialWinnings: 82.50,
        actualWinnings: 82.50,
        status: 'won',
        bets: [
            { matchId: "11834501", homeTeam: 'Ajax', awayTeam: 'PSV Eindhoven', market: 'Total Goals', line: 'Over 2.5', odds: 1.75 },
            { matchId: "11834502", homeTeam: 'Celtic', awayTeam: 'Rangers', market: '1x2', line: 'Celtic', odds: 2.10 },
        ]
    },
    {
        id: 204,
        createdAt: '2025-09-24',
        totalOdds: 21.40,
        stake: 10.00,
        potentialWinnings: 214.00,
        actualWinnings: 0,
        status: 'pending',
        bets: [
            { matchId: "11834503", homeTeam: 'Juventus', awayTeam: 'Napoli', market: 'Both Teams to Score', line: 'Yes', odds: 1.85 },
            { matchId: "11834504", homeTeam: 'Sporting CP', awayTeam: 'Braga', market: 'Both Teams to Score', line: 'Yes', odds: 1.70 },
            { matchId: "11834505", homeTeam: 'Marseille', awayTeam: 'Lyon', market: 'Total Goals', line: 'Over 2.5', odds: 1.95 },
        ]
    },
];

// --- UI ICONS ---
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
const XCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>;
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const XIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);

// --- Multiple Item Component ---
const MultipleItem: React.FC<{ multiple: MultipleBet }> = ({ multiple }) => {
    const statusConfig = {
        won: { icon: <CheckCircleIcon />, textColor: 'text-green-400', bgColor: 'bg-green-900/20' },
        lost: { icon: <XCircleIcon />, textColor: 'text-red-400', bgColor: 'bg-red-900/20' },
        pending: { icon: <ClockIcon />, textColor: 'text-gray-400', bgColor: 'bg-gray-900/20' },
    };
    const config = statusConfig[multiple.status];
    const profit = multiple.status === 'won' ? multiple.actualWinnings - multiple.stake : (multiple.status === 'lost' ? -multiple.stake : 0);

    return (
        <div className={`bg-black/20 hover:bg-black/40 border-b border-gray-800 p-4 rounded-lg mb-3 ${config.bgColor}`}>
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                    <div className={config.textColor}>{config.icon}</div>
                    <div>
                        <p className="font-bold text-white text-sm">Múltiple #{multiple.id}</p>
                        <p className="text-xs text-gray-400">{new Date(multiple.createdAt).toLocaleDateString('es-ES')}</p>
                    </div>
                </div>
                <div className={`text-right font-mono text-sm font-semibold ${profit > 0 ? 'text-green-400' : profit < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                    {profit > 0 ? '+' : ''}R$ {profit.toFixed(2)}
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs text-gray-400 mb-3">
                <div><span className="text-cyan-400 font-semibold">{multiple.totalOdds.toFixed(2)}</span><br />Cuota Total</div>
                <div><span className="text-white font-semibold">R$ {multiple.stake.toFixed(2)}</span><br />Stake</div>
                <div><span className="text-yellow-400 font-semibold">{multiple.bets.length}</span><br />Apuestas</div>
            </div>

            <div className="space-y-1">
                {multiple.bets.slice(0, 2).map((bet, index) => (
                    <div key={index} className="bg-black/30 p-2 rounded text-xs">
                        <p className="text-gray-400 truncate">{bet.homeTeam} vs {bet.awayTeam}</p>
                        <p className="text-white">{bet.line} @{bet.odds.toFixed(2)}</p>
                    </div>
                ))}
                {multiple.bets.length > 2 && (
                    <p className="text-center text-gray-500 text-xs pt-1">+ {multiple.bets.length - 2} más</p>
                )}
            </div>
        </div>
    );
};

// --- Multiples Statement Modal ---
const MultiplesStatementModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    const [filter, setFilter] = useState<MultipleStatus | 'all'>('all');

    const filteredMultiples = useMemo(() => {
        const sortedMultiples = [...mockMultiplesData].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        if (filter === 'all') return sortedMultiples;
        return sortedMultiples.filter(multiple => multiple.status === filter);
    }, [filter]);

    const summary = useMemo(() => {
        const settledMultiples = mockMultiplesData.filter(m => m.status !== 'pending');
        const wonMultiples = settledMultiples.filter(m => m.status === 'won');
        const totalStaked = mockMultiplesData.reduce((sum, m) => sum + m.stake, 0);
        const totalReturned = wonMultiples.reduce((sum, m) => sum + m.actualWinnings, 0);
        const profit = totalReturned - settledMultiples.reduce((sum, m) => sum + m.stake, 0);
        const winRate = settledMultiples.length > 0 ? (wonMultiples.length / settledMultiples.length) * 100 : 0;
        return { totalStaked, profit, winRate };
    }, []);

    if (!isOpen) return null;

    const FilterButton: React.FC<{ status: MultipleStatus | 'all', label: string }> = ({ status, label }) => (
        <button
            onClick={() => setFilter(status)}
            className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 ${
                filter === status
                    ? 'bg-cyan-400 text-black shadow-md shadow-cyan-500/30'
                    : 'bg-gray-800/60 text-gray-300 hover:bg-gray-700/80'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in" onClick={onClose}>
            <div
                className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-gray-900/80 border border-gray-700/50 rounded-2xl shadow-2xl shadow-cyan-500/20 aurora-background"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex-shrink-0 p-4 border-b border-gray-800 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-white">Extracto de Múltiples</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors"><XIcon /></button>
                </div>

                {/* Summary & Filters */}
                <div className="flex-shrink-0 p-4 space-y-4">
                    <div className="grid grid-cols-3 gap-3 text-center text-white">
                        <div className="bg-black/20 p-2 rounded-lg"><div className="text-xl font-bold text-cyan-400">{summary.winRate.toFixed(1)}%</div><div className="text-[10px] text-gray-400 uppercase tracking-wider">Tasa de Victorias</div></div>
                        <div className="bg-black/20 p-2 rounded-lg"><div className="text-xl font-bold">R$ {summary.totalStaked.toFixed(2)}</div><div className="text-[10px] text-gray-400 uppercase tracking-wider">Total Apostado</div></div>
                        <div className={`bg-black/20 p-2 rounded-lg ${summary.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}><div className="text-xl font-bold">{summary.profit >= 0 ? '+' : ''}R$ {summary.profit.toFixed(2)}</div><div className="text-[10px] text-gray-400 uppercase tracking-wider">Ganancia / Pérdida</div></div>
                    </div>
                    <div className="flex justify-center items-center gap-2">
                        <FilterButton status="all" label="Todas" />
                        <FilterButton status="won" label="Ganadas" />
                        <FilterButton status="lost" label="Perdidas" />
                        <FilterButton status="pending" label="Pendientes" />
                    </div>
                </div>

                {/* Multiples List */}
                <div className="flex-grow overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 border-t border-gray-800 p-4">
                    {filteredMultiples.length > 0 ? (
                        <div className="space-y-3">
                            {filteredMultiples.map(multiple => <MultipleItem key={multiple.id} multiple={multiple} />)}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <p className="text-gray-500">No se encontraron múltiplas.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MultiplesStatementModal;