'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useI18n } from '../../i18n/locales/client';
import { Bet } from '../../types/bets';

interface SaveBetModalProps {
    bet: Bet;
    defaultStake: number;
    onClose: () => void;
    onConfirm: (bet: Bet, stake: number) => void;
}

const SaveBetModal: React.FC<SaveBetModalProps> = ({ bet, defaultStake, onClose, onConfirm }) => {
    const t = useI18n();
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
                    <h2 className="text-xl font-bold text-white">{t('save_bet.title')}</h2>
                    <p className="text-sm text-gray-400">{t('save_bet.description')}</p>
                </div>

                <div className="bg-black/30 border border-gray-700 rounded-lg overflow-hidden">
                    <div className="px-4 py-2 border-b border-gray-700/50">
                        <div className="flex justify-between items-center text-xs">
                            <div className="flex items-center gap-2">
                                <Image src={`https://flagcdn.com/w20/${bet.countryCode.toLowerCase()}.png`} alt={bet.country} width={20} height={15} unoptimized className="w-5 h-auto rounded-sm" />
                                <span className="text-gray-300 font-semibold">{bet.league}</span>
                            </div>
                            <div className="text-gray-400 font-mono">{new Date(bet.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit'})} - {bet.time}</div>
                        </div>
                    </div>
                    <div className="p-4 flex flex-col space-y-3">
                         <div className="flex items-center justify-around text-center">
                            <div className="flex flex-col items-center w-2/5 gap-1.5">
                                <Image src={`https://placehold.co/64x64/111827/FFFFFF?text=${bet.homeTeam.substring(0, 1)}`} alt={`${bet.homeTeam} logo`} width={40} height={40} unoptimized className="w-10 h-10 rounded-full bg-gray-800/50" />
                                <span className="text-sm font-bold text-white leading-tight">{bet.homeTeam}</span>
                            </div>
                            <span className="text-gray-500 font-mono text-base">vs</span>
                            <div className="flex flex-col items-center w-2/5 gap-1.5">
                                <Image src={`https://placehold.co/64x64/111827/FFFFFF?text=${bet.awayTeam.substring(0, 1)}`} alt={`${bet.awayTeam} logo`} width={40} height={40} unoptimized className="w-10 h-10 rounded-full bg-gray-800/50" />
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
                    <label htmlFor="stake-input" className="block text-sm font-medium text-gray-300">{t('save_bet.stake_label')}</label>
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
                        {t('save_bet.default_stake', { stake: defaultStake.toFixed(2) })}
                    </button>
                </div>

                <div className="relative bg-gradient-to-br from-green-500/10 to-cyan-500/10 border border-green-400/20 rounded-lg p-4 text-center overflow-hidden">
                    <div className="absolute -top-4 -left-4 w-16 h-16 bg-green-400/20 rounded-full blur-2xl"></div>
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-cyan-400/20 rounded-full blur-2xl"></div>
                    <div className="flex items-center justify-center gap-2">
                        <DollarSignIcon />
                        <p className="text-sm font-semibold text-green-300 uppercase tracking-wider">{t('save_bet.potential_return')}</p>
                    </div>
                    <p className="text-4xl font-bold text-white mt-1" style={{ textShadow: '0 0 15px rgba(56, 248, 182, 0.6)'}}>
                        R$ {potentialWinnings.toFixed(2)}
                    </p>
                </div>


                <div className="flex justify-end gap-3 pt-2">
                    <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-300 bg-gray-700/50 rounded-lg hover:bg-gray-600/50 transition-colors">
                        {t('save_bet.cancel')}
                    </button>
                     <Magnetic>
                        <button
                            onClick={() => onConfirm(bet, stake)}
                            className="group/btn flex items-center gap-2 px-4 py-2 text-sm font-semibold text-black bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-lg shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300"
                        >
                            <CheckIcon />
                            <span>{t('save_bet.confirm')}</span>
                        </button>
                    </Magnetic>
                </div>
                 <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"><XIcon /></button>
            </div>
        </div>
    );
};

// Icons
const XIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);
const CheckIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>);
const DollarSignIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>);

// Magnetic effect component (assuming it's imported or defined elsewhere)
const Magnetic: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const ref = React.useRef<HTMLDivElement>(null);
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

export default SaveBetModal;