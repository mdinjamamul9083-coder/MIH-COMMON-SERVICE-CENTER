
import React from 'react';

interface PillButtonProps {
    text: string;
}

export const PillButton: React.FC<PillButtonProps> = ({ text }) => {
    return (
        <a href="#" className="px-3 py-1 border border-blue-500 text-blue-500 rounded-full hover:bg-blue-500 hover:text-white transition-colors">
            <i className="fas fa-search-plus mr-1"></i>
            {text}
        </a>
    )
}
