
import React from 'react';
import { sidebarData } from '../constants';
import type { SidebarSection } from '../types';

const SidebarSectionComponent: React.FC<{ section: SidebarSection; hasViewAll?: boolean; titleColor?: string }> = ({ section, hasViewAll = true, titleColor = 'bg-gray-600' }) => (
    <div className="mb-6 border border-gray-300">
        <h3 className={`text-white text-md font-semibold p-2 ${titleColor}`}>{section.title}</h3>
        <ul className="p-2 bg-white">
            {section.items.map((item, index) => (
                <li key={index} className="flex items-start py-1">
                    <span className="text-blue-500 mr-2 mt-1">&#9679;</span>
                    <a href="#" className="text-sm text-blue-700 hover:underline">{item}</a>
                </li>
            ))}
        </ul>
        {hasViewAll && (
            <div className="text-right p-2 bg-white border-t">
                <a href="#" className="bg-yellow-600 text-white px-4 py-1 rounded-md text-sm hover:bg-yellow-700 transition-colors">View All</a>
            </div>
        )}
    </div>
);


const Sidebar: React.FC = () => {
    return (
        <aside>
            <SidebarSectionComponent section={sidebarData.stateJobNotifications} titleColor="bg-[#5a8b43]" />
            <SidebarSectionComponent section={sidebarData.jobNotifications} titleColor="bg-[#557a95]"/>
        </aside>
    );
};

export default Sidebar;
