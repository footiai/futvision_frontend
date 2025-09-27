// Shared types for Dashboard components
export interface DashboardBet {
    id: number;
    status: 'Won' | 'Lost' | 'Push' | 'Pending';
    odds: number;
    aiConfidence: number;
}

export interface MetricDisplayProps {
    icon: React.ReactNode;
    title: string;
    value: string | number;
    color?: string;
}