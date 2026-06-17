import React from 'react';
import { useNavigate } from 'react-router-dom';

const actions = [
    { name: 'New Finding', icon: '🔍', path: '/findings', color: 'blue' },
    { name: 'Upload Report', icon: '📋', path: '/medical-reports', color: 'green' },
    { name: 'Add User', icon: '👥', path: '/users', color: 'purple' },
    { name: 'View Logs', icon: '📊', path: '/audit-logs', color: 'orange' },
    { name: 'Create Rule', icon: '⚙️', path: '/rules', color: 'teal' },
    { name: 'Settings', icon: '⚙️', path: '/settings', color: 'gray' },
];

const QuickActions: React.FC = () => {
    const navigate = useNavigate();

    const getColorClass = (color: string) => {
        const colors: Record<string, string> = {
            blue: 'hover:border-blue-500/50 hover:bg-blue-600/10',
            green: 'hover:border-green-500/50 hover:bg-green-600/10',
            purple: 'hover:border-purple-500/50 hover:bg-purple-600/10',
            orange: 'hover:border-orange-500/50 hover:bg-orange-600/10',
            teal: 'hover:border-teal-500/50 hover:bg-teal-600/10',
            gray: 'hover:border-gray-500/50 hover:bg-gray-600/10',
        };
        return colors[color] || colors.gray;
    };

    return (
        <div className="bg-surface-800 rounded-lg border border-surface-700 p-4">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">Quick Actions</h3>

            <div className="grid grid-cols-2 gap-3">
                {actions.map((action) => (
                    <button
                        key={action.path}
                        onClick={() => navigate(action.path)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-lg border border-surface-700 transition ${getColorClass(action.color)}`}
                    >
                        <span className="text-2xl">{action.icon}</span>
                        <span className="text-sm text-gray-300">{action.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default QuickActions;