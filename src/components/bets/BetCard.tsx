'use client';

import React from 'react';
import Image from 'next/image';
import { Bet } from '../../types/bets';
import { BookmarkIcon, BarChartIcon, ChevronRightIcon } from './BetIcons';
import Magnetic from './Magnetic';

interface BetCardProps {
    bet: Bet;
    onSaveBet?: (bet: Bet) => void;
    onOpenStats?: (bet: Bet) => void;
}

const BetCard: React.FC<BetCardProps> = ({ bet, onSaveBet, onOpenStats }) => {
    return (
        <div className="relative group bg-gray-900/40 backdrop-blur-md border border-gray-800 rounded-xl flex flex-col transition-all duration-300 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-1 overflow-hidden">

            {/* Cabeçalho Enfatizado */}
            <div className="relative bg-black/20 px-4 py-2 border-b border-gray-700/50">
                <div className="absolute top-0 left-1/4 w-1/2 h-px bg-cyan-400 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                        <Image src={`https://flagcdn.com/w20/${bet.countryCode.toLowerCase()}.png`} alt={bet.country} width={20} height={15} unoptimized className="w-5 h-auto rounded-sm" />
                        <span className="text-gray-300 font-semibold">{bet.league}</span>
                    </div>
                    <div className="text-gray-400 font-mono">{new Date(bet.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {bet.time}</div>
                </div>
            </div>

            <div className="p-2 flex flex-col space-y-2">
                {/* Seção dos Times com Logos */}
                <div className="flex items-center justify-around text-center">
                    <div className="flex flex-col items-center w-2/5 gap-1.5">
                        <Image
                            src={`https://placehold.co/64x64/111827/FFFFFF?text=${bet.homeTeam.substring(0,1)}`}
                            alt={`${bet.homeTeam} logo`}
                            width={40}
                            height={40}
                            unoptimized
                            className="w-10 h-10 rounded-full bg-gray-800/50 border-2 border-transparent group-hover:border-gray-600 transition-colors"
                        />
                        <span className="text-sm font-bold text-white leading-tight">{bet.homeTeam}</span>
                    </div>
                    <span className="text-gray-500 font-mono text-base">vs</span>
                    <div className="flex flex-col items-center w-2/5 gap-1.5">
                        <Image
                            src={`https://placehold.co/64x64/111827/FFFFFF?text=${bet.awayTeam.substring(0,1)}`}
                            alt={`${bet.awayTeam} logo`}
                            width={40}
                            height={40}
                            unoptimized
                            className="w-10 h-10 rounded-full bg-gray-800/50 border-2 border-transparent group-hover:border-gray-600 transition-colors"
                        />
                        <span className="text-sm font-bold text-white leading-tight">{bet.awayTeam}</span>
                    </div>
                </div>

                {/* Seção de Detalhes da Aposta (Mais Compacta) */}
                <div className="relative flex justify-between items-center bg-black/30 p-2.5 rounded-lg overflow-hidden">
                    <div className="absolute top-0 left-0 h-full w-1 bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="pl-2">
                        <div className="text-[11px] text-cyan-400 font-semibold tracking-wider uppercase">{bet.market}</div>
                        <div className="text-sm text-white font-bold">{bet.line}</div>
                    </div>
                    <div className="text-base font-bold text-white bg-gradient-to-br from-cyan-400 to-cyan-600 px-2 py-0.5 rounded-md shadow-lg shadow-cyan-500/20">{bet.odds.toFixed(2)}</div>
                </div>

                {/* Barra de Ações */}
                <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2">
                        <button onClick={() => onSaveBet?.(bet)} className="p-2 rounded-full bg-gray-800/60 text-gray-400 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all duration-200">
                            <BookmarkIcon />
                        </button>
                        <button onClick={() => onOpenStats?.(bet)} className="p-2 rounded-full bg-gray-800/60 text-gray-400 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all duration-200">
                            <BarChartIcon />
                        </button>
                    </div>
                    <Magnetic>
                        <button className="group/btn flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-black bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-lg shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-300">
                            <span>Go to Bet</span>
                            <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                                <ChevronRightIcon />
                            </span>
                        </button>
                    </Magnetic>
                </div>
            </div>
        </div>
    );
};

export default BetCard;