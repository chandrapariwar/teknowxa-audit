import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    navItems: any[];
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, navItems }) => {
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                onClick={onClose}
            />

            {/* Sidebar */}
            <div className="fixed inset-y-0 left-0 w-64 bg-surface-800 z-50 md:hidden shadow-xl">
                <div className="flex items-center justify-between p-4 border-b border-surface-700">
                    <h2 className="text-lg font-bold text-gray-200">Menu</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-200">
                        ✕
                    </button>
                </div>
                <nav className="p-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                                    isActive ? 'bg-primary-600 text-white' : 'text-gray-300 hover:bg-surface-700'
                                }`
                            }
                        >
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>
        </>
    );
};

export default MobileMenu;