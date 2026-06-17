import React from 'react';

interface StatsCardProps {
    title: string;
    value: number;
    valueSuffix?: string;
    subValue: string;
    icon: string;
    color: 'blue' | 'green' | 'red' | 'purple' | 'orange' | 'teal';
}

const colorClasses = {
    blue: 'bg-blue-600/20 border-blue-500/30 text-blue-400',
    green: 'bg-green-600/20 border-green-500/30 text-green-400',
    red: 'bg-red-600/20 border-red-500/30 text-red-400',
    purple: 'bg-purple-600/20 border-purple-500/30 text-purple-400',
    orange: 'bg-orange-600/20 border-orange-500/30 text-orange-400',
    teal: 'bg-teal-600/20 border-teal-500/30 text-teal-400',
};

const StatsCard: React.FC<StatsCardProps> = ({ title, value, valueSuffix = '', subValue, icon, color }) => {
    return (
        <div className={`${colorClasses[color]} rounded-lg border p-4 transition hover:scale-105`}>
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm opacity-80">{title}</p>
                    <p className="text-3xl font-bold mt-1">
                        {value.toLocaleString()}{valueSuffix}
                    </p>
                    <p className="text-xs opacity-70 mt-2">{subValue}</p>
                </div>
                <div className="text-3xl">{icon}</div>
            </div>
        </div>
    );
};

export default StatsCard;