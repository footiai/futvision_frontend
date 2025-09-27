'use client';

import * as React from 'react';
import { useState, useMemo, useRef, ReactNode } from 'react';

// --- Componentes Reutilizáveis e Ícones ---

const Magnetic: React.FC<{ children: ReactNode }> = ({ children }) => {
    // ... (código existente, sem alterações)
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
        <div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            style={{
                position: 'relative',
                transition: 'transform 0.1s linear',
                transform: `translate(${x}px, ${y}px)`,
            }}
        >
            {children}
        </div>
    );
};

const Logo = () => (
    <div className="flex flex-col items-center">
        <img src="https://i.ibb.co/wr6BTGwW/20250912-1508-Logo-Fut-Vision-remix-01k4zhr6hrfestyv3mnxxzez8g-1-1.png" alt="Fut Vision Logo" className="h-16 w-auto" />
        <h2 className="text-white text-xl font-bold tracking-widest mt-1 uppercase glow-text" >Multi Vision</h2>
    </div>
);


const PlusCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>);
const XIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);
const ArrowLeftIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>);
const AIIcon = () => (<div className="font-extrabold text-3xl tracking-wider bg-clip-text text-transparent bg-gradient-to-br from-cyan-300 to-cyan-500">AI</div>);
const EditIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>);


// --- Dados Mockados (com mais opções) ---
const mockBets = [
    // Bets de Hoje (24 de Setembro de 2025)
    { id: 1, date: '2025-09-24', time: '16:00', matchId: 1, country: 'England', countryCode: 'GB', league: 'Premier League', homeTeam: 'Arsenal', awayTeam: 'Tottenham', market: 'Ambos Equipos Anotan', line: 'Sí', odds: 1.66 },
    { id: 2, date: '2025-09-24', time: '17:00', matchId: 2, country: 'Spain', countryCode: 'ES', league: 'La Liga', homeTeam: 'Real Madrid', awayTeam: 'Atl. Madrid', market: '1x2', line: 'Real Madrid', odds: 1.95 },
    { id: 3, date: '2025-09-24', time: '15:30', matchId: 3, country: 'Germany', countryCode: 'DE', league: 'Bundesliga', homeTeam: 'Bayern Munich', awayTeam: 'B. Dortmund', market: 'Total de Goles', line: 'Más de 3.5', odds: 2.20 },
    { id: 10, date: '2025-09-24', time: '15:30', matchId: 4, country: 'Germany', countryCode: 'DE', league: 'Bundesliga', homeTeam: 'Bayer Leverkusen', awayTeam: 'RB Leipzig', market: 'Ambos Equipos Anotan', line: 'Sí', odds: 1.50 },
    
    // Bets de Amanhã (25 de Setembro de 2025)
    { id: 5, date: '2025-09-25', time: '20:00', matchId: 5, country: 'Brazil', countryCode: 'BR', league: 'Brasileirão', homeTeam: 'Flamengo', awayTeam: 'Palmeiras', market: '1x2', line: 'Empate', odds: 3.20 },
    { id: 6, date: '2025-09-25', time: '16:00', matchId: 6, country: 'France', countryCode: 'FR', league: 'Ligue 1', homeTeam: 'PSG', awayTeam: 'Olympique Lyon', market: 'Total de Goles', line: 'Menos de 2.5', odds: 2.50 },
    { id: 7, date: '2025-09-25', time: '16:30', matchId: 7, country: 'Portugal', countryCode: 'PT', league: 'Primeira Liga', homeTeam: 'Benfica', awayTeam: 'FC Porto', market: 'Ambos Equipos Anotan', line: 'No', odds: 2.00 },
    { id: 9, date: '2025-09-25', time: '15:45', matchId: 8, country: 'Italy', countryCode: 'IT', league: 'Serie A', homeTeam: 'AC Milan', awayTeam: 'Napoli', market: 'Total de Goles', line: 'Más de 2.5', odds: 2.10 },

    // Bets Adicionais
    { id: 11, date: '2025-09-26', time: '19:00', matchId: 9, country: 'Argentina', countryCode: 'AR', league: 'Liga Profesional', homeTeam: 'River Plate', awayTeam: 'Boca Juniors', market: '1x2', line: 'River Plate', odds: 2.10 },
    { id: 12, date: '2025-09-26', time: '21:00', matchId: 10, country: 'USA', countryCode: 'US', league: 'MLS', homeTeam: 'LA Galaxy', awayTeam: 'LAFC', market: 'Total de Goles', line: 'Más de 3.5', odds: 1.80 },
    { id: 13, date: '2025-09-26', time: '14:00', matchId: 11, country: 'England', countryCode: 'GB', league: 'Premier League', homeTeam: 'Man City', awayTeam: 'Chelsea', market: 'Ambos Equipos Anotan', line: 'Sí', odds: 1.75 },
    { id: 14, date: '2025-09-27', time: '16:00', matchId: 12, country: 'Spain', countryCode: 'ES', league: 'La Liga', homeTeam: 'Barcelona', awayTeam: 'Sevilla', market: '1x2', line: 'Barcelona', odds: 1.55 },
    { id: 15, date: '2025-09-27', time: '12:30', matchId: 13, country: 'Germany', countryCode: 'DE', league: 'Bundesliga', homeTeam: 'Eintracht Frankfurt', awayTeam: 'Werder Bremen', market: 'Total de Goles', line: 'Más de 2.5', odds: 1.60 },
    { id: 16, date: '2025-09-27', time: '19:45', matchId: 14, country: 'Italy', countryCode: 'IT', league: 'Serie A', homeTeam: 'Roma', awayTeam: 'Lazio', market: 'Ambos Equipos Anotan', line: 'No', odds: 2.05 },
    { id: 17, date: '2025-09-28', time: '20:30', matchId: 15, country: 'Portugal', countryCode: 'PT', league: 'Primeira Liga', homeTeam: 'Sporting CP', awayTeam: 'Braga', market: '1x2', line: 'Sporting CP', odds: 1.85 },
    { id: 18, date: '2025-09-28', time: '15:45', matchId: 16, country: 'Netherlands', countryCode: 'NL', league: 'Eredivisie', homeTeam: 'PSV', awayTeam: 'AZ Alkmaar', market: 'Total de Goles', line: 'Más de 3.5', odds: 2.30 },
];

// --- Componentes do Construtor de Apostas ---

const AvailableBetCard: React.FC<{ bet: typeof mockBets[0]; onSelect: () => void; isSelected: boolean; isMatchSelected: boolean; isDisabled?: boolean }> = ({ bet, onSelect, isSelected, isMatchSelected, isDisabled = false }) => {
    const isEffectivelyDisabled = isDisabled || isSelected || isMatchSelected;
    return (
        <div
            onClick={!isEffectivelyDisabled ? onSelect : undefined}
            className={`bg-gray-800/50 border border-gray-700 rounded-lg p-3 flex flex-col gap-2 transition-all duration-300 ${isEffectivelyDisabled ? 'opacity-40 cursor-not-allowed' : 'hover:border-cyan-500/50 hover:bg-gray-800 cursor-pointer'}`}
        >
            <div className="flex justify-between items-center text-xs text-gray-400">
                <div className="flex items-center gap-2">
                    <img src={`https://flagcdn.com/w20/${bet.countryCode.toLowerCase()}.png`} alt={bet.country} className="w-5 h-auto rounded-sm" />
                    <span>{bet.league}</span>
                </div>
                <div className="text-right">
                    <span>{bet.homeTeam} vs {bet.awayTeam}</span>
                    <div className="font-mono text-gray-500 text-[10px]">{new Date(`${bet.date}T${bet.time}:00Z`).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' })} - {bet.time}</div>
                </div>
            </div>
            <div className="flex justify-between items-center bg-black/30 p-2 rounded-md">
                <div>
                    <div className="text-[10px] text-cyan-400 font-semibold tracking-wider uppercase">{bet.market}</div>
                    <div className="text-sm text-white font-bold">{bet.line}</div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-lg font-bold text-white">{bet.odds.toFixed(2)}</div>
                    <div className={`text-cyan-400 ${isSelected ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
                        <PlusCircleIcon />
                    </div>
                </div>
            </div>
        </div>
    );
};

const BetSlipItem: React.FC<{ bet: typeof mockBets[0]; onRemove: () => void; }> = ({ bet, onRemove }) => (
    <div className="bg-gray-800/70 p-2.5 rounded-lg animate-fade-in">
        <div className="flex justify-between items-center">
            <div className="flex-grow">
                <p className="text-sm font-bold text-white">{bet.line}</p>
                <p className="text-xs text-gray-400 truncate">{bet.homeTeam} vs {bet.awayTeam}</p>
                <p className="text-[10px] text-gray-500 font-mono">{new Date(`${bet.date}T${bet.time}:00Z`).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' })} - {bet.time}</p>
            </div>
            <div className="flex items-center gap-3 pl-2">
                <span className="font-semibold text-cyan-400">{bet.odds.toFixed(2)}</span>
                <button onClick={onRemove} className="text-gray-500 hover:text-red-400 transition-colors">
                    <XIcon />
                </button>
            </div>
        </div>
    </div>
);

const MultipleBetBuilder: React.FC<{ onBack: () => void; initialBets?: typeof mockBets; isManualMode?: boolean }> = ({ onBack, initialBets = [], isManualMode = true }) => {
    const markets = ["Todos", "1x2", "Ambos Equipos Anotan", "Total de Goles"];
    const [activeMarket, setActiveMarket] = useState('Todos');
    const [selectedBets, setSelectedBets] = useState<typeof mockBets>(initialBets);
    const [stake, setStake] = useState(10);
    
    const [betsSource, setBetsSource] = useState([...mockBets]);
    const [currentPage, setCurrentPage] = useState(1);
    const BETS_PER_PAGE = 6;

    const handleSelectBet = (betToAdd: typeof mockBets[0]) => {
        if (!isManualMode) return;
        if (selectedBets.some(b => b.matchId === betToAdd.matchId)) {
            console.warn("A bet for this match is already in the slip.");
            return;
        }
        setSelectedBets(prev => [...prev, betToAdd]);
    };

    const handleRemoveBet = (betIdToRemove: number) => {
        setSelectedBets(prev => prev.filter(bet => bet.id !== betIdToRemove));
    };
    
    const handleClearSlip = () => setSelectedBets([]);

    const handleRandomRefresh = () => {
        const shuffleArray = (array: typeof mockBets) => {
            let currentIndex = array.length, randomIndex;
            while (currentIndex !== 0) {
                randomIndex = Math.floor(Math.random() * currentIndex);
                currentIndex--;
                [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
            }
            return array;
        };
        setBetsSource(shuffleArray([...mockBets]));
        setCurrentPage(1);
    };

    const filteredBets = useMemo(() => {
        if (activeMarket === 'Todos') return betsSource;
        return betsSource.filter(bet => bet.market === activeMarket);
    }, [activeMarket, betsSource]);

    const handleNextPage = () => {
        const totalPages = Math.ceil(filteredBets.length / BETS_PER_PAGE);
        if (totalPages > 1) {
            setCurrentPage(prev => (prev % totalPages) + 1);
        }
    };
    
    const betsToShow = useMemo(() => {
        if (!isManualMode && initialBets.length > 0) return initialBets;
        const startIndex = (currentPage - 1) * BETS_PER_PAGE;
        const endIndex = startIndex + BETS_PER_PAGE;
        return filteredBets.slice(startIndex, endIndex);
    }, [currentPage, filteredBets, isManualMode, initialBets]);

    const selectedBetIds = useMemo(() => new Set(selectedBets.map(b => b.id)), [selectedBets]);
    const selectedMatchIds = useMemo(() => new Set(selectedBets.map(b => b.matchId)), [selectedBets]);
    const totalOdds = useMemo(() => selectedBets.reduce((acc, bet) => acc * bet.odds, 1), [selectedBets]);
    const potentialWinnings = useMemo(() => totalOdds * stake, [totalOdds, stake]);

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8 animate-fade-in">
             <header className="text-center mb-8 relative">
                 <button onClick={onBack} className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
                    <ArrowLeftIcon /> Volver
                </button>
                <div className="flex justify-center mb-6"> <Logo /> </div>
                <h1 className="text-3xl font-bold text-white mt-4">
                    {isManualMode ? "Constructor de Múltiples" : "Múltiple Generada por IA"}
                </h1>
                <p className="text-gray-400 mt-2">
                    {isManualMode ? "Selecciona los mercados y arma tu jugada maestra." : "Aquí está la joya que nuestra IA ha encontrado para ti."}
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-6">
                    {isManualMode && (
                         <div className="bg-gray-900/50 backdrop-blur-sm p-3 rounded-xl border border-gray-800 sticky top-4 z-10 space-y-3">
                            <div className="flex justify-center flex-wrap gap-2">
                                {markets.map(market => (
                                    <button key={market} onClick={() => { setActiveMarket(market); setCurrentPage(1); }} className={`px-3 py-1.5 text-sm font-semibold rounded-lg transition-all duration-300 border ${activeMarket === market ? 'bg-cyan-500 text-black border-cyan-500 shadow-lg shadow-cyan-500/20' : 'bg-gray-800/50 text-gray-300 border-gray-700 hover:bg-gray-700/70 hover:border-gray-600'}`}>
                                        {market}
                                    </button>
                                ))}
                            </div>
                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-800">
                                <span className="text-sm text-gray-400 mr-auto">Mostrando {betsToShow.length} de {filteredBets.length} partidos</span>
                                <button onClick={handleRandomRefresh} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gray-700/70 text-gray-300 border border-gray-600 hover:bg-gray-700 hover:border-gray-500 transition-all">Aleatorio</button>
                                <button onClick={handleNextPage} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gray-700/70 text-gray-300 border border-gray-600 hover:bg-gray-700 hover:border-gray-500 transition-all">Siguiente Página</button>
                            </div>
                        </div>
                    )}
                    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${!isManualMode ? 'opacity-50 pointer-events-none' : ''}`}>
                        {betsToShow.map(bet => (
                            <AvailableBetCard 
                                key={bet.id} bet={bet} 
                                onSelect={() => handleSelectBet(bet)}
                                isSelected={selectedBetIds.has(bet.id)}
                                isMatchSelected={!selectedBetIds.has(bet.id) && selectedMatchIds.has(bet.matchId)}
                                isDisabled={!isManualMode}
                            />
                        ))}
                    </div>
                </div>
                
                <div className="lg:col-span-1 sticky top-4 z-10">
                    <div className="bg-gray-900/60 backdrop-blur-lg border border-gray-800 rounded-2xl p-5 space-y-4 shadow-2xl shadow-cyan-900/20">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-white">Boleta de Apuestas</h2>
                             {selectedBets.length > 0 && <button onClick={handleClearSlip} className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold">Limpiar</button>}
                        </div>
                        <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
                           {selectedBets.length === 0 ? (
                               <div className="text-center py-10"><p className="text-gray-400">Tu boleta está vacía.</p></div>
                           ) : (
                                selectedBets.map(bet => <BetSlipItem key={bet.id} bet={bet} onRemove={() => handleRemoveBet(bet.id)} />)
                           )}
                        </div>
                        {selectedBets.length > 0 && (
                             <div className="pt-2 border-t border-gray-700/50 space-y-4 animate-fade-in">
                                <div className="flex justify-between items-center"><span className="text-gray-300">Cuotas Totales</span><span className="text-xl font-bold text-cyan-400">{totalOdds.toFixed(2)}</span></div>
                                <div className="space-y-2">
                                     <label htmlFor="stake" className="text-sm font-medium text-gray-300">Importe de Análisis ($)</label>
                                     <input type="number" id="stake" value={stake} onChange={(e) => setStake(Math.max(0, parseFloat(e.target.value) || 0))} className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white font-semibold text-right focus:border-cyan-500 focus:ring-cyan-500 transition"/>
                                </div>
                                <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg"><span className="text-gray-300">Ganancia Potencial</span><span className="text-2xl font-bold text-green-400 glow-green-text">${potentialWinnings.toFixed(2)}</span></div>
                                <Magnetic><button className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-black font-bold py-3 rounded-lg shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300">¡Guardar esta Joya!</button></Magnetic>
                             </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- NOVOS COMPONENTES: Seleção de IA, Animação e Opções Avançadas ---

const ToggleSwitch: React.FC<{ checked: boolean; onChange: (checked: boolean) => void; label: string; }> = ({ checked, onChange, label }) => (
    <label className="flex items-center justify-between cursor-pointer p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors">
        <span className="text-gray-300 font-medium">{label}</span>
        <div className="relative">
            <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
            <div className={`block w-12 h-6 rounded-full transition-colors ${checked ? 'bg-cyan-500' : 'bg-gray-700'}`}></div>
            <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${checked ? 'translate-x-6' : 'translate-x-0'}`}></div>
        </div>
    </label>
);

const AISearchingAnimation = () => (
    <div className="flex flex-col items-center justify-center text-center h-full animate-fade-in">
        <div className="relative w-40 h-40 mb-8">
            <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full"></div>
            <div className="absolute inset-0 border-t-4 border-cyan-400 rounded-full animate-spin-slow"></div>
            <div className="absolute inset-2 border-t-4 border-cyan-400 rounded-full animate-spin-reverse"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                 <div style={{ transform: 'scale(0.55)' }}>
                    <Logo />
                </div>
            </div>
        </div>
        <h2 className="text-2xl font-bold text-white">Buscando Joyas Ocultas...</h2>
        <p className="text-gray-400 mt-2 max-w-sm">Nuestra IA está rastreando el mercado en busca de las oportunidades más prometedoras.</p>
    </div>
);

const AIBuilderFlow: React.FC<{ onBack: () => void; onFinish: (bets: typeof mockBets) => void; }> = ({ onBack, onFinish }) => {
    const availableMarkets = ["1x2", "Ambos Equipos Anotan", "Total de Goles"];
    const [selectedMarkets, setSelectedMarkets] = useState<string[]>([]);
    const [step, setStep] = useState<'selecting' | 'searching'>('selecting');
    const [targetOdd, setTargetOdd] = useState<number>(5);
    const [maxBets, setMaxBets] = useState<number>(3);
    const [includeNextDay, setIncludeNextDay] = useState<boolean>(true);
    const [highAssertiveness, setHighAssertiveness] = useState<boolean>(false);

    const toggleMarket = (market: string) => setSelectedMarkets(prev => prev.includes(market) ? prev.filter(m => m !== market) : [...prev, market]);
    
    const handleSearch = () => {
        setStep('searching');
        setTimeout(() => {
            let availableBets = [...mockBets];

            if (!includeNextDay) {
                const today = new Date('2025-09-24T12:00:00Z').toISOString().split('T')[0];
                availableBets = availableBets.filter(bet => bet.date === today);
            }

            const marketsToUse = selectedMarkets.length > 0 ? selectedMarkets : availableMarkets;
            availableBets = availableBets.filter(bet => marketsToUse.includes(bet.market));

            if (highAssertiveness) {
                availableBets.sort((a, b) => a.odds - b.odds);
            } else {
                availableBets.sort(() => Math.random() - 0.5);
            }
            
            const aiSelectedBets = [];
            const usedMatchIds = new Set();
            let currentOdd = 1;

            for (const bet of availableBets) {
                if (aiSelectedBets.length >= maxBets) break;
                if (currentOdd * bet.odds > targetOdd * 1.5) continue; 
                if (usedMatchIds.has(bet.matchId)) continue;

                aiSelectedBets.push(bet);
                usedMatchIds.add(bet.matchId);
                currentOdd *= bet.odds;

                if (currentOdd >= targetOdd) break;
            }
            onFinish(aiSelectedBets);
        }, 3000);
    };

    if (step === 'searching') return <AISearchingAnimation />;

    return (
        <div className="w-full max-w-2xl mx-auto text-center animate-fade-in">
            <header className="mb-8 relative">
                 <button onClick={onBack} className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
                    <ArrowLeftIcon /> Volver
                </button>
                <h1 className="text-3xl font-bold text-white">Configura tu Asistente IA</h1>
                <p className="text-gray-400 mt-2">Define los parámetros y deja que la IA construya una múltiple ganadora para ti.</p>
            </header>
            <div className="bg-gray-900/60 backdrop-blur-lg border border-gray-800 rounded-2xl p-6 space-y-6">
                <div>
                    <h3 className="text-lg font-semibold text-left mb-3 text-white">Mercados Preferidos</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {availableMarkets.map(market => (
                            <button key={market} onClick={() => toggleMarket(market)} className={`p-4 rounded-lg border-2 transition-all duration-300 font-semibold ${selectedMarkets.includes(market) ? 'bg-cyan-500/20 border-cyan-400 text-white' : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:border-gray-500'}`}>
                                {market}
                            </button>
                        ))}
                    </div>
                     <p className="text-xs text-gray-500 mt-2 text-left">Si no seleccionas ninguno, la IA buscará en todos los mercados.</p>
                </div>
                
                <div className="space-y-4 pt-4 border-t border-gray-700/50">
                    <h3 className="text-lg font-semibold text-left text-white">Ajustes Finos</h3>
                    <div className="space-y-3 text-left">
                        <div className="p-3 bg-gray-800/50 rounded-lg">
                            <label htmlFor="targetOdd" className="flex justify-between items-center font-medium text-gray-300 mb-1.5"><span>Cuota Deseada</span> <span className="text-cyan-400 font-bold text-lg">{targetOdd.toFixed(1)}</span></label>
                            <input id="targetOdd" type="range" min="2" max="50" step="0.5" value={targetOdd} onChange={(e) => setTargetOdd(parseFloat(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500" />
                        </div>
                        <div className="p-3 bg-gray-800/50 rounded-lg">
                            <label htmlFor="maxBets" className="flex justify-between items-center font-medium text-gray-300"><span>Máximo de Apuestas</span>
                            <input id="maxBets" type="number" min="2" max="10" value={maxBets} onChange={(e) => setMaxBets(parseInt(e.target.value || '0', 10))} className="w-20 bg-gray-700 border border-gray-600 rounded-md p-1 text-white font-semibold text-center focus:border-cyan-500 focus:ring-0" /></label>
                        </div>
                        <ToggleSwitch label="Aumentar Asertividad" checked={highAssertiveness} onChange={setHighAssertiveness} />
                        <ToggleSwitch label="Incluir Apuestas de Mañana" checked={includeNextDay} onChange={setIncludeNextDay} />
                    </div>
                </div>

                <Magnetic>
                    <button onClick={handleSearch} className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-black font-bold py-3 rounded-lg shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300">
                        ¡Encontrar Múltiple!
                    </button>
                </Magnetic>
            </div>
        </div>
    );
};

const SelectionScreen: React.FC<{ onSelect: (view: 'ai' | 'manual') => void }> = ({ onSelect }) => {
    return (
    <div className="flex flex-col items-center justify-center p-4 text-center animate-fade-in">
         <div className="flex justify-center mb-6"> <Logo /> </div>
         <h1 className="text-4xl font-bold text-white mb-3 mt-4">Elige tu Camino a la Gloria</h1>
         <p className="text-gray-400 max-w-xl mb-10">¿Prefieres que nuestra IA encuentre una joya para ti, o quieres forjar tu propio destino con una múltiple legendaria creada a mano?</p>
         <div className="flex flex-col md:flex-row gap-6">
            <div onClick={() => onSelect('ai')} className="group relative w-72 h-80 bg-gray-900/50 border border-gray-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 hover:border-cyan-400/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-900/30">
                <div className="text-cyan-400 mb-4 transition-transform duration-300 group-hover:scale-110"><AIIcon /></div>
                <h2 className="text-2xl font-bold text-white mb-2">Creación con IA</h2>
                <p className="text-gray-400">Deja que nuestra IA haga la magia. Define tus preferencias y encuentra una múltiple con potencial explosivo.</p>
            </div>
             <div onClick={() => onSelect('manual')} className="group relative w-72 h-80 bg-gray-900/50 border border-gray-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 hover:border-cyan-400/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-900/30">
                <div className="text-cyan-400 mb-4 transition-transform duration-300 group-hover:scale-110"><EditIcon /></div>
                <h2 className="text-2xl font-bold text-white mb-2">Creación Manual</h2>
                <p className="text-gray-400">Conviértete en el maestro. Explora los mercados y construye tu propia obra maestra de apuesta.</p>
            </div>
         </div>
    </div>
);
};


// --- Componente Principal ---
const App = () => {
    const [view, setView] = useState<'selection' | 'ai' | 'manual' | 'ai_result'>('selection');
    const [aiBets, setAiBets] = useState<typeof mockBets>([]);
    
    const handleAISelect = (bets: typeof mockBets) => {
        setAiBets(bets);
        setView('ai_result');
    }
    
    const renderContent = () => {
        switch (view) {
            case 'selection': return <SelectionScreen onSelect={(v) => setView(v)} />;
            case 'ai': return <AIBuilderFlow onBack={() => setView('selection')} onFinish={handleAISelect} />;
            case 'manual': return <MultipleBetBuilder onBack={() => setView('selection')} isManualMode={true} />;
            case 'ai_result': return <MultipleBetBuilder onBack={() => setView('selection')} initialBets={aiBets} isManualMode={false} />;
            default: return <SelectionScreen onSelect={(v) => setView(v)} />;
        }
    };

    return (
        <div className="font-sans text-white overflow-x-hidden">
            <style>{`
                .overflow-y-auto::-webkit-scrollbar { width: 6px; }
                .overflow-y-auto::-webkit-scrollbar-track { background: #1f2937; border-radius: 10px; }
                .overflow-y-auto::-webkit-scrollbar-thumb { background: #374151; border-radius: 10px; }
                .overflow-y-auto::-webkit-scrollbar-thumb:hover { background: #4b5563; }
                
                @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }

                @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .animate-spin-slow { animation: spin-slow 3s linear infinite; }
                
                @keyframes spin-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
                .animate-spin-reverse { animation: spin-reverse 1.5s linear infinite; }

                .glow-text {
                    animation: glow 3s ease-in-out infinite;
                }
                
                .glow-green-text {
                    animation: glow-green 2s ease-in-out infinite;
                }

                @keyframes glow {
                    0%, 100% {
                        text-shadow: 0 0 10px rgba(0, 220, 255, 0.3), 0 0 12px rgba(0, 220, 255, 0.2);
                    }
                    50% {
                        text-shadow: 0 0 15px rgba(0, 220, 255, 0.6), 0 0 20px rgba(0, 220, 255, 0.4);
                    }
                }

                @keyframes glow-green {
                    0%, 100% {
                        text-shadow: 0 0 8px rgba(74, 222, 128, 0.4), 0 0 10px rgba(74, 222, 128, 0.3);
                    }
                    50% {
                        text-shadow: 0 0 12px rgba(74, 222, 128, 0.7), 0 0 16px rgba(74, 222, 128, 0.5);
                    }
                }

            `}</style>
            
            {renderContent()}
        </div>
    );
};

export default App;