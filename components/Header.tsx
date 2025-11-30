
import React from 'react';
import { MenuIcon } from './icons/Icons';

interface HeaderProps {
    onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="p-4 bg-gray-900 border-b border-gray-700 flex items-center md:hidden">
            <button onClick={onMenuClick} className="text-gray-400 hover:text-white">
                <MenuIcon />
            </button>
            <h1 className="text-xl font-bold text-center flex-1">AI Studio</h1>
        </header>
    );
};
