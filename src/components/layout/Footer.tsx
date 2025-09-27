'use client';

import React from 'react';
import { useI18n } from '../../i18n/locales/client';

// --- Ícones para o Footer ---
const LogoIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-cyan-400">
        <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        <path d="M8 12H6" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/><path d="M18 12H16" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/><path d="M10 10L9 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/><path d="M14 10L15 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
);

const TwitterIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
    </svg>
);

const InstagramIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
);

const DiscordIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
    </svg>
);

const MailIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
);

const Footer = () => {
    const t = useI18n();

    return (
        <footer className="relative w-full mt-16 border-t border-gray-800/50">
            {/* Efeito de brilho sutil */}
            <div className="absolute top-0 left-1/4 w-1/2 h-px bg-cyan-400 rounded-full blur-md opacity-30"></div>
            
            <div className="max-w-6xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Logo e descrição */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <LogoIcon />
                            <span className="text-xl font-bold text-white tracking-wider">{t('footer.brand_name')}</span>
                        </div>
                        <p className="text-gray-400 mb-6 max-w-md">
                            {t('footer.description')}
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                                <TwitterIcon />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                                <InstagramIcon />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                                <DiscordIcon />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                                <MailIcon />
                            </a>
                        </div>
                    </div>

                    {/* Links rápidos */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">{t('footer.quick_links')}</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">{t('footer.about_us')}</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">{t('footer.statistics')}</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">{t('footer.api')}</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">{t('footer.documentation')}</a></li>
                        </ul>
                    </div>

                    {/* Suporte */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">{t('footer.support')}</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">{t('footer.help_center')}</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">{t('footer.terms_of_use')}</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">{t('footer.privacy')}</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">{t('footer.contact')}</a></li>
                        </ul>
                    </div>
                </div>

                {/* Linha divisória e direitos autorais */}
                <div className="mt-12 pt-8 border-t border-gray-800/50">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm">
                            {t('footer.copyright')}
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
