import React, { useState, useMemo } from 'react';

// --- TYPE DEFINITIONS for Bet Statement ---
type BetStatus = 'won' | 'lost' | 'pending';

type StatementBet = {
    id: number;
    matchId: string;
    country: string;
    countryCode: string;
    league: string;
    date: string;
    homeTeam: string;
    awayTeam: string;
    finalScore: string; // e.g., "2-1" or "-" for pending
    market: '1x2' | 'Both Teams to Score' | 'Total Goals';
    line: string; // e.g., "Arsenal", "Yes", "Over 2.5"
    odds: number;
    stake: number;
    status: BetStatus;
};

// --- MOCK DATA for Bet Statement ---
const mockStatementBets: StatementBet[] = [
    { id: 101, matchId: "9288510", country: 'England', countryCode: 'GB', league: 'Premier League', date: '2025-09-21', homeTeam: 'Arsenal', awayTeam: 'Tottenham', finalScore: '3-1', market: 'Both Teams to Score', line: 'Yes', odds: 1.66, stake: 25.00, status: 'won' },
    { id: 102, matchId: "10388500", country: 'Spain', countryCode: 'ES', league: 'La Liga', date: '2025-09-21', homeTeam: 'Real Madrid', awayTeam: 'Atl. Madrid', finalScore: '1-1', market: '1x2', line: 'Real Madrid', odds: 1.95, stake: 50.00, status: 'lost' },
    { id: 103, matchId: "10715500", country: 'Germany', countryCode: 'DE', league: 'Bundesliga', date: '2025-09-21', homeTeam: 'Bayern Munich', awayTeam: 'B. Dortmund', finalScore: '2-2', market: 'Total Goals', line: 'Over 3.5', odds: 2.20, stake: 15.00, status: 'won' },
    { id: 104, matchId: "10715501", country: 'Italy', countryCode: 'IT', league: 'Serie A', date: '2025-09-22', homeTeam: 'Inter', awayTeam: 'Milan', finalScore: '1-0', market: 'Both Teams to Score', line: 'Yes', odds: 1.80, stake: 30.00, status: 'lost' },
    { id: 105, matchId: "10715502", country: 'France', countryCode: 'FR', league: 'Ligue 1', date: '2025-09-23', homeTeam: 'PSG', awayTeam: 'Monaco', finalScore: '-', market: '1x2', line: 'PSG', odds: 1.50, stake: 100.00, status: 'pending' },
    { id: 106, matchId: "10715503", country: 'Portugal', countryCode: 'PT', league: 'Primeira Liga', date: '2025-09-22', homeTeam: 'Benfica', awayTeam: 'FC Porto', finalScore: '0-0', market: 'Total Goals', line: 'Under 2.5', odds: 1.90, stake: 20.00, status: 'won' },
    { id: 107, matchId: "11834501", country: 'Netherlands', countryCode: 'NL', league: 'Eredivisie', date: '2025-09-20', homeTeam: 'Ajax', awayTeam: 'PSV Eindhoven', finalScore: '2-1', market: 'Total Goals', line: 'Over 2.5', odds: 1.75, stake: 40.00, status: 'won' },
    { id: 108, matchId: "11834502", country: 'Scotland', countryCode: 'GB-SCT', league: 'Premiership', date: '2025-09-20', homeTeam: 'Celtic', awayTeam: 'Rangers', finalScore: '1-2', market: '1x2', line: 'Celtic', odds: 2.10, stake: 25.00, status: 'lost' },
    { id: 109, matchId: "11834503", country: 'Italy', countryCode: 'IT', league: 'Serie A', date: '2025-09-24', homeTeam: 'Juventus', awayTeam: 'Napoli', finalScore: '-', market: 'Both Teams to Score', line: 'Yes', odds: 1.85, stake: 35.00, status: 'pending' },
    { id: 110, matchId: "11834504", country: 'Portugal', countryCode: 'PT', league: 'Primeira Liga', date: '2025-09-19', homeTeam: 'Sporting CP', awayTeam: 'Braga', finalScore: '2-1', market: 'Both Teams to Score', line: 'Yes', odds: 1.70, stake: 50.00, status: 'won' },
    { id: 111, matchId: "11834505", country: 'France', countryCode: 'FR', league: 'Ligue 1', date: '2025-09-19', homeTeam: 'Marseille', awayTeam: 'Lyon', finalScore: '1-1', market: 'Total Goals', line: 'Over 2.5', odds: 1.95, stake: 20.00, status: 'lost' },
    { id: 112, matchId: "11834506", country: 'Belgium', countryCode: 'BE', league: 'Jupiler Pro League', date: '2025-09-18', homeTeam: 'Club Brugge', awayTeam: 'Anderlecht', finalScore: '2-0', market: '1x2', line: 'Club Brugge', odds: 1.80, stake: 60.00, status: 'won' },
    { id: 113, matchId: "11834507", country: 'Turkey', countryCode: 'TR', league: 'Süper Lig', date: '2025-09-18', homeTeam: 'Galatasaray', awayTeam: 'Fenerbahçe', finalScore: '1-0', market: 'Both Teams to Score', line: 'Yes', odds: 1.60, stake: 45.00, status: 'lost' },
    { id: 114, matchId: "11834508", country: 'Spain', countryCode: 'ES', league: 'La Liga', date: '2025-09-25', homeTeam: 'Sevilla', awayTeam: 'Real Betis', finalScore: '-', market: 'Total Goals', line: 'Under 2.5', odds: 2.05, stake: 10.00, status: 'pending' },
    { id: 115, matchId: "11834509", country: 'England', countryCode: 'GB', league: 'Premier League', date: '2025-09-17', homeTeam: 'Liverpool', awayTeam: 'Man City', finalScore: '3-2', market: 'Total Goals', line: 'Over 2.5', odds: 1.88, stake: 75.00, status: 'won' },
    { id: 116, matchId: "11834510", country: 'Italy', countryCode: 'IT', league: 'Serie A', date: '2025-09-17', homeTeam: 'AC Milan', awayTeam: 'AS Roma', finalScore: '0-1', market: '1x2', line: 'AC Milan', odds: 2.00, stake: 30.00, status: 'lost' },
];

// --- UI ICONS ---
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
const XCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>;
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const XIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);

// --- Bet Statement Item (List Version) ---
const StatementListItem: React.FC<{ bet: StatementBet }> = ({ bet }) => {
    const statusConfig = {
        won: { icon: <CheckCircleIcon />, textColor: 'text-green-400', borderColor: 'border-green-400/50' },
        lost: { icon: <XCircleIcon />, textColor: 'text-red-400', borderColor: 'border-red-400/50' },
        pending: { icon: <ClockIcon />, textColor: 'text-gray-400', borderColor: 'border-gray-400/50' },
    };
    const config = statusConfig[bet.status];
    const profit = bet.status === 'won' ? (bet.stake * bet.odds) - bet.stake : (bet.status === 'lost' ? -bet.stake : 0);

    return (
        <div className="bg-black/20 hover:bg-black/40 border-b border-gray-800 p-3 grid grid-cols-12 gap-3 items-center transition-colors duration-200">
            {/* Status Icon */}
            <div className={`col-span-1 flex justify-center items-center h-full ${config.textColor}`}>
                {config.icon}
            </div>

            {/* Match Info */}
            <div className="col-span-5">
                <p className="font-bold text-white text-sm truncate">{bet.homeTeam} vs {bet.awayTeam}</p>
                <p className="text-xs text-gray-400">{bet.league}</p>
            </div>

            {/* Bet Info */}
            <div className="col-span-3">
                <p className="font-semibold text-white text-sm">{bet.line}</p>
                <p className="text-xs text-gray-400">{bet.market} @ {bet.odds.toFixed(2)}</p>
            </div>

            {/* Financial Info */}
            <div className={`col-span-3 text-right font-mono text-sm font-semibold ${profit > 0 ? 'text-green-400' : profit < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                {profit > 0 ? '+' : ''}R$ {profit.toFixed(2)}
            </div>
        </div>
    );
};

// --- Bet Statement Modal ---
const BetStatementModal: React.FC<{ isOpen: boolean; onClose: () => void; t?: (key: string) => string }> = ({ isOpen, onClose, t }) => {
    const [filter, setFilter] = useState<BetStatus | 'all'>('all');

    const filteredBets = useMemo(() => {
        const sortedBets = [...mockStatementBets].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        if (filter === 'all') return sortedBets;
        return sortedBets.filter(bet => bet.status === filter);
    }, [filter]);

    const summary = useMemo(() => {
        const settledBets = mockStatementBets.filter(b => b.status !== 'pending');
        const wonBets = settledBets.filter(b => b.status === 'won');
        const totalStaked = mockStatementBets.reduce((sum, bet) => sum + bet.stake, 0);
        const totalReturned = wonBets.reduce((sum, bet) => sum + (bet.stake * bet.odds), 0);
        const profit = totalReturned - settledBets.reduce((sum, bet) => sum + bet.stake, 0);
        const winRate = settledBets.length > 0 ? (wonBets.length / settledBets.length) * 100 : 0;
        return { totalStaked, profit, winRate };
    }, []);

    if (!isOpen) return null;

    const FilterButton: React.FC<{ status: BetStatus | 'all', label: string }> = ({ status, label }) => (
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
                    <h2 className="text-lg font-bold text-white">{t ? t('statement.title') : 'Extrato de Apostas'}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors"><XIcon /></button>
                </div>

                {/* Summary & Filters */}
                <div className="flex-shrink-0 p-4 space-y-4">
                    <div className="grid grid-cols-3 gap-3 text-center text-white">
                        <div className="bg-black/20 p-2 rounded-lg"><div className="text-xl font-bold text-cyan-400">{summary.winRate.toFixed(1)}%</div><div className="text-[10px] text-gray-400 uppercase tracking-wider">{t ? t('statement.win_rate') : 'Taxa de Vitória'}</div></div>
                        <div className="bg-black/20 p-2 rounded-lg"><div className="text-xl font-bold">R$ {summary.totalStaked.toFixed(2)}</div><div className="text-[10px] text-gray-400 uppercase tracking-wider">{t ? t('statement.total_staked') : 'Total Apostado'}</div></div>
                        <div className={`bg-black/20 p-2 rounded-lg ${summary.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}><div className="text-xl font-bold">{summary.profit >= 0 ? '+' : ''}R$ {summary.profit.toFixed(2)}</div><div className="text-[10px] text-gray-400 uppercase tracking-wider">{t ? t('statement.profit_loss') : 'Lucro / Prejuízo'}</div></div>
                    </div>
                    <div className="flex justify-center items-center gap-2">
                        <FilterButton status="all" label={t ? t('statement.all') : 'Todas'} />
                        <FilterButton status="won" label={t ? t('statement.won') : 'Ganhas'} />
                        <FilterButton status="lost" label={t ? t('statement.lost') : 'Perdidas'} />
                        <FilterButton status="pending" label={t ? t('statement.pending') : 'Em Aberto'} />
                    </div>
                </div>

                {/* Bet List */}
                <div className="flex-grow overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 border-t border-gray-800">
                    {filteredBets.length > 0 ? (
                        <div className="bg-gray-800/30 rounded-b-lg">
                            {filteredBets.map(bet => <StatementListItem key={bet.id} bet={bet} />)}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <p className="text-gray-500">{t ? t('statement.no_bets') : 'Nenhuma aposta encontrada.'}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BetStatementModal;