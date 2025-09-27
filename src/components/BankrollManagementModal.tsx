'use client';

import React, { useState, useMemo } from 'react';
import { useI18n } from '../i18n/locales/client';

// --- UI ICONS ---
const XIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);

// --- Bankroll Management Modal ---
const BankrollManagementModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    const t = useI18n();
    const [bankroll, setBankroll] = useState('1000');
    const [stakeType, setStakeType] = useState<'fixed' | 'percentage'>('percentage');
    const [stakeValue, setStakeValue] = useState('1.5');

    const calculatedStake = useMemo(() => {
        const numBankroll = parseFloat(bankroll) || 0;
        const numStakeValue = parseFloat(stakeValue) || 0;

        if (numBankroll <= 0 || numStakeValue <= 0) return 0;

        if (stakeType === 'fixed') {
            return numStakeValue;
        } else {
            return (numBankroll * numStakeValue) / 100;
        }
    }, [bankroll, stakeType, stakeValue]);

    const handleSave = () => {
        console.log("--- Gestão de Banca Salva ---");
        console.log("Banca Total:", parseFloat(bankroll).toFixed(2));
        console.log("Tipo de Stake:", stakeType);
        console.log("Valor da Stake:", parseFloat(stakeValue).toFixed(2));
        console.log("Stake Calculada para Uso:", calculatedStake.toFixed(2));
        // Aqui você adicionaria a lógica para salvar no banco de dados (e.g., uma chamada de API)
        onClose();
    };

    if (!isOpen) return null;

    const StakeTypeButton: React.FC<{ type: 'fixed' | 'percentage', label: string }> = ({ type, label }) => (
        <button
            onClick={() => setStakeType(type)}
            className={`w-full px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                stakeType === type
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
                className="relative w-full max-w-md flex flex-col bg-gray-900/80 border border-gray-700/50 rounded-2xl shadow-2xl shadow-cyan-500/20 aurora-background"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex-shrink-0 p-4 border-b border-gray-800 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-white">{t('bankroll.title')}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors"><XIcon /></button>
                </div>

                {/* Form Content */}
                <div className="p-6 space-y-6">
                    {/* Bankroll Input */}
                    <div>
                        <label htmlFor="bankroll" className="block text-sm font-medium text-gray-300 mb-2">{t('bankroll.total_bankroll')}</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">R$</span>
                            <input
                                type="number"
                                id="bankroll"
                                value={bankroll}
                                onChange={(e) => setBankroll(e.target.value)}
                                placeholder="1000.00"
                                className="w-full bg-black/30 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                            />
                        </div>
                    </div>

                    {/* Stake Type Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">{t('bankroll.default_stake')}</label>
                        <div className="grid grid-cols-2 gap-2">
                           <StakeTypeButton type="percentage" label={t('bankroll.percentage')} />
                           <StakeTypeButton type="fixed" label={t('bankroll.fixed_amount')} />
                        </div>
                    </div>

                     {/* Stake Value Input */}
                    <div>
                        <label htmlFor="stakeValue" className="block text-sm font-medium text-gray-300 mb-2">
                           {stakeType === 'percentage' ? t('bankroll.stake_percentage') : t('bankroll.stake_amount')}
                        </label>
                        <div className="relative">
                             <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                                {stakeType === 'fixed' ? 'R$' : '%'}
                             </span>
                            <input
                                type="number"
                                id="stakeValue"
                                value={stakeValue}
                                onChange={(e) => setStakeValue(e.target.value)}
                                placeholder={stakeType === 'percentage' ? '1.5' : '25.00'}
                                className="w-full bg-black/30 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                            />
                        </div>
                    </div>

                    {/* Calculated Stake Display */}
                    <div className="text-center bg-black/20 p-4 rounded-lg">
                        <p className="text-sm text-gray-400 uppercase tracking-wider">{t('bankroll.calculated_stake')}</p>
                        <p className="text-3xl font-bold text-green-400 mt-1 text-glow-green">R$ {calculatedStake.toFixed(2)}</p>
                    </div>
                </div>

                {/* Footer / Actions */}
                <div className="p-4 border-t border-gray-800">
                     <button
                        onClick={handleSave}
                        className="w-full px-6 py-3 text-base font-semibold text-black bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-lg shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                        {t('bankroll.save_config')}
                    </button>
                </div>
            </div>
         </div>
    );
};

export default BankrollManagementModal;