import React, { useState, useEffect, useRef, ReactNode } from 'react';

// --- TYPE DEFINITIONS for Match Stats ---
type LastFiveMatch = {
    result: 'W' | 'D' | 'L';
};

type Bet = {
    id: number;
    matchId: string;
    country: string;
    countryCode: string;
    league: string;
    date: string;
    time: string;
    homeTeam: string;
    awayTeam: string;
    market: string;
    line: string;
    odds: number;
};

type MatchStats = {
    match_id: string;
    h2h_total_matches: number;
    h2h_home_wins: number;
    h2h_away_wins: number;
    h2h_draws: number;
    h2h_home_avg_first_half_goals: string;
    h2h_home_avg_second_half_goals: string;
    h2h_away_avg_first_half_goals: string;
    h2h_away_avg_second_half_goals: string;
    stats_home_avg_goals_scored: string;
    stats_home_avg_goals_conceded: string;
    stats_home_avg_first_half_goals: string;
    stats_home_avg_second_half_goals: string;
    stats_home_win_rate: string;
    stats_home_attack_efficiency: string;
    stats_home_shot_accuracy: string;
    stats_away_avg_goals_scored: string;
    stats_away_avg_goals_conceded: string;
    stats_away_avg_first_half_goals: string;
    stats_away_avg_second_half_goals: string;
    stats_away_win_rate: string;
    stats_away_attack_efficiency: string;
    stats_away_shot_accuracy: string;
    stats_home_last_five: LastFiveMatch[];
    stats_away_last_five: LastFiveMatch[];
};

// --- Reusable Magnetic Effect Component ---
const Magnetic: React.FC<{ children: ReactNode }> = ({ children }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
        if (ref.current) {
            const { clientX, clientY } = e;
            const { height, width, left, top } = ref.current.getBoundingClientRect();
            const middleX = clientX - (left + width / 2);
            const middleY = clientY - (top + height / 2);
            setPosition({ x: middleX * 0.1, y: middleY * 0.1 });
        }
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    const { x, y } = position;

    return (
        <div ref={ref} onMouseMove={handleMouse} onMouseLeave={reset} style={{ position: 'relative', transition: 'transform 0.1s linear', transform: `translate(${x}px, ${y}px)` }}>
            {children}
        </div>
    );
};

// --- UI Icons ---
const BookmarkIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>);
const BarChartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></svg>);
const ChevronRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>);
const XIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);
const CheckIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>);
const DollarSignIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>);


// --- Mock Data ---
const mockBets: Bet[] = [
    { id: 1, matchId: "9288510", country: 'England', countryCode: 'GB', league: 'Premier League', date: '2025-09-21', time: '12:30', homeTeam: 'Arsenal', awayTeam: 'Tottenham', market: 'Both Teams to Score', line: 'Yes', odds: 1.66 },
    { id: 2, matchId: "10388500", country: 'Spain', countryCode: 'ES', league: 'La Liga', date: '2025-09-21', time: '20:00', homeTeam: 'Real Madrid', awayTeam: 'Atl. Madrid', market: '1x2', line: 'Real Madrid', odds: 1.95 },
    { id: 3, matchId: "10715500", country: 'Germany', countryCode: 'DE', league: 'Bundesliga', date: '2025-09-21', time: '14:30', homeTeam: 'Bayern Munich', awayTeam: 'B. Dortmund', market: 'Total Goals', line: 'Over 3.5', odds: 2.20 },
];

const mockMatchStatsData: { [key: string]: MatchStats } = {
    "9288510": { "match_id": "9288510", "h2h_total_matches": 3, "h2h_home_wins": 1, "h2h_away_wins": 0, "h2h_draws": 2, "h2h_home_avg_first_half_goals": "0.33", "h2h_home_avg_second_half_goals": "1.67", "h2h_away_avg_first_half_goals": "1.00", "h2h_away_avg_second_half_goals": "0.67", "stats_home_avg_goals_scored": "2.06", "stats_home_avg_goals_conceded": "1.43", "stats_home_avg_first_half_goals": "0.91", "stats_home_avg_second_half_goals": "1.15", "stats_home_win_rate": "51.91", "stats_home_attack_efficiency": "49.77", "stats_home_shot_accuracy": "37.25", "stats_away_avg_goals_scored": "1.23", "stats_away_avg_goals_conceded": "1.29", "stats_away_avg_first_half_goals": "0.59", "stats_away_avg_second_half_goals": "0.65", "stats_away_win_rate": "31.61", "stats_away_attack_efficiency": "54.70", "stats_away_shot_accuracy": "34.36", "stats_home_last_five": [{ "result": "W" }, { "result": "L" }, { "result": "L" }, { "result": "L" }, { "result": "W" }], "stats_away_last_five": [{ "result": "L" }, { "result": "L" }, { "result": "W" }, { "result": "D" }, { "result": "W" }] },
    "10388500": { "match_id": "10388500", "h2h_total_matches": 0, "h2h_home_wins": 0, "h2h_away_wins": 0, "h2h_draws": 0, "h2h_home_avg_first_half_goals": "0.00", "h2h_home_avg_second_half_goals": "0.00", "h2h_away_avg_first_half_goals": "0.00", "h2h_away_avg_second_half_goals": "0.00", "stats_home_avg_goals_scored": "2.14", "stats_home_avg_goals_conceded": "0.57", "stats_home_avg_first_half_goals": "1.00", "stats_home_avg_second_half_goals": "1.14", "stats_home_win_rate": "71.43", "stats_home_attack_efficiency": "56.16", "stats_home_shot_accuracy": "34.89", "stats_away_avg_goals_scored": "1.37", "stats_away_avg_goals_conceded": "1.11", "stats_away_avg_first_half_goals": "0.57", "stats_away_avg_second_half_goals": "0.81", "stats_away_win_rate": "40.58", "stats_away_attack_efficiency": "59.75", "stats_away_shot_accuracy": "39.22", "stats_home_last_five": [{ "result": "W" }, { "result": "W" }, { "result": "L" }, { "result": "W" }, { "result": "D" }], "stats_away_last_five": [{ "result": "D" }, { "result": "D" }, { "result": "L" }, { "result": "D" }, { "result": "L" }] },
    "10715500": { "match_id": "10715500", "h2h_total_matches": 1, "h2h_home_wins": 1, "h2h_away_wins": 0, "h2h_draws": 0, "h2h_home_avg_first_half_goals": "2.00", "h2h_home_avg_second_half_goals": "0.00", "h2h_away_avg_first_half_goals": "0.00", "h2h_away_avg_second_half_goals": "1.00", "stats_home_avg_goals_scored": "1.48", "stats_home_avg_goals_conceded": "0.97", "stats_home_avg_first_half_goals": "0.52", "stats_home_avg_second_half_goals": "0.96", "stats_home_win_rate": "43.87", "stats_home_attack_efficiency": "36.64", "stats_home_shot_accuracy": "26.63", "stats_away_avg_goals_scored": "1.98", "stats_away_avg_goals_conceded": "0.82", "stats_away_avg_first_half_goals": "0.23", "stats_away_avg_second_half_goals": "1.76", "stats_away_win_rate": "66.67", "stats_away_attack_efficiency": "11.50", "stats_away_shot_accuracy": "9.76", "stats_home_last_five": [{ "result": "D" }, { "result": "W" }, { "result": "W" }, { "result": "D" }, { "result": "W" }], "stats_away_last_five": [{ "result": "L" }, { "result": "L" }, { "result": "W" }, { "result": "L" }, { "result": "W" }] },
};

// --- Bet Card Component ---
const BetCard: React.FC<{ bet: Bet; onOpenStats: (bet: Bet) => void; onSaveBet: (bet: Bet) => void; }> = ({ bet, onOpenStats, onSaveBet }) => {
    return (
        <div className="relative group bg-gray-900/40 backdrop-blur-md border border-gray-800 rounded-xl flex flex-col transition-all duration-300 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-1 overflow-hidden">
            <div className="relative bg-black/20 px-4 py-2 border-b border-gray-700/50">
                <div className="absolute top-0 left-1/4 w-1/2 h-px bg-cyan-400 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                        <img src={`https://flagcdn.com/w20/${bet.countryCode.toLowerCase()}.png`} alt={bet.country} className="w-5 h-auto rounded-sm" />
                        <span className="text-gray-300 font-semibold">{bet.league}</span>
                    </div>
                    <div className="text-gray-400 font-mono">{new Date(bet.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {bet.time}</div>
                </div>
            </div>
            <div className="p-4 flex flex-col space-y-3">
                <div className="flex items-center justify-around text-center">
                    <div className="flex flex-col items-center w-2/5 gap-1.5">
                        <img src={`https://placehold.co/64x64/111827/FFFFFF?text=${bet.homeTeam.substring(0, 1)}`} alt={`${bet.homeTeam} logo`} className="w-10 h-10 rounded-full bg-gray-800/50 border-2 border-transparent group-hover:border-gray-600 transition-colors" />
                        <span className="text-sm font-bold text-white leading-tight">{bet.homeTeam}</span>
                    </div>
                    <span className="text-gray-500 font-mono text-base">vs</span>
                    <div className="flex flex-col items-center w-2/5 gap-1.5">
                        <img src={`https://placehold.co/64x64/111827/FFFFFF?text=${bet.awayTeam.substring(0, 1)}`} alt={`${bet.awayTeam} logo`} className="w-10 h-10 rounded-full bg-gray-800/50 border-2 border-transparent group-hover:border-gray-600 transition-colors" />
                        <span className="text-sm font-bold text-white leading-tight">{bet.awayTeam}</span>
                    </div>
                </div>
                <div className="relative flex justify-between items-center bg-black/30 p-2.5 rounded-lg overflow-hidden">
                    <div className="absolute top-0 left-0 h-full w-1 bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="pl-2">
                        <div className="text-[11px] text-cyan-400 font-semibold tracking-wider uppercase">{bet.market}</div>
                        <div className="text-sm text-white font-bold">{bet.line}</div>
                    </div>
                    <div className="text-base font-bold text-white bg-gradient-to-br from-cyan-400 to-cyan-600 px-2 py-0.5 rounded-md shadow-lg shadow-cyan-500/20">{bet.odds.toFixed(2)}</div>
                </div>
                <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2">
                        <button onClick={() => onSaveBet(bet)} className="p-2 rounded-full bg-gray-800/60 text-gray-400 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all duration-200"><BookmarkIcon /></button>
                        <button onClick={() => onOpenStats(bet)} className="p-2 rounded-full bg-gray-800/60 text-gray-400 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all duration-200"><BarChartIcon /></button>
                    </div>
                    <Magnetic>
                        <button className="group/btn flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-black bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-lg shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-300">
                            <span>Go to Bet</span>
                            <span className="transition-transform duration-300 group-hover/btn:translate-x-1"><ChevronRightIcon /></span>
                        </button>
                    </Magnetic>
                </div>
            </div>
        </div>
    );
}

// --- NEW: Save Bet Modal Component ---
const SaveBetModal: React.FC<{ bet: Bet; defaultStake: number; onClose: () => void; onConfirm: (bet: Bet, stake: number) => void; }> = ({ bet, defaultStake, onClose, onConfirm }) => {
    const [stake, setStake] = useState<number>(defaultStake);
    const potentialWinnings = stake * bet.odds;

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    const handleStakeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setStake(value === '' ? 0 : parseFloat(value));
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in" onClick={onClose}>
            <div className="relative w-full max-w-md bg-gray-900/80 border border-gray-700/50 rounded-2xl shadow-2xl shadow-cyan-500/20 p-6 space-y-6 aurora-background-subtle" onClick={(e) => e.stopPropagation()}>
                <div className="text-center">
                    <h2 className="text-xl font-bold text-white">Confirmar Aposta</h2>
                    <p className="text-sm text-gray-400">Verifique os detalhes e confirme sua aposta.</p>
                </div>

                <div className="bg-black/30 border border-gray-700 rounded-lg overflow-hidden">
                    <div className="px-4 py-2 border-b border-gray-700/50">
                        <div className="flex justify-between items-center text-xs">
                            <div className="flex items-center gap-2">
                                <img src={`https://flagcdn.com/w20/${bet.countryCode.toLowerCase()}.png`} alt={bet.country} className="w-5 h-auto rounded-sm" />
                                <span className="text-gray-300 font-semibold">{bet.league}</span>
                            </div>
                            <div className="text-gray-400 font-mono">{new Date(bet.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit'})} - {bet.time}</div>
                        </div>
                    </div>
                    <div className="p-4 flex flex-col space-y-3">
                         <div className="flex items-center justify-around text-center">
                            <div className="flex flex-col items-center w-2/5 gap-1.5">
                                <img src={`https://placehold.co/64x64/111827/FFFFFF?text=${bet.homeTeam.substring(0, 1)}`} alt={`${bet.homeTeam} logo`} className="w-10 h-10 rounded-full bg-gray-800/50" />
                                <span className="text-sm font-bold text-white leading-tight">{bet.homeTeam}</span>
                            </div>
                            <span className="text-gray-500 font-mono text-base">vs</span>
                            <div className="flex flex-col items-center w-2/5 gap-1.5">
                                <img src={`https://placehold.co/64x64/111827/FFFFFF?text=${bet.awayTeam.substring(0, 1)}`} alt={`${bet.awayTeam} logo`} className="w-10 h-10 rounded-full bg-gray-800/50" />
                                <span className="text-sm font-bold text-white leading-tight">{bet.awayTeam}</span>
                            </div>
                        </div>
                        <div className="relative flex justify-between items-center bg-gray-800/50 p-2.5 rounded-lg">
                             <div className="pl-2">
                                <div className="text-[11px] text-cyan-400 font-semibold tracking-wider uppercase">{bet.market}</div>
                                <div className="text-sm text-white font-bold">{bet.line}</div>
                            </div>
                            <div className="text-base font-bold text-white bg-gradient-to-br from-cyan-400 to-cyan-600 px-2 py-0.5 rounded-md shadow-lg shadow-cyan-500/20">{bet.odds.toFixed(2)}</div>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="stake-input" className="block text-sm font-medium text-gray-300">Valor da Aposta (Stake)</label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">R$</span>
                        <input
                            type="number"
                            id="stake-input"
                            value={stake}
                            onChange={handleStakeChange}
                            className="w-full bg-gray-800/70 border border-gray-600 rounded-lg py-2.5 pl-9 pr-3 text-white text-lg font-semibold focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                            placeholder="0,00"
                        />
                    </div>
                     <button onClick={() => setStake(defaultStake)} className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors w-full text-right">
                        Usar stake padrão (R$ {defaultStake.toFixed(2)})
                    </button>
                </div>
                
                <div className="relative bg-gradient-to-br from-green-500/10 to-cyan-500/10 border border-green-400/20 rounded-lg p-4 text-center overflow-hidden">
                    <div className="absolute -top-4 -left-4 w-16 h-16 bg-green-400/20 rounded-full blur-2xl"></div>
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-cyan-400/20 rounded-full blur-2xl"></div>
                    <div className="flex items-center justify-center gap-2">
                        <DollarSignIcon />
                        <p className="text-sm font-semibold text-green-300 uppercase tracking-wider">Seu Retorno Potencial</p>
                    </div>
                    <p className="text-4xl font-bold text-white mt-1" style={{ textShadow: '0 0 15px rgba(56, 248, 182, 0.6)'}}>
                        R$ {potentialWinnings.toFixed(2)}
                    </p>
                </div>


                <div className="flex justify-end gap-3 pt-2">
                    <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-300 bg-gray-700/50 rounded-lg hover:bg-gray-600/50 transition-colors">
                        Cancelar
                    </button>
                     <Magnetic>
                        <button 
                            onClick={() => onConfirm(bet, stake)} 
                            className="group/btn flex items-center gap-2 px-4 py-2 text-sm font-semibold text-black bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-lg shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300"
                        >
                            <CheckIcon />
                            <span>Salvar Aposta</span>
                        </button>
                    </Magnetic>
                </div>
                 <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"><XIcon /></button>
            </div>
        </div>
    );
};

// --- Stats Modal Sub-components ---
const LastFiveGames: React.FC<{ games: LastFiveMatch[] }> = ({ games }) => {
    const getColor = (result: 'W' | 'D' | 'L') => ({ 'W': 'bg-green-500/70 border-green-400/80', 'L': 'bg-red-500/70 border-red-400/80', 'D': 'bg-gray-500/70 border-gray-400/80' }[result]);
    return (
        <div className="flex gap-1.5">
            {games.map((game, index) => <div key={index} className={`w-5 h-5 flex items-center justify-center text-[11px] font-bold text-white rounded-md border ${getColor(game.result)}`}>{game.result}</div>)}
        </div>
    );
};

const H2HSummary: React.FC<{ homeWins: number; awayWins: number; draws: number }> = ({ homeWins, awayWins, draws }) => (
    <div className="flex justify-around items-center text-center bg-black/20 py-2.5 rounded-lg">
        <div><div className="text-xl font-bold text-cyan-400">{homeWins}</div><div className="text-[11px] text-gray-300">Wins</div></div>
        <div><div className="text-xl font-bold text-gray-400">{draws}</div><div className="text-[11px] text-gray-300">Draws</div></div>
        <div><div className="text-xl font-bold text-white">{awayWins}</div><div className="text-[11px] text-gray-300">Wins</div></div>
    </div>
);

const StatItem: React.FC<{ label: string; value: string | number; isPercentage?: boolean }> = ({ label, value, isPercentage = false }) => (
    <div className="flex justify-between items-baseline bg-black/20 p-1.5 rounded-md transition-colors hover:bg-black/40">
        <span className="text-xs text-gray-400">{label}</span>
        <span className="text-sm font-bold text-white">{value}{isPercentage && '%'}</span>
    </div>
);

const TeamStatsColumn: React.FC<{ stats: any; lastFive: LastFiveMatch[] }> = ({ stats, lastFive }) => (
    <div className="bg-gray-800/30 p-3 rounded-lg space-y-3 border border-gray-700/50">
        <div>
            <h5 className="text-[11px] text-cyan-400 font-semibold mb-2 text-center tracking-wider">RECENT FORM</h5>
            <div className="flex justify-center"><LastFiveGames games={lastFive} /></div>
        </div>
        <div className="space-y-1.5">
            <StatItem label="Win Rate" value={parseFloat(stats.winRate).toFixed(2)} isPercentage />
            <StatItem label="Avg Goals Scored" value={parseFloat(stats.avgGoalsScored).toFixed(2)} />
            <StatItem label="Avg Goals Conceded" value={parseFloat(stats.avgGoalsConceded).toFixed(2)} />
            <StatItem label="Avg 1st Half Goals" value={parseFloat(stats.avgFirstHalfGoals).toFixed(2)} />
            <StatItem label="Avg 2nd Half Goals" value={parseFloat(stats.avgSecondHalfGoals).toFixed(2)} />
            <StatItem label="Attack Efficiency" value={parseFloat(stats.attackEfficiency).toFixed(2)} isPercentage />
            <StatItem label="Shot Accuracy" value={parseFloat(stats.shotAccuracy).toFixed(2)} isPercentage />
        </div>
    </div>
);

// --- Match Statistics Modal Component ---
const MatchStatsModal: React.FC<{ bet: Bet; stats: MatchStats; onClose: () => void }> = ({ bet, stats, onClose }) => {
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
                        <div className="flex flex-col items-center w-2/5 gap-2"><img src={`https://placehold.co/80x80/1f2937/FFFFFF?text=${bet.homeTeam.substring(0, 1)}`} alt={`${bet.homeTeam} logo`} className="w-14 h-14 rounded-full bg-gray-800 border-2 border-cyan-400/50" /><h2 className="text-lg font-bold text-white">{bet.homeTeam}</h2></div>
                        <div className="flex flex-col items-center pt-3">
                            <span className="text-xl font-mono text-gray-500">VS</span>
                            <div className="text-xs text-gray-400 font-mono mt-1 whitespace-nowrap">
                                {new Date(bet.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' })} - {bet.time}
                            </div>
                        </div>
                        <div className="flex flex-col items-center w-2/5 gap-2"><img src={`https://placehold.co/80x80/1f2937/FFFFFF?text=${bet.awayTeam.substring(0, 1)}`} alt={`${bet.awayTeam} logo`} className="w-14 h-14 rounded-full bg-gray-800 border-2 border-gray-600" /><h2 className="text-lg font-bold text-white">{bet.awayTeam}</h2></div>
                    </div>
                    <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors"><XIcon /></button>
                </div>
                <div className="space-y-6">
                    <div className="bg-black/20 p-3 rounded-lg border border-gray-800">
                        <h3 className="text-center text-sm font-bold text-cyan-400 mb-2 tracking-wider uppercase">Head-to-Head Analysis ({stats.h2h_total_matches} Games)</h3>
                        <H2HSummary homeWins={stats.h2h_home_wins} awayWins={stats.h2h_away_wins} draws={stats.h2h_draws} />
                        {stats.h2h_total_matches > 0 &&
                            <div className="grid grid-cols-2 gap-3 mt-3 text-center text-xs">
                                <div className="bg-gray-800/50 p-1.5 rounded-md"><div className="text-gray-400">Avg 1st Half Goals</div><div className="font-bold text-base tracking-wider">{parseFloat(stats.h2h_home_avg_first_half_goals).toFixed(2)} - {parseFloat(stats.h2h_away_avg_first_half_goals).toFixed(2)}</div></div>
                                <div className="bg-gray-800/50 p-1.5 rounded-md"><div className="text-gray-400">Avg 2nd Half Goals</div><div className="font-bold text-base tracking-wider">{parseFloat(stats.h2h_home_avg_second_half_goals).toFixed(2)} - {parseFloat(stats.h2h_away_avg_second_half_goals).toFixed(2)}</div></div>
                            </div>
                        }
                    </div>
                    <div>
                        <h3 className="text-center text-sm font-bold text-cyan-400 mb-2 tracking-wider uppercase">Team Performance Analysis</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            <TeamStatsColumn lastFive={stats.stats_home_last_five} stats={{ winRate: stats.stats_home_win_rate, avgGoalsScored: stats.stats_home_avg_goals_scored, avgGoalsConceded: stats.stats_home_avg_goals_conceded, avgFirstHalfGoals: stats.stats_home_avg_first_half_goals, avgSecondHalfGoals: stats.stats_home_avg_second_half_goals, attackEfficiency: stats.stats_home_attack_efficiency, shotAccuracy: stats.stats_home_shot_accuracy, }} />
                            <TeamStatsColumn lastFive={stats.stats_away_last_five} stats={{ winRate: stats.stats_away_win_rate, avgGoalsScored: stats.stats_away_avg_goals_scored, avgGoalsConceded: stats.stats_away_avg_goals_conceded, avgFirstHalfGoals: stats.stats_away_avg_first_half_goals, avgSecondHalfGoals: stats.stats_away_avg_second_half_goals, attackEfficiency: stats.stats_away_attack_efficiency, shotAccuracy: stats.stats_away_shot_accuracy, }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- Main Bets Dashboard Component ---
const BetsDashboard = () => {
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

    return (
        <div className="w-full max-w-5xl mx-auto pt-12 px-4 sm:px-8 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockBets.map(bet => <BetCard key={bet.id} bet={bet} onOpenStats={handleOpenStats} onSaveBet={handleOpenSaveModal} />)}
            </div>
            {selectedBetForStats && mockMatchStatsData[selectedBetForStats.matchId] && <MatchStatsModal bet={selectedBetForStats} stats={mockMatchStatsData[selectedBetForStats.matchId]} onClose={handleCloseStats} />}
            {betToSave && <SaveBetModal bet={betToSave} defaultStake={defaultStake} onClose={handleCloseSaveModal} onConfirm={handleConfirmSave} />}
        </div>
    )
}

// --- Main App Component ---
const App = () => {
    return (
        <div className="bg-gray-900 min-h-screen font-sans text-white overflow-x-hidden">
            <style>{`
                body { background-color: #111827; }
                @keyframes aurora-gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
                .aurora-background { background: radial-gradient(ellipse at top, rgba(56, 189, 248, 0.15), transparent 70%), radial-gradient(ellipse at bottom, rgba(139, 92, 246, 0.15), transparent 70%); background-size: 400% 400%; animation: aurora-gradient 15s ease infinite; }
                .aurora-background-subtle { background: radial-gradient(ellipse at 70% 30%, rgba(56, 189, 248, 0.1), transparent 80%), radial-gradient(ellipse at 30% 70%, rgba(139, 92, 246, 0.1), transparent 80%); background-size: 300% 300%; animation: aurora-gradient 20s ease infinite; }
                .animate-fade-in { animation: fadeIn 0.3s ease-out; }
                @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
                .scrollbar-thin { scrollbar-width: thin; scrollbar-color: #4b5563 #1f2937; }
                .scrollbar-thin::-webkit-scrollbar { width: 8px; }
                .scrollbar-thin::-webkit-scrollbar-track { background: #1f2937; }
                .scrollbar-thin::-webkit-scrollbar-thumb { background-color: #4b5563; border-radius: 20px; border: 3px solid #1f2937; }
                input[type="number"]::-webkit-inner-spin-button, 
                input[type="number"]::-webkit-outer-spin-button { 
                  -webkit-appearance: none; 
                  margin: 0; 
                }
                input[type="number"] {
                  -moz-appearance: textfield;
                }
            `}</style>
            <main>
                <BetsDashboard />
            </main>
        </div>
    );
};

export default App;

