import React from 'react';

interface AIEfficiencyGaugeProps {
    percentage: number;
}

const AIEfficiencyGauge: React.FC<AIEfficiencyGaugeProps> = ({ percentage }) => {
    const size = 160;
    const strokeWidth = 12;
    const center = size / 2;
    const radius = center - strokeWidth;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative" style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                </defs>
                <circle cx={center} cy={center} r={radius} stroke="#1f2937" strokeWidth={strokeWidth} fill="transparent" />
                <circle
                    cx={center} cy={center} r={radius} stroke="url(#progressGradient)"
                    strokeWidth={strokeWidth} fill="transparent" strokeDasharray={circumference}
                    strokeDashoffset={offset} strokeLinecap="round" transform={`rotate(-90 ${center} ${center})`}
                    style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-white tracking-tighter">{percentage.toFixed(1)}%</span>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">AI Efficiency</span>
            </div>
        </div>
    );
};

export default AIEfficiencyGauge;