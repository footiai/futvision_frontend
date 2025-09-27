'use client';

import React, { useState } from 'react';
import { useChangeLocale, useCurrentLocale } from '../../i18n/locales/client';

// Language icons
const EnglishIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const SpanishIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const LanguageSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const changeLocale = useChangeLocale();
  const currentLocale = useCurrentLocale();

  const languages = [
    { code: 'en', name: 'English', icon: EnglishIcon },
    { code: 'es', name: 'Español', icon: SpanishIcon }
  ];

  const currentLanguage = languages.find(lang => lang.code === currentLocale) || languages[0];

  const handleLanguageChange = (locale: 'en' | 'es') => {
    changeLocale(locale);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-gray-800/60 hover:bg-cyan-500/20 border border-white/10 text-cyan-400 rounded-lg transition-all duration-300"
      >
        <currentLanguage.icon />
        <span className="text-sm font-semibold hidden sm:inline">{currentLanguage.name}</span>
        <ChevronDownIcon />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-40 bg-gray-800/90 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl shadow-cyan-500/10 z-50">
          <div className="p-2">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code as 'en' | 'es')}
                className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-all duration-200 ${
                  currentLocale === language.code
                    ? 'text-cyan-400 bg-gray-700/50'
                    : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-700/50'
                }`}
              >
                <language.icon />
                {language.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;