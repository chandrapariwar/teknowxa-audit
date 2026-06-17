import React from 'react';
import { useTheme } from '../contexts/ThemeContext';  // ✅ Change to contexts (plural)

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    return (
        <button onClick={toggleTheme} className="p-2 rounded-lg bg-slate-700">
            {theme === 'dark' ? '🌞' : '🌙'}
        </button>
    );
};

export default ThemeToggle;