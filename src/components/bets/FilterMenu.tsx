'use client';

import React from 'react';
import { FilterIcon, SortIcon } from './BetIcons';
import { useI18n } from '../../i18n/locales/client';

interface FilterMenuProps {
    activeMarket: string;
    onMarketChange: (market: string) => void;
}

const FilterMenu: React.FC<FilterMenuProps> = ({ activeMarket, onMarketChange }) => {
    const t = useI18n();
    const markets = [
        { key: "All", label: t('filter.all') },
        { key: "1x2", label: t('filter.match_result') },
        { key: "Both Teams to Score", label: t('filter.both_teams_score') },
        { key: "Total Goals", label: t('filter.total_goals') },
        { key: "Goals 1st Half", label: t('filter.first_half_goals') },
        { key: "Goals 2nd Half", label: t('filter.second_half_goals') }
    ];



    return (
        <div className="mb-4">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 py-1">
                <div className="flex justify-center flex-wrap gap-3">
                    {markets.map(market => (
                        <button
                            key={market.key}
                            onClick={() => onMarketChange(market.key)}
                            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 border
                                ${activeMarket === market.key
                                    ? 'bg-cyan-500 text-black border-cyan-500 shadow-lg shadow-cyan-500/20'
                                    : 'bg-gray-800/50 text-gray-300 border-gray-700 hover:bg-gray-700/70 hover:border-gray-600'
                                }`}
                        >
                            {market.label}
                        </button>
                    ))}
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-800/60 hover:bg-cyan-500/20 border border-white/10 text-cyan-400 rounded-lg transition-all duration-300">
                        <FilterIcon />
                        <span className="text-sm font-semibold">{t('filter.filters')}</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-800/60 hover:bg-cyan-500/20 border border-white/10 text-cyan-400 rounded-lg transition-all duration-300">
                        <SortIcon />
                        <span className="text-sm font-semibold">{t('filter.sort')}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterMenu;