import React from 'react';
import { MetricDisplayProps } from '../../types/dashboard';

const MetricDisplay: React.FC<MetricDisplayProps> = ({ icon, title, value, color = 'text-white' }) => (
    <div className="bg-gradient-to-br from-black/40 to-black/20 p-4 rounded-lg flex items-center space-x-3 border border-white/10 shadow-lg backdrop-blur-sm">
        <div className={`text-cyan-400 ${color} drop-shadow-sm`}>
            {icon}
        </div>
        <div className="flex-1">
            <p className="text-sm text-gray-400 font-medium">{title}</p>
            <p className={`text-xl font-bold font-mono ${color} drop-shadow-sm`}>
                {value}
            </p>
        </div>
    </div>
);

export default MetricDisplay;