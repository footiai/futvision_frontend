'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useI18n } from '../../i18n/locales/client';
import LanguageSelector from './LanguageSelector';
import BetStatementModal from '../BetStatementModal';
import MultiplesStatementModal from '../MultiplesStatementModal';
import BankrollManagementModal from '../BankrollManagementModal';

// Header Icons
const FileTextIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>;

const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.07a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>;



const UserProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;

const ChevronDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>;

interface HeaderProps {
    currentProduct: 'futvision' | 'multivision';
    onToggleProduct: () => void;
}

const Header = ({ currentProduct, onToggleProduct }: HeaderProps) => {
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);
    const [isStatementOpen, setIsStatementOpen] = useState(false);
    const [isMultiplesStatementOpen, setIsMultiplesStatementOpen] = useState(false);
    const [isBankrollOpen, setIsBankrollOpen] = useState(false);
    const t = useI18n();

    return (
        <header className="relative w-full px-4 py-1 flex items-center justify-between gap-4">
            <style>{`
                .aurora-background {
                    background: radial-gradient(ellipse at top, rgba(56, 189, 248, 0.1), transparent 70%),
                                radial-gradient(ellipse at bottom, rgba(139, 92, 246, 0.1), transparent 70%);
                }
                .animate-fade-in { animation: fadeIn 0.3s ease-out; }
                @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
                .scrollbar-thin { scrollbar-width: thin; scrollbar-color: #4b5563 #1f2937; }
                .scrollbar-thin::-webkit-scrollbar { width: 6px; }
                .scrollbar-thin::-webkit-scrollbar-track { background: #1f2937; }
                .scrollbar-thin::-webkit-scrollbar-thumb {
                    background-color: #4b5563;
                    border-radius: 20px;
                    transition: background-color 0.2s ease-in-out;
                }
                .scrollbar-thin::-webkit-scrollbar-thumb:hover {
                    background-color: #22d3ee;
                }
                .text-glow-green {
                    text-shadow: 0 0 12px rgba(52, 211, 153, 0.6);
                }
            `}</style>
            {/* Logo */}
            <div className="flex items-center justify-center">
                <Image src="/logo.png" alt="Fut Vision Logo" width={120} height={120} className="w-25 h-25 sm:w-30 sm:h-30 object-contain" />
            </div>

            {/* Botões do lado direito */}
            <div className="flex items-center gap-3">
                {/* Extrato de apostas / múltiplas */}
                <button
                    onClick={() => currentProduct === 'futvision' ? setIsStatementOpen(true) : setIsMultiplesStatementOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800/60 hover:bg-cyan-500/20 border border-white/10 text-cyan-400 rounded-lg transition-all duration-300"
                >
                    <FileTextIcon />
                    <span className="text-sm font-semibold hidden sm:inline">
                        {currentProduct === 'futvision' ? t('header.betting_statement') : t('header.multiples_statement')}
                    </span>
                </button>

                {/* Faça sua gestão - only in futvision */}
                {currentProduct === 'futvision' && (
                    <button
                        onClick={() => setIsBankrollOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-800/60 hover:bg-cyan-500/20 border border-white/10 text-cyan-400 rounded-lg transition-all duration-300"
                    >
                        <SettingsIcon />
                        <span className="text-sm font-semibold hidden sm:inline">{t('header.manage_account')}</span>
                    </button>
                )}

                {/* Seletor de idioma */}
                <LanguageSelector />

                {/* Multi Vision Button */}
                <button
                    onClick={onToggleProduct}
                    className={`flex items-center gap-2 px-4 py-2 font-semibold rounded-lg transition-all duration-300 ${
                        currentProduct === 'futvision'
                            ? 'bg-gray-800/60 hover:bg-purple-500/20 border border-white/10 text-purple-400'
                            : 'bg-gray-800/60 hover:bg-cyan-500/20 border border-white/10 text-cyan-400'
                    }`}
                >
                    {currentProduct === 'futvision' ? t('header.multi_vision') : t('header.back_to_fut_vision')}
                </button>

                {/* Perfil com dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-800/60 hover:bg-cyan-500/20 border border-white/10 text-cyan-400 rounded-lg transition-all duration-300"
                    >
                        <UserProfileIcon />
                        <ChevronDownIcon />
                    </button>

                    {/* Dropdown do perfil */}
                    {showProfileDropdown && (
                        <div className="absolute right-0 top-full mt-2 w-48 bg-gray-800/90 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl shadow-cyan-500/10 z-50">
                            <div className="p-2">
                                <button className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:text-cyan-400 hover:bg-gray-700/50 rounded-md transition-all duration-200">
                                    {t('header.change_password')}
                                </button>
                                <button className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:text-cyan-400 hover:bg-gray-700/50 rounded-md transition-all duration-200">
                                    {t('header.change_email')}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <BetStatementModal isOpen={isStatementOpen} onClose={() => setIsStatementOpen(false)} />
            <MultiplesStatementModal isOpen={isMultiplesStatementOpen} onClose={() => setIsMultiplesStatementOpen(false)} />
            <BankrollManagementModal isOpen={isBankrollOpen} onClose={() => setIsBankrollOpen(false)} />
        </header>
    );
};

export default Header;